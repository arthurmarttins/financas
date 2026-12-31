// Camada de dados: fala com o Supabase. A interface chama window.API[nome](...).
(function(){
const cfg = window.APP_CONFIG || {};
let sb = null;
const cli = () => sb || (sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY,
  {auth:{persistSession:true, detectSessionInUrl:true}}));

// Listas iniciais: só usadas na primeira vez que a conta é aberta. Depois, tudo vem do banco e pode ser editado em Ajustes.
const PADRAO_CATEGORIAS = [
  ['Aluguel','necessidade',850], ['Mercado','necessidade',400], ['Contas','necessidade',160],
  ['Uber/99','necessidade',150], ['Saúde','necessidade',149.99], ['Necessidades','necessidade',300],
  ['IFood/restaurante','desejo',250], ['Lazer','desejo',200], ['Beleza','desejo',80],
  ['Assinaturas','desejo',25.8], ['Presentes','desejo',null], ['Roupa','desejo',null],
  ['Despesas Eventuais','desejo',null]
];
const PADRAO_PAGAMENTOS = [['Pix','pix'],['Nubank','cartao'],['Pic Pay','cartao'],['BB','cartao'],
  ['Caixa','cartao'],['Inter','cartao'],['Santander','cartao']];
const TABELAS = {categorias:true, pagamentos:true, pessoas:true};
const GRUPOS = ['necessidade','desejo','outro'];
const TIPOS_PAG = ['pix','cartao'];

const pad = n => String(n).padStart(2,'0');
const ultimoDia = ym => { const [y,m] = ym.split('-').map(Number); return new Date(y,m,0).getDate(); };
const addMeses = (data, n) => { const [y,m,d] = data.split('-').map(Number); const t = new Date(y,m-1+n,1);
  const last = new Date(t.getFullYear(), t.getMonth()+1, 0).getDate();
  return t.getFullYear()+'-'+pad(t.getMonth()+1)+'-'+pad(Math.min(d,last)); };
const numBR = v => { if(v==null) return NaN; let s=String(v).trim().replace(/\s/g,''); if(s==='') return NaN; if(s.includes(',')) s=s.replace(/\./g,'').replace(',', '.'); return Number(s); };
const valorOk = v => { const n = Math.round(Math.abs(numBR(v))*100)/100; if(!(n>0)) throw new Error('Valor inválido'); return n; };
const checarData = d => { if(!/^\d{4}-\d{2}-\d{2}$/.test(d||'')) throw new Error('Data inválida'); return d.slice(0,7); };
function dividir(total, n){
  const c = Math.round(total*100), b = Math.floor(c/n), r = c - b*n, out = [];
  for(let i=0;i<n;i++) out.push((b + (i<r?1:0))/100);
  return out;
}
const ymAdd = (ym,n) => { const [y,m]=ym.split('-').map(Number); const d=new Date(y,m-1+n,1); return d.getFullYear()+'-'+pad(d.getMonth()+1); };
const mesesEntre = (a,b) => { const out=[]; for(let m=a; m<=b; m=ymAdd(m,1)) out.push(m); return out; };
const r2 = x => Math.round(x*100)/100;
const diaOpt = v => { if(v===''||v==null) return null; const n=Math.floor(+v); if(!(n>=1 && n<=31)) throw new Error('Dia deve ser entre 1 e 31'); return n; };
const ok = res => { if(res.error) throw new Error(res.error.message || 'Erro no banco'); return res.data; };

// Primeira abertura da conta: cria as listas padrão. Roda uma vez por sessão.
let semeando = null;
function semear(){
  if(!semeando) semeando = (async()=>{
    const c = ok(await cli().from('categorias').select('id').limit(1));
    if(!c.length) ok(await cli().from('categorias').insert(PADRAO_CATEGORIAS.map((x,i)=>({nome:x[0], grupo:x[1], limite:x[2], ordem:i+1, fixa: x[0]==='Aluguel'||x[0]==='Assinaturas'}))));
    const p = ok(await cli().from('pagamentos').select('id').limit(1));
    if(!p.length) ok(await cli().from('pagamentos').insert(PADRAO_PAGAMENTOS.map((x,i)=>({nome:x[0], tipo:x[1], ordem:i+1}))));
  })().catch(err=>{ semeando = null; throw err; });
  return semeando;
}

// Todas as linhas (ativas e arquivadas), para a tela de Ajustes
async function listas(){
  await semear();
  const [c,p,s] = await Promise.all([
    cli().from('categorias').select('*').order('ordem'),
    cli().from('pagamentos').select('*').order('ordem'),
    cli().from('pessoas').select('*').order('nome')
  ]);
  return {categorias: ok(c), pagamentos: ok(p), pessoas: ok(s)};
}

// O que a tela de lançamentos usa: só o que está ativo
async function apiConfig(){
  const l = await listas();
  const cats = l.categorias.filter(c=>c.ativa), pags = l.pagamentos.filter(p=>p.ativa);
  return {
    categorias: cats.map(c=>c.nome),
    pagamentos: pags.map(p=>p.nome),
    pix: pags.filter(p=>p.tipo==='pix').map(p=>p.nome),
    cartoes: pags.filter(p=>p.tipo==='cartao').map(p=>p.nome),
    pessoas: l.pessoas.filter(p=>p.ativa).map(p=>p.nome),
    ciclos: Object.fromEntries(pags.filter(p=>p.tipo==='cartao' && p.dia_fechamento).map(p=>[p.nome, {fechamento:p.dia_fechamento, vencimento:p.dia_vencimento}])),
    orcamento: Object.fromEntries(cats.filter(c=>c.limite!=null).map(c=>[c.nome, +c.limite])),
    grupos: Object.fromEntries(cats.map(c=>[c.nome, c.grupo])),
    fixas: cats.filter(c=>c.fixa).map(c=>c.nome)
  };
}

async function apiListarConfig(){ return listas(); }

// Cria ou altera uma linha de categoria, forma de pagamento ou pessoa
async function apiSalvarItem(tabela, o){
  if(!TABELAS[tabela]) throw new Error('Lista desconhecida');
  await semear();
  const nome = String(o.nome||'').trim().replace(/\s+/g,' ');
  if(!nome) throw new Error('Escreva um nome');
  const campos = {nome, ativa:true};
  if(tabela==='categorias'){
    if(!GRUPOS.includes(o.grupo)) throw new Error('Escolha em que grupo a categoria entra');
    campos.grupo = o.grupo;
    campos.limite = (o.limite===''||o.limite==null) ? null : valorOk(o.limite);
    campos.fixa = !!o.fixa;
  }
  if(tabela==='pagamentos'){
    if(!TIPOS_PAG.includes(o.tipo)) throw new Error('Escolha o tipo de pagamento');
    campos.tipo = o.tipo;
    campos.dia_fechamento = o.tipo==='cartao' ? diaOpt(o.dia_fechamento) : null;
    campos.dia_vencimento = o.tipo==='cartao' ? diaOpt(o.dia_vencimento) : null;
  }
  let id = o.id || null;
  if(!id){
    // mesmo nome já existente (talvez arquivado): reativa em vez de duplicar
    const ex = ok(await cli().from(tabela).select('id').eq('nome', nome).limit(1));
    if(ex.length) id = ex[0].id;
  }
  if(id){
    ok(await cli().from(tabela).update(campos).eq('id', id));
  } else {
    if(TABELAS[tabela] && tabela!=='pessoas'){
      const todas = ok(await cli().from(tabela).select('id'));
      campos.ordem = todas.length + 1;
    }
    ok(await cli().from(tabela).insert(campos));
  }
  return {ok:true};
}

async function apiArquivarItem(tabela, id, ativa){
  if(!TABELAS[tabela]) throw new Error('Lista desconhecida');
  ok(await cli().from(tabela).update({ativa: !!ativa}).eq('id', id));
  return true;
}

// Gera o lançamento do mês para cada gasto fixo ativo, se ainda não existir
async function gerarRecorrentes(ym){
  const recs = ok(await cli().from('recorrentes').select('*'));
  const ativos = recs.filter(r => r.inicio.slice(0,7) <= ym && (!r.fim || r.fim.slice(0,7) >= ym));
  if(!ativos.length) return;
  const jaTem = ok(await cli().from('lancamentos').select('recorrente_id').eq('mes', ym).not('recorrente_id','is',null))
    .map(x => x.recorrente_id);
  const excluidos = ok(await cli().from('recorrente_excecoes').select('recorrente_id').eq('mes', ym)).map(x => x.recorrente_id);
  const novos = ativos.filter(r => !jaTem.includes(r.id) && !excluidos.includes(r.id)).map(r => ({
    descricao: r.nome, valor: r.valor, tipo: r.tipo || 'saida', categoria: r.categoria || (r.tipo==='entrada' ? 'Renda' : null), banco: r.banco || '',
    data: ym+'-'+pad(Math.min(r.dia, ultimoDia(ym))), mes: ym, origem:'recorrente', recorrente_id: r.id
  }));
  if(novos.length) ok(await cli().from('lancamentos').insert(novos));
}

async function gravar(tabela, cols, id){
  if(id) ok(await cli().from(tabela).update(cols).eq('id', id));
  else ok(await cli().from(tabela).insert(cols));
  return {ok:true};
}

// Lançamentos e entradas de terceiros entre duas datas (gera os fixos dos meses envolvidos)
async function apiPeriodo(inicio, fim){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(inicio) || !/^\d{4}-\d{2}-\d{2}$/.test(fim)) throw new Error('Período inválido');
  await semear();
  for(const m of mesesEntre(inicio.slice(0,7), fim.slice(0,7))) await gerarRecorrentes(m);
  const [l,e] = await Promise.all([
    cli().from('lancamentos').select('*').gte('data', inicio).lte('data', fim).order('data', {ascending:false}),
    cli().from('emprestimos').select('*').gte('data', inicio).lte('data', fim).order('data', {ascending:false})
  ]);
  return {lancs: ok(l), emps: ok(e)};
}

// Busca em todos os meses
async function apiBuscarLancamentos(f){
  let q = cli().from('lancamentos').select('*').order('data', {ascending:false}).limit(300);
  const texto = String(f.texto||'').replace(/[%_,()]/g,'').trim();
  if(texto) q = q.ilike('descricao', '%'+texto+'%');
  if(f.categoria) q = q.eq('categoria', f.categoria);
  if(f.banco) q = q.eq('banco', f.banco);
  if(f.min!==''&&f.min!=null&&f.min!==undefined) q = q.gte('valor', numBR(f.min));
  if(f.max!==''&&f.max!=null&&f.max!==undefined) q = q.lte('valor', numBR(f.max));
  return ok(await q);
}

// Quanto cada pessoa emprestou no cartão e quanto já pagou de volta
async function apiTerceirosResumo(){
  const [e,p] = await Promise.all([
    cli().from('emprestimos').select('pessoa,valor'),
    cli().from('terceiros_pagamentos').select('*').order('data', {ascending:false})
  ]);
  const emps = ok(e), pags = ok(p), mapa = {};
  const pega = n => mapa[n] = mapa[n] || {pessoa:n, emprestado:0, pago:0};
  emps.forEach(x => pega(x.pessoa).emprestado += +x.valor);
  pags.forEach(x => pega(x.pessoa).pago += +x.valor);
  const saldos = Object.values(mapa).map(s => ({pessoa:s.pessoa, emprestado:r2(s.emprestado), pago:r2(s.pago), falta:r2(s.emprestado - s.pago)}))
    .sort((a,b) => b.falta - a.falta);
  return {saldos, pagamentos: pags};
}
async function apiRegistrarPagamentoTerceiro(o){
  const pessoa = String(o.pessoa||'').trim();
  if(!pessoa) throw new Error('Informe de quem veio o pagamento');
  const valor = valorOk(o.valor);
  const data = o.data || new Date().toISOString().slice(0,10);
  checarData(data);
  ok(await cli().from('terceiros_pagamentos').insert({pessoa, valor, data, obs: o.obs || ''}));
  return {ok:true};
}
async function apiExcluirPagamentoTerceiro(id){ ok(await cli().from('terceiros_pagamentos').delete().eq('id', id)); return true; }

// Investimentos e reserva de emergência
async function apiListarInvestimentos(){
  return ok(await cli().from('investimentos').select('*').order('reserva', {ascending:false}).order('nome'));
}
async function apiSalvarInvestimento(o){
  const valor = o.valor===''||o.valor==null ? 0 : r2(Math.max(0, numBR(o.valor)));
  if(!Number.isFinite(valor)) throw new Error('Valor inválido');
  const aporte = o.aporte===''||o.aporte==null ? null : r2(Math.max(0, numBR(o.aporte)));
  const hojeIso = new Date().toISOString().slice(0,10);
  if(o.reserva){
    const meta = o.meta_meses===''||o.meta_meses==null ? 6 : Math.floor(+o.meta_meses);
    if(!(meta>0)) throw new Error('Meta em meses deve ser maior que zero');
    const campos = {nome:'Reserva de emergência', tipo:'Reserva', valor, aporte:null, reserva:true, meta_meses:meta, atualizado_em:hojeIso};
    const ex = ok(await cli().from('investimentos').select('id').eq('reserva', true).limit(1));
    if(ex.length) ok(await cli().from('investimentos').update(campos).eq('id', ex[0].id));
    else ok(await cli().from('investimentos').insert(campos));
    return {ok:true};
  }
  const nome = String(o.nome||'').trim().replace(/\s+/g,' ');
  if(!nome) throw new Error('Escreva o nome do investimento');
  const campos = {nome, tipo: String(o.tipo||'Outro'), valor, aporte, reserva:false, meta_meses:null, atualizado_em:hojeIso};
  if(o.id) ok(await cli().from('investimentos').update(campos).eq('id', o.id));
  else ok(await cli().from('investimentos').insert(campos));
  return {ok:true};
}
async function apiExcluirInvestimento(id){ ok(await cli().from('investimentos').delete().eq('id', id)); return true; }

const API = {
  apiConfig, apiListarConfig, apiSalvarItem, apiArquivarItem,
  apiPeriodo, apiBuscarLancamentos, apiTerceirosResumo, apiRegistrarPagamentoTerceiro, apiExcluirPagamentoTerceiro,
  apiListarInvestimentos, apiSalvarInvestimento, apiExcluirInvestimento,

  async apiListar(ym){
    await gerarRecorrentes(ym);
    return ok(await cli().from('lancamentos').select('*').eq('mes', ym).order('data', {ascending:false}));
  },

  async apiSalvar(l){
    const c = await apiConfig();
    const mes = checarData(l.data);
    const valor = valorOk(l.valor);
    if(!l.descricao || !l.descricao.trim()) throw new Error('Informe o nome');
    const base = {data: l.data, mes, descricao: l.descricao.trim(), valor, obs: l.obs || ''};
    if(l.tipo === 'entrada'){
      if(l.repete && !l.id){
        ok(await cli().from('recorrentes').insert({nome: base.descricao, tipo:'entrada', categoria:'Renda', banco:'',
          valor, dia: +l.data.slice(8,10), inicio: l.data, fim: null}));
        await gerarRecorrentes(mes);
        return {recorrente: true};
      }
      return gravar('lancamentos', Object.assign(base, {tipo:'entrada', categoria:'Renda', banco:'', origem:'manual'}), l.id);
    }
    if(!c.pagamentos.includes(l.banco)) throw new Error('Escolha a forma de pagamento');
    if(!c.categorias.includes(l.categoria)) throw new Error('Escolha a categoria');
    const cols = Object.assign(base, {tipo:'saida', banco: l.banco, categoria: l.categoria,
      origem: l.origem || 'manual', recorrente_id: l.recorrente_id || null, parcela: l.parcela || null, grupo_id: l.grupo_id || null});
    if(l.id) return gravar('lancamentos', cols, l.id);
    if(l.repete){
      ok(await cli().from('recorrentes').insert({nome: cols.descricao, tipo:'saida', categoria: cols.categoria, banco: cols.banco,
        valor, dia: +l.data.slice(8,10), inicio: l.data, fim: null}));
      await gerarRecorrentes(mes);
      return {recorrente: true};
    }
    const n = Math.floor(+l.parcelas || 0);
    if(n > 1){
      if(c.pix.includes(l.banco)) throw new Error('Pix não é parcelado');
      const grupo = crypto.randomUUID();
      const k = Math.min(n, Math.max(1, Math.floor(+l.parcelaAtual || 1)));
      const vals = l.modoValor === 'parcela' ? Array(n).fill(valor) : dividir(valor, n);
      const linhas = vals.map((v,i) => ({v,i})).filter(x => x.i >= k-1).map(({v,i}) => { const d = addMeses(l.data, i+1); // 1ª parcela no mês seguinte à compra
        return Object.assign({}, cols, {valor: v, data: d, mes: d.slice(0,7), parcela: (i+1)+'/'+n, grupo_id: grupo, recorrente_id: null}); });
      ok(await cli().from('lancamentos').insert(linhas));
      return {parcelas: n-k+1};
    }
    return gravar('lancamentos', cols, null);
  },

  async apiExcluir(id){ ok(await cli().from('lancamentos').delete().eq('id', id)); return true; },

  // escopo: 'um' (só este), 'grupo' (todas as parcelas), 'a_partir' (este mês em diante, para repetidos)
  async apiExcluirLancamento(id, escopo){
    const l = ok(await cli().from('lancamentos').select('*').eq('id', id).single());
    if(l.recorrente_id){
      if(escopo==='a_partir'){
        const prev = ymAdd(l.mes, -1);
        ok(await cli().from('recorrentes').update({fim: prev+'-'+pad(ultimoDia(prev))}).eq('id', l.recorrente_id));
        ok(await cli().from('lancamentos').delete().eq('recorrente_id', l.recorrente_id).gte('mes', l.mes));
      } else {
        ok(await cli().from('recorrente_excecoes').insert({recorrente_id: l.recorrente_id, mes: l.mes}));
        ok(await cli().from('lancamentos').delete().eq('id', id));
      }
      return true;
    }
    if(escopo==='grupo' && l.grupo_id) ok(await cli().from('lancamentos').delete().eq('grupo_id', l.grupo_id));
    else ok(await cli().from('lancamentos').delete().eq('id', id));
    return true;
  },

  async apiListarEmprestimos(ym){
    return ok(await cli().from('emprestimos').select('*').eq('mes', ym).order('data', {ascending:false}));
  },

  async apiSalvarEmprestimo(e){
    const c = await apiConfig();
    const mes = checarData(e.data);
    const valor = valorOk(e.valor);
    if(!c.cartoes.includes(e.cartao)) throw new Error('Escolha o cartão');
    if(!e.pessoa || !String(e.pessoa).trim()) throw new Error('Informe de quem é o gasto');
    const pessoa = String(e.pessoa).trim();
    if(!c.pessoas.includes(pessoa)) await apiSalvarItem('pessoas', {nome: pessoa});
    const base = {data: e.data, mes, cartao: e.cartao, pessoa, descricao: e.descricao || '', valor};
    if(e.id) return gravar('emprestimos', base, e.id); // edição: muda só esta linha
    const n = Math.floor(+e.parcelas || 0);
    if(n > 1){
      const grupo = crypto.randomUUID();
      const k = Math.min(n, Math.max(1, Math.floor(+e.parcelaAtual || 1)));
      const vals = e.modoValor === 'parcela' ? Array(n).fill(valor) : dividir(valor, n);
      const linhas = vals.map((v,i) => ({v,i})).filter(x => x.i >= k-1).map(({v,i}) => { const d = addMeses(e.data, i+1); // 1ª parcela no mês seguinte à compra
        return Object.assign({}, base, {valor: v, data: d, mes: d.slice(0,7), parcela: (i+1)+'/'+n, grupo_id: grupo}); });
      ok(await cli().from('emprestimos').insert(linhas));
      return {parcelas: n-k+1};
    }
    return gravar('emprestimos', base, e.id || null);
  },

  async apiExcluirEmprestimo(id){ ok(await cli().from('emprestimos').delete().eq('id', id)); return true; },

  async apiListarMarcas(){ return ok(await cli().from('marcas').select('chave')).map(x => x.chave); },

  async apiMarcar(chave, marcado){
    if(marcado){ const {error} = await cli().from('marcas').insert({chave}); if(error && error.code !== '23505') throw error; }
    else ok(await cli().from('marcas').delete().eq('chave', chave));
    return true;
  },

  async apiListarRecorrentes(){ return ok(await cli().from('recorrentes').select('*').order('nome')); },

  async apiAtualizarRecorrente(id, valor, ym){
    const v = valorOk(valor);
    ok(await cli().from('recorrentes').update({valor: v}).eq('id', id));
    ok(await cli().from('lancamentos').update({valor: v}).eq('recorrente_id', id).gte('mes', ym));
    return true;
  },

  async apiEncerrarRecorrente(id, ym){
    ok(await cli().from('recorrentes').update({fim: ym+'-'+pad(ultimoDia(ym))}).eq('id', id));
    ok(await cli().from('lancamentos').delete().eq('recorrente_id', id).gt('mes', ym));
    return true;
  },

  async apiLerPrint(b64, mime){
    const c = await apiConfig();
    const {data, error} = await cli().functions.invoke('ler-print', {body: {imagem: b64, mime,
      categorias: c.categorias, pagamentos: c.pagamentos}});
    if(error) throw new Error(error.message || 'Falha na leitura');
    if(data && data.error) throw new Error(data.error);
    return data;
  }
};
window.API = API;

// Entrada por link no e-mail (sem senha)
window.AUTH = {
  async entrarSenha(email, senha){
    const {error} = await cli().auth.signInWithPassword({email, password: senha});
    if(error) throw error;
  },
  async definirSenha(senha){
    if(!senha || senha.length < 6) throw new Error('A senha precisa ter pelo menos 6 caracteres');
    const {error} = await cli().auth.updateUser({password: senha});
    if(error) throw error;
  },
  async entrar(email){
    const {error} = await cli().auth.signInWithOtp({email, options:{emailRedirectTo: location.origin + location.pathname}});
    if(error) throw error;
  },
  async sessao(){ const {data} = await cli().auth.getSession(); return data.session; },
  onChange(cb){ cli().auth.onAuthStateChange((_e, s) => cb(!!s)); },
  async sair(){ await cli().auth.signOut(); }
};
})();
