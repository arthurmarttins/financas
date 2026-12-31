<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#000000">
<title>Finanças AM</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
:root{
  color-scheme:dark;
  --paper:#000000; --surface:#111113; --ink:#F5F5F4; --ink2:#B8BDB9; --mut:#8A918C; --line:#26282B;
  --acc:#A5B4FC; --acc-soft:#1E2140; --sage:#818CF8; --sand:#FBBF77;
  --red:#F87171; --red-soft:#2A1517; --amber:#FBBF24; --amber-soft:#2A2010;
  --r:14px; --amber-txt:#FDE68A; --red-txt:#FCA5A5; --safe-b:env(safe-area-inset-bottom,0px);
}
*{box-sizing:border-box}
html,body{margin:0;background:var(--paper);color:var(--ink)}
body{font-family:"Google Sans","Google Sans Flex",Roboto,system-ui,-apple-system,"Segoe UI",sans-serif;font-size:16px;line-height:1.45;-webkit-font-smoothing:antialiased}
button,input,select{font:inherit;color:inherit}
:focus-visible{outline:2px solid var(--acc);outline-offset:2px;border-radius:6px}
.num{font-variant-numeric:tabular-nums}
.muted{color:var(--mut)}
.neg{color:var(--red)} .pos{color:var(--acc)} .warn{color:var(--amber)}
.hide{display:none!important}

/* cabeçalho com seletor de mês */
.topo{position:sticky;top:0;z-index:5;background:var(--paper);border-bottom:1px solid var(--line)}
.topo-in{max-width:640px;margin:auto;display:flex;align-items:center;justify-content:space-between;padding:12px 16px}
.topo h1{font-size:17px;font-weight:600;margin:0;letter-spacing:-.01em}
.mes{display:flex;align-items:center;gap:4px}
.mes button{width:36px;height:36px;border:0;border-radius:99px;background:transparent;font-size:22px;line-height:1;cursor:pointer;color:var(--ink2)}
.mes button:hover{background:var(--line)}
.mes span{min-width:104px;text-align:center;font-weight:600;font-variant-numeric:tabular-nums}

main{max-width:640px;margin:auto;padding:8px 16px 120px}
section{animation:none}
h2{font-size:15px;font-weight:600;margin:28px 0 8px;color:var(--ink2)}
.rot{font-size:13px;color:var(--mut);margin:0}
.big{font-size:40px;font-weight:600;letter-spacing:-.02em;margin:2px 0 0;line-height:1.1}
.sub{margin:6px 0 0;color:var(--ink2);font-size:15px}

/* listas */
.lista{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);overflow:hidden}
.item{display:flex;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid var(--line)}
.item:last-child{border-bottom:0}
.item .t{font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.item .s{font-size:13px;color:var(--mut);margin-top:2px}
.item .v{text-align:right;font-variant-numeric:tabular-nums;font-weight:500;white-space:nowrap}
.item.toque{cursor:pointer}
.item.toque:active{background:#17181A}
.dia{font-size:13px;color:var(--mut);margin:20px 4px 6px;font-weight:500}

/* barras */
.barra{height:8px;background:#1F2123;border-radius:99px;position:relative;overflow:hidden;margin-top:8px}
.barra>i{position:absolute;left:0;top:0;bottom:0;background:var(--acc);border-radius:99px}
.barra>i.estour{background:var(--red)} .barra>i.perto{background:var(--amber)}
.barra>b{position:absolute;top:-3px;bottom:-3px;width:2px;background:var(--ink)}
.split{display:flex;height:14px;border-radius:99px;overflow:hidden;background:#1F2123;margin-top:16px}
.split>i{display:block;height:100%}
.legenda{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:8px}
.legenda li{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--ink2)}
.legenda li b{margin-left:auto;font-weight:500;font-variant-numeric:tabular-nums;color:var(--ink)}
.dot{width:10px;height:10px;border-radius:3px;flex:none}
.st{width:10px;height:10px;border-radius:99px;flex:none;margin-top:6px}
.st.ok{background:var(--acc)} .st.atencao{background:var(--amber)} .st.risco{background:var(--red)}
.comp{margin:14px 0 0;font-size:14px}
.alerta{padding:12px 14px;border-radius:12px;background:var(--amber-soft);color:#FDE68A;font-size:14px;margin-bottom:8px}
.alerta.r{background:var(--red-soft);color:#FCA5A5}

/* formulários */
.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:16px}
form .campo{margin-top:16px}
form label.l{display:block;font-size:13px;color:var(--mut);margin:16px 0 6px}
.valor{display:block;margin-top:4px}
.valor input{width:100%;border:0;background:transparent;font-size:44px;font-weight:600;letter-spacing:-.02em;padding:4px 0;font-variant-numeric:tabular-nums;color:var(--ink)}
.valor input::placeholder{color:#4B5150}
.valor-linha{border-bottom:1px solid var(--line);padding-bottom:6px}
input[type=date]{min-width:0;max-width:100%;display:block;-webkit-appearance:none;appearance:none;text-align:left;height:50px;box-sizing:border-box}
input.txt,select.txt,input[type=date],input[type=number]{width:100%;padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:var(--surface);font-size:16px}
input.txt:focus,input[type=date]:focus,input[type=number]:focus{outline:2px solid var(--acc);outline-offset:0;border-color:transparent}
.campos2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.seg{display:inline-flex;background:#1C1D20;border-radius:12px;padding:3px;gap:2px}
.seg button{border:0;background:transparent;padding:9px 14px;border-radius:9px;cursor:pointer;color:var(--ink2);font-size:14px}
.seg button[aria-pressed=true]{background:var(--surface);color:var(--ink);font-weight:600;box-shadow:0 1px 2px rgba(22,32,28,.08)}
.seg.cheio{display:flex}.seg.cheio button{flex:1}
.pills{display:flex;flex-wrap:wrap;gap:8px}
.pills button{border:1px solid var(--line);background:var(--surface);border-radius:99px;padding:8px 13px;font-size:14px;cursor:pointer;color:var(--ink2)}
.pills button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:#0A0A0B}
.check{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 0;border-bottom:1px solid var(--line);cursor:pointer;font-size:15px}
.check:last-of-type{border-bottom:0}
.check input{width:22px;height:22px;accent-color:var(--acc);margin:0}
.stepper{display:flex;align-items:center;gap:12px;margin-top:12px}
.stepper button{width:40px;height:40px;border-radius:99px;border:1px solid var(--line);background:var(--surface);font-size:20px;cursor:pointer}
.stepper span.n{min-width:28px;text-align:center;font-weight:600;font-size:18px;font-variant-numeric:tabular-nums}
.acoes{display:grid;gap:10px;margin-top:24px}
.btn{width:100%;padding:16px;border:0;border-radius:14px;background:var(--acc);color:#0A0A0B;font-weight:600;font-size:16px;cursor:pointer}
.btn:disabled{opacity:.5;cursor:default}
.btn2{width:100%;padding:14px;border:1px solid var(--line);border-radius:14px;background:var(--surface);font-weight:500;cursor:pointer}
.link{background:none;border:0;padding:12px;color:var(--ink2);cursor:pointer;text-decoration:underline;text-underline-offset:3px;margin:4px auto 0;display:block}
.acao{background:none;border:0;padding:6px 0;color:var(--acc);font-weight:500;cursor:pointer;font-size:14px}
.acao.perigo{color:var(--red)}
.item .sub-acoes{display:flex;gap:14px;align-items:center}
.pess{display:flex;gap:8px;align-items:center}
.ler{display:flex;align-items:center;gap:14px;padding:14px 16px;border:1px dashed #3A3E3B;border-radius:var(--r);cursor:pointer;background:var(--surface)}
.ler:hover{border-color:var(--acc)}
.ler.over{border-color:var(--acc);background:var(--acc-soft)}
.ler .ico{width:40px;height:40px;border-radius:12px;background:var(--acc-soft);display:grid;place-items:center;color:var(--acc);font-size:20px;flex:none}
.ler .tx{font-weight:500}.ler .tx small{display:block;color:var(--mut);font-weight:400;font-size:13px;margin-top:2px}
.prev{display:block;width:100%;max-height:260px;object-fit:contain;border-radius:12px;margin-top:10px;border:1px solid var(--line);background:#fff}
.aviso{font-size:14px;margin-top:10px;color:var(--ink2)}
.falta{box-shadow:inset 0 -2px 0 var(--amber)}
.erro{color:var(--red);font-size:14px;margin-top:10px}

/* navegação inferior */
.tabs{position:fixed;left:0;right:0;bottom:0;background:var(--surface);border-top:1px solid var(--line);padding:6px 8px calc(6px + var(--safe-b));z-index:6}
.tabs-in{max-width:640px;margin:auto;display:grid;grid-template-columns:repeat(6,1fr);gap:4px}
.tabs button{border:0;background:none;padding:8px 0;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:11.5px!important;border-radius:12px;cursor:pointer;color:var(--mut);font-size:12px;display:grid;justify-items:center;gap:3px}
.tabs button svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;display:block}
.tabs button[aria-selected=true]{color:var(--acc);font-weight:600}
.tabs button[aria-selected=true] svg{stroke-width:2.2}

/* aviso flutuante */
#toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(88px + var(--safe-b));background:var(--ink);color:#0A0A0B;padding:12px 16px;border-radius:12px;font-size:14px;max-width:calc(100% - 32px);box-shadow:0 8px 24px rgba(22,32,28,.18);opacity:0;pointer-events:none;transition:opacity .2s}
#toast.on{opacity:1}
#toast.e{background:var(--red);color:#000}

@media (min-width:720px){
  .big{font-size:52px}
  .tabs-in{max-width:560px}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
</style>
</head>
<body>

<header class="topo" id="topoBar">
  <div class="topo-in">
    <h1>Finanças AM</h1>
    <div class="mes">
      <button type="button" id="prevM" aria-label="Mês anterior">‹</button>
      <span id="mesTxt" aria-live="polite"></span>
      <button type="button" id="nextM" aria-label="Próximo mês">›</button>
    </div>
  </div>
</header>

<main>

<!-- ENTRAR -->
<section id="v-login" class="hide" style="padding-top:40px">
  <h2 style="font-size:22px;color:var(--ink);margin:0 0 6px">Entrar</h2>
  <p class="muted" style="margin:0 0 20px">Entre com e-mail e senha. Se ainda não tem senha, use o link por e-mail.</p>
  <form id="formLogin" class="card">
    <label class="l" for="lEmail" style="margin-top:0">E-mail</label>
    <input class="txt" id="lEmail" type="email" required autocomplete="email" placeholder="voce@exemplo.com">
    <label class="l" for="lSenha">Senha</label>
    <input class="txt" id="lSenha" type="password" autocomplete="current-password" placeholder="Sua senha">
    <div class="acoes"><button class="btn" type="submit">Entrar</button><button class="btn2" type="button" id="btnLink">Enviar link por e-mail</button></div>
    <p class="aviso" id="lMsg"></p>
  </form>
</section>

<!-- REGISTRAR -->
<section id="v-novo">
  <div class="card" style="margin-bottom:12px">
    <label class="l" for="frase" style="margin-top:0">Digite rápido</label>
    <div style="display:flex;gap:8px">
      <input class="txt" id="frase" placeholder="ex.: mercado 120 ontem no Nubank" autocomplete="off">
      <button class="btn2" id="btnFrase" type="button" style="width:auto;padding:12px 16px">Preencher</button>
    </div>
    <p class="aviso" id="msgFrase"></p>
  </div>
  <label class="ler" id="drop" for="arq">
    <span class="ico" aria-hidden="true">+</span>
    <span class="tx">Ler um print ou comprovante<small>Tire uma foto, escolha um arquivo ou cole com Ctrl+V</small></span>
  </label>
  <input type="file" id="arq" accept="image/*" capture="environment" hidden>
  <img id="prev" class="prev hide" alt="Prévia do comprovante">
  <button class="btn2 hide" id="btnLer" type="button" style="margin-top:10px">Ler com IA</button>
  <div id="msgLer"></div>

  <form id="form" class="campo" style="margin-top:20px">
    <input type="hidden" id="fId">
    <div class="seg" id="segTipo" role="group" aria-label="Tipo de lançamento">
      <button type="button" data-v="saida" aria-pressed="true">Gasto</button>
      <button type="button" data-v="entrada" aria-pressed="false">Entrada</button>
    </div>

    <label class="valor valor-linha" for="fValor">
      <span class="rot" id="lblValor">Quanto</span>
      <input id="fValor" type="text" inputmode="decimal" autocomplete="off" placeholder="0,00" required>
    </label>

    <label class="l" for="fDesc">Nome</label>
    <input class="txt" id="fDesc" required placeholder="Ex.: Mercado Extra" list="sugDesc" autocomplete="off">
    <datalist id="sugDesc"></datalist>

    <label class="l" for="fData">Data</label>
    <input type="date" id="fData" required>

    <div class="campo" style="margin-top:12px">
      <label class="check"><span>Repete todo mês</span><input type="checkbox" id="fRepete"></label>
    </div>
    <div id="bloSai">
      <div class="campo">
        <span class="rot">Pagamento</span>
        <div class="pills" id="pills" role="group" aria-label="Forma de pagamento"></div>
      </div>
      <div class="campo">
        <span class="rot">Categoria</span>
        <div class="pills" id="pillsCat" role="group" aria-label="Categoria"></div>
        <button class="acao" type="button" id="btnNovaCat" style="margin-top:8px">+ Nova categoria</button>
        <div id="boxNovaCat" class="hide" style="margin-top:8px;display:grid;gap:8px">
          <input class="txt" id="ncNome" placeholder="Nome da categoria" autocomplete="off" aria-label="Nome da nova categoria">
          <select class="txt" id="ncGrupo" aria-label="Entra em">
            <option value="necessidade">Necessidade</option>
            <option value="desejo">Desejo</option>
            <option value="outro">Não entra na conta</option>
          </select>
          <button class="btn2" type="button" id="ncCriar">Criar e usar</button>
        </div>
      </div>

      <div class="campo" style="margin-top:12px">
        <label class="check" id="linhaParc"><span>Parcelado</span><input type="checkbox" id="fParc"></label>
        <div id="bloParc" class="hide" style="padding:4px 0 8px">
          <div class="stepper">
            <button type="button" id="nMenos" aria-label="Menos parcelas">−</button>
            <span class="n" id="nVal">2</span>
            <button type="button" id="nMais" aria-label="Mais parcelas">+</button>
            <span class="muted">parcelas</span>
          </div>
          <div class="stepper" style="margin-top:10px">
            <button type="button" id="kMenos" aria-label="Parcela atual anterior">−</button>
            <span class="n" id="kVal">1</span>
            <button type="button" id="kMais" aria-label="Parcela atual seguinte">+</button>
            <span class="muted">parcela atual (1 = compra nova)</span>
          </div>
          <div class="seg cheio" id="segModo" role="group" aria-label="O valor informado é" style="margin-top:12px;width:100%">
            <button type="button" data-v="total" aria-pressed="true">Valor é o total</button>
            <button type="button" data-v="parcela" aria-pressed="false">Valor é da parcela</button>
          </div>
          <div class="aviso" id="prevParc"></div>
        </div>
      </div>
    </div>

    <label class="l" for="fObs">Observação</label>
    <input class="txt" id="fObs" placeholder="Opcional">

    <div class="acoes">
      <button class="btn" type="submit" id="btnSalvar">Salvar lançamento</button>
      <button class="btn2" type="button" id="btnSalvarNovo">Salvar e lançar outro</button>
    </div>
    <button class="link" type="button" id="btnLimpar">Limpar tudo</button>
    <div id="boxExcluir" class="hide" style="display:grid;gap:8px;margin-top:4px"></div>
    <div id="msgForm"></div>
  </form>
</section>

<!-- PAINEL DO MÊS -->
<section id="v-mes" class="hide">
  <div style="margin-top:12px">
    <p class="rot">Sobra no mês</p>
    <p class="big num" id="sobra"></p>
    <p class="sub num" id="sub"></p>
    <div class="split" id="split" aria-hidden="true"></div>
    <ul class="legenda" id="legenda"></ul>
    <p class="comp" id="comp"></p>
  </div>

  <h2>Atenção</h2>
  <div id="alertas"></div>

  <h2>Saúde financeira</h2>
  <div class="lista" id="saude"></div>
  <p class="rot" style="margin:8px 4px 0" id="refSaude"></p>

  <h2>Orçamento por categoria</h2>
  <div class="lista" id="orc"></div>

  <h2>Por forma de pagamento</h2>
  <div class="lista" id="pag"></div>

  <h2>Compromisso futuro</h2>
  <p class="rot" style="margin:0 0 8px">O que já está comprometido nos próximos 12 meses, a partir deste mês.</p>
  <div class="lista" id="compro"></div>
  <ul class="legenda" id="comproLeg"></ul>

  <h2>Últimos 6 meses</h2>
  <div class="campos2" style="margin-bottom:8px">
    <select class="txt" id="histCat" aria-label="Mostrar"></select>
  </div>
  <div class="lista" id="hist"></div>

  <h2>Maiores gastos</h2>
  <div class="lista" id="top"></div>
</section>

<!-- FATURAS -->
<section id="v-faturas" class="hide">
  <div class="seg cheio" id="segFat" role="group" aria-label="Como ver a fatura" style="margin-top:12px">
    <button type="button" data-v="mes" aria-pressed="true">Mês</button>
    <button type="button" data-v="ciclo" aria-pressed="false">Ciclo da fatura</button>
  </div>
  <div style="margin-top:12px">
    <p class="rot">Total das faturas</p>
    <p class="big num" id="totalFat"></p>
    <p class="sub" id="subFat"></p>
  </div>
  <h2>Por cartão</h2>
  <div class="lista" id="faturas"></div>

  <h2>A pagar neste mês</h2>
  <p class="rot" style="margin:0 0 8px" id="pagarTotal"></p>
  <div class="lista" id="pagar"></div>

  <h2>Quanto falta receber</h2>
  <p class="rot" style="margin:0 0 8px">Gastos de terceiros no cartão menos o que já voltou. Quitar registra o restante de uma vez.</p>
  <div class="lista" id="terc"></div>
  <form id="formPagTerc" class="card" style="margin-top:12px">
    <label class="l" for="tPessoa" style="margin-top:0">De quem veio o pagamento</label>
    <input class="txt" id="tPessoa" required list="sugPessoa" placeholder="Ex.: Pai" autocomplete="off">
    <div class="campos2">
      <div><label class="l" for="tValor">Valor</label><input class="txt" id="tValor" type="text" inputmode="decimal" placeholder="Parcial ou total" required></div>
      <div><label class="l" for="tData">Data</label><input type="date" id="tData" required></div>
    </div>
    <label class="l" for="tObs">Observação</label>
    <input class="txt" id="tObs" placeholder="Opcional">
    <div class="acoes"><button class="btn2" type="submit">Registrar pagamento</button></div>
  </form>
  <h2>Pagamentos recebidos</h2>
  <div class="lista" id="pagTerc"></div>

  <h2>Gasto de terceiro no cartão</h2>
  <form id="formEmp" class="card">
    <label class="valor valor-linha" for="eValor">
      <span class="rot" id="lblEValor">Quanto</span>
      <input id="eValor" type="text" inputmode="decimal" placeholder="0,00" required>
    </label>
    <label class="l" for="eDesc">O que foi</label>
    <input class="txt" id="eDesc" placeholder="Ex.: Ventilador">
    <div class="campos2">
      <div><label class="l" for="eData">Data</label><input type="date" id="eData" required></div>
      <div><label class="l" for="ePessoa">De quem</label><input class="txt" id="ePessoa" required list="sugPessoa" placeholder="Ex.: Pai"><datalist id="sugPessoa"></datalist></div>
    </div>
    <span class="rot" style="display:block;margin-top:16px">Cartão</span>
    <div class="pills" id="pillsEp" role="group" aria-label="Cartão" style="margin-top:8px"></div>
    <label class="check" style="margin-top:8px"><span>Parcelado</span><input type="checkbox" id="eParc"></label>
    <div id="bloEParc" class="hide">
      <div class="stepper">
        <button type="button" id="eMenos" aria-label="Menos parcelas">−</button>
        <span class="n" id="eNVal">2</span>
        <button type="button" id="eMais" aria-label="Mais parcelas">+</button>
        <span class="muted">parcelas</span>
      </div>
      <div class="stepper" style="margin-top:10px">
        <button type="button" id="ekMenos" aria-label="Parcela atual anterior">−</button>
        <span class="n" id="ekVal">1</span>
        <button type="button" id="ekMais" aria-label="Parcela atual seguinte">+</button>
        <span class="muted">parcela atual (1 = compra nova)</span>
      </div>
      <div class="seg cheio" id="segEModo" role="group" style="margin-top:12px;width:100%">
        <button type="button" data-v="total" aria-pressed="true">Valor é o total</button>
        <button type="button" data-v="parcela" aria-pressed="false">Valor é da parcela</button>
      </div>
      <div class="aviso" id="prevEParc"></div>
    </div>
    <div class="acoes"><button class="btn" type="submit" id="btnEmp">Salvar gasto de terceiro</button><button class="btn2 hide" type="button" id="btnEmpCancel">Cancelar edição</button></div>
  </form>

  <h2>Lançados neste mês</h2>
  <div class="lista" id="listaEmp"></div>
</section>

<!-- INVESTIMENTOS -->
<section id="v-invest" class="hide">
  <div style="margin-top:12px">
    <p class="rot">Reserva de emergência</p>
    <p class="big num" id="resSaldo"></p>
    <p class="sub" id="resSub"></p>
    <div class="barra" id="resBarra" role="img" aria-label="Progresso da reserva"></div>
  </div>
  <div class="lista" id="resCobertura" style="margin-top:14px"></div>
  <form id="formRes" class="card" style="margin-top:12px">
    <div class="campos2">
      <div><label class="l" for="resValor" style="margin-top:0">Saldo atual da reserva</label><input class="txt" id="resValor" type="text" inputmode="decimal" placeholder="0,00"></div>
      <div><label class="l" for="resMeta" style="margin-top:0">Meses que quero cobrir</label><input class="txt" id="resMeta" type="number" inputmode="numeric" min="1" step="1" placeholder="6"></div>
    </div>
    <div class="acoes"><button class="btn2" type="submit">Salvar reserva</button></div>
  </form>

  <h2>Outros investimentos</h2>
  <div class="lista" id="invLista"></div>
  <form id="formInv" class="card" style="margin-top:12px">
    <label class="l" for="invNome" style="margin-top:0">Novo investimento</label>
    <input class="txt" id="invNome" required placeholder="Ex.: CDB Inter" autocomplete="off">
    <div class="campos2">
      <div><label class="l" for="invTipo">Tipo</label>
        <select class="txt" id="invTipo">
          <option>Renda fixa</option><option>Ações</option><option>Fundos</option><option>Cripto</option><option>Outro</option>
        </select></div>
      <div><label class="l" for="invValor">Saldo atual</label><input class="txt" id="invValor" type="text" inputmode="decimal" placeholder="0,00"></div>
    </div>
    <label class="l" for="invAporte">Aporte mensal (opcional)</label>
    <input class="txt" id="invAporte" type="text" inputmode="decimal" placeholder="0,00">
    <div class="acoes"><button class="btn2" type="submit">Adicionar investimento</button></div>
  </form>
</section>

<!-- LANÇAMENTOS -->
<section id="v-lista" class="hide">
  <div style="margin-top:12px">
    <p class="rot" id="contaLista"></p>
  </div>
  <div class="card" style="margin-top:12px">
    <input class="txt" id="buscaTxt" placeholder="Buscar por nome" autocomplete="off" aria-label="Buscar por nome">
    <div class="campos2" style="margin-top:8px">
      <select class="txt" id="buscaCat" aria-label="Categoria"><option value="">Todas as categorias</option></select>
      <select class="txt" id="buscaBanco" aria-label="Forma de pagamento"><option value="">Todas as formas</option></select>
    </div>
    <div class="campos2" style="margin-top:8px">
      <input class="txt" id="buscaMin" type="text" inputmode="decimal" placeholder="Valor mínimo" aria-label="Valor mínimo">
      <input class="txt" id="buscaMax" type="text" inputmode="decimal" placeholder="Valor máximo" aria-label="Valor máximo">
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
      <button class="acao" id="buscaLimpar" type="button">Limpar filtros</button>
      <button class="acao" id="btnCsv" type="button">Exportar CSV</button>
    </div>
  </div>
  <div id="dias"></div>

  <h2 id="h2Fixos">Repetidos todo mês</h2>
  <p class="rot" style="margin:0 0 8px" id="notaRec"></p>
  <div class="lista" id="recs"></div>
</section>

<!-- AJUSTES -->
<section id="v-ajustes" class="hide">
  <div style="margin-top:12px">
    <p class="rot">Suas categorias, limites, formas de pagamento e pessoas. Mudanças valem a partir de agora: os lançamentos antigos ficam como estão.</p>
  </div>

  <h2>Categorias e limites</h2>
  <p class="rot" style="margin:0 0 8px">Limite é o quanto você quer gastar por mês. "Necessidade" e "Desejo" entram nos indicadores de saúde financeira.</p>
  <div class="lista" id="ajCat"></div>
  <form id="formCat" class="card" style="margin-top:12px">
    <label class="l" for="nCatNome" style="margin-top:0">Nova categoria</label>
    <input class="txt" id="nCatNome" required placeholder="Ex.: Academia" autocomplete="off">
    <div class="campos2">
      <div><label class="l" for="nCatGrupo">Entra em</label>
        <select class="txt" id="nCatGrupo">
          <option value="necessidade">Necessidade</option>
          <option value="desejo">Desejo</option>
          <option value="outro">Não entra na conta</option>
        </select></div>
      <div><label class="l" for="nCatLimite">Limite mensal</label>
        <input class="txt" id="nCatLimite" type="text" inputmode="decimal" placeholder="Opcional"></div>
    </div>
    <label class="l" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="nCatFixa"> Gasto fixo (sem alerta, fica no fim da lista)</label>
    <div class="acoes"><button class="btn2" type="submit">Adicionar categoria</button></div>
  </form>

  <h2>Formas de pagamento</h2>
  <div class="lista" id="ajPag"></div>
  <form id="formPag" class="card" style="margin-top:12px">
    <label class="l" for="nPagNome" style="margin-top:0">Nova forma de pagamento</label>
    <input class="txt" id="nPagNome" required placeholder="Ex.: Itaú" autocomplete="off">
    <label class="l" for="nPagTipo">Tipo</label>
    <select class="txt" id="nPagTipo">
      <option value="cartao">Cartão de crédito</option>
      <option value="pix">Pix (não parcela)</option>
    </select>
    <div class="campos2" style="margin-top:12px">
      <div><label class="l" for="nPagFech" style="margin-top:0">Dia de fechamento</label><input class="txt" id="nPagFech" type="number" inputmode="numeric" min="1" max="31" placeholder="Só cartão"></div>
      <div><label class="l" for="nPagVenc" style="margin-top:0">Dia de vencimento</label><input class="txt" id="nPagVenc" type="number" inputmode="numeric" min="1" max="31" placeholder="Só cartão"></div>
    </div>
    <div class="acoes"><button class="btn2" type="submit">Adicionar forma de pagamento</button></div>
  </form>

  <h2>Pessoas que usam seu cartão</h2>
  <p class="rot" style="margin:0 0 8px">Quem pode aparecer em "Gasto de terceiro no cartão". Também entram sozinhas quando você lança um gasto novo.</p>
  <div class="lista" id="ajPes"></div>
  <form id="formPes" class="card" style="margin-top:12px">
    <label class="l" for="nPesNome" style="margin-top:0">Nova pessoa</label>
    <input class="txt" id="nPesNome" required placeholder="Ex.: Pai" autocomplete="off">
    <div class="acoes"><button class="btn2" type="submit">Adicionar pessoa</button></div>
  </form>

  <h2>Conta</h2>
  <form id="formSenha" class="card">
    <label class="l" for="nSenha" style="margin-top:0">Senha para entrar</label>
    <input class="txt" id="nSenha" type="password" minlength="6" autocomplete="new-password" placeholder="Mínimo 6 caracteres" required>
    <div class="acoes"><button class="btn2" type="submit">Salvar senha</button></div>
  </form>
  <div class="acoes" style="margin-top:12px"><button class="btn2" type="button" id="btnSair">Sair da conta</button></div>
</section>

</main>

<nav class="tabs" id="tabsBar" aria-label="Seções">
  <div class="tabs-in" role="tablist">
    <button type="button" role="tab" data-t="novo" aria-selected="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>Registrar</span></button>
    <button type="button" role="tab" data-t="mes" aria-selected="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg><span>Mês</span></button>
    <button type="button" role="tab" data-t="faturas" aria-selected="false"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/></svg><span>Faturas</span></button>
    <button type="button" role="tab" data-t="invest" aria-selected="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg><span>Investir</span></button>
    <button type="button" role="tab" data-t="lista" aria-selected="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" /><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/></svg><span>Lançamentos</span></button>
    <button type="button" role="tab" data-t="ajustes" aria-selected="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg><span>Ajustes</span></button>
  </div>
</nav>
<div id="modalDet" class="hide" style="position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:20;display:flex;align-items:flex-end;justify-content:center">
  <div id="modalConteudo" role="dialog" aria-modal="true" style="background:var(--surface);width:100%;max-width:640px;max-height:80vh;overflow:auto;border-radius:16px 16px 0 0;padding:8px 0 calc(16px + var(--safe-b))"></div>
</div>
<div id="toast" role="status" aria-live="polite"></div>

<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js"></script>
<script src="config.js"></script>
<script src="api.js?v=2"></script>
<script>
const $ = id => document.getElementById(id);
const LEITURA_IA = !(window.APP_CONFIG && window.APP_CONFIG.LEITURA_IA===false);
const pad = n => String(n).padStart(2,'0');
const BRL = v => (v<0?'-':'')+'R$ '+Math.abs(+v||0).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const hojeISO = () => { const d=new Date(); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); };
const ymHoje = () => hojeISO().slice(0,7);
const addYm = (ym,n) => { const [y,m]=ym.split('-').map(Number); const d=new Date(y,m-1+n,1); return d.getFullYear()+'-'+pad(d.getMonth()+1); };
const MESES = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const mesNome = ym => { const [y,m]=ym.split('-'); return MESES[+m-1]+' de '+y; };
const mesCurto = ym => { const [y,m]=ym.split('-'); return MESES[+m-1]+'/'+y.slice(2); };
const G = (fn,...a) => Promise.resolve().then(()=> (window.DEMO_API || window.API)[fn](...a));
const esc = s => String(s??'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const soma = (arr,f) => arr.reduce((s,x)=>s+f(x),0);
const val = x => +x.valor||0;
const dataCurta = iso => { const [y,m,d]=iso.split('-').map(Number); return new Date(y,m-1,d).toLocaleDateString('pt-BR',{weekday:'short',day:'numeric',month:'short'}).replace('.',''); };

let cfg = {categorias:[], pagamentos:[], cartoes:[], pix:[], pessoas:[], orcamento:{}, grupos:{}, ciclos:{}, fixas:[]};
let fatModo = 'mes', ultimaLista = [], editando = null, listaSeq = 0, empsAtuais = {}, editEmp = null, detMes = {}, detFat = {};
const addDias = (iso, n) => { const [y,m,d]=iso.split('-').map(Number); const t=new Date(y,m-1,d+n); return t.getFullYear()+'-'+pad(t.getMonth()+1)+'-'+pad(t.getDate()); };
const diasNoMes = ym => new Date(+ym.slice(0,4), +ym.slice(5,7), 0).getDate();
const dataDe = (ym,d) => ym+'-'+pad(Math.min(d, diasNoMes(ym)));
const ymUltimo = ym => dataDe(ym, 31);
const dmy = iso => { const [y,m,d]=iso.split('-'); return d+'/'+m; };
const normaliza = s => String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const r2 = x => Math.round(x*100)/100;
// Fatura que vence no mês ym (mesma regra do mesPag): o fechamento cai no mês anterior se o vencimento vem antes do fechamento
const cicloDe = (card, ym) => {
  const c = cfg.ciclos[card]; if(!c) return null;
  const cm = c.vencimento <= c.fechamento ? addYm(ym,-1) : ym;
  const fechAnt = dataDe(addYm(cm,-1), c.fechamento);
  return {ini: addDias(fechAnt,1), fim: dataDe(cm, c.fechamento), venc: dataDe(ym, c.vencimento)};
};
// Mês em que a compra sai do bolso: no cartão, o mês vencimento da fatura; no resto, o próprio mês
const mesPag = (l, emp) => {
  const card = emp ? l.cartao : l.banco;
  const c = card && cfg.ciclos[card];
  if(!c) return l.mes;
  const ym0 = l.data.slice(0,7), dia = +l.data.slice(8,10);
  const fat = dia <= c.fechamento ? ym0 : addYm(ym0,1);
  return c.vencimento <= c.fechamento ? addYm(fat,1) : fat;
};
let cache = {};
let ym = ymHoje();
let aba = 'novo';
let imgB64 = null, imgMime = null;
const form = {tipo:'saida', pag:'', cat:'', n:2, modo:'total', k:1};
const eform = {pag:'', n:2, modo:'total', k:1};

// ----- utilidades de tela -----
let toastT;
function toast(texto, erro){
  const t = $('toast'); t.textContent = texto; t.className = 'on' + (erro?' e':'');
  clearTimeout(toastT); toastT = setTimeout(()=>t.className='', erro?4200:2600);
}

async function dadosMes(m){
  if(!cache[m]){
    const per = await G('apiPeriodo', addYm(m,-2)+'-01', ymUltimo(m));
    cache[m] = {lancs: per.lancs.filter(l=>mesPag(l,false)===m), emps: per.emps.filter(e=>mesPag(e,true)===m)};
  }
  return cache[m];
}
function invalidar(){ cache = {}; }
function todosLancs(){ return Object.values(cache).flatMap(c=>c.lancs); }

// ----- navegação -----
document.querySelectorAll('.tabs [role=tab]').forEach(b=>b.onclick=()=>irPara(b.dataset.t));
function irPara(t){
  aba = t;
  document.querySelectorAll('.tabs [role=tab]').forEach(x=>x.setAttribute('aria-selected', x.dataset.t===t));
  ['novo','mes','faturas','invest','lista','ajustes'].forEach(s=>$('v-'+s).classList.toggle('hide', s!==t));
  window.scrollTo({top:0});
  renderAtual();
}
async function renderAtual(){
  $('mesTxt').textContent = mesCurto(ym);
  $('modalDet').classList.add('hide');
  if(aba==='mes'){ await renderMes(); await renderCompromisso(); await renderHistorico(); }
  if(aba==='invest') await renderInvest();
  if(aba==='faturas') await renderFaturas();
  if(aba==='lista') await renderLista();
  if(aba==='ajustes') await renderAjustes();
}
$('prevM').onclick = ()=>{ ym = addYm(ym,-1); renderAtual(); };
$('nextM').onclick = ()=>{ ym = addYm(ym,1); renderAtual(); };

// ----- pills e segmentos -----
function montarPills(el, itens, atual, onPick){
  el.innerHTML = itens.map(i=>`<button type="button" aria-pressed="${i===atual}" data-v="${esc(i)}">${esc(i)}</button>`).join('');
  el.querySelectorAll('button').forEach(b=>b.onclick=()=>onPick(b.dataset.v));
}
function marcarSeg(el, v){ el.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.v===v)); }
function renderPillsForm(){
  montarPills($('pills'), cfg.pagamentos, form.pag, v=>{ form.pag=v; renderPillsForm(); aplicarRegras(); });
  montarPills($('pillsCat'), cfg.categorias, form.cat, v=>{ form.cat=v; renderPillsForm(); });
}
function preencherFiltros(){
  const cat = $('buscaCat').value, ban = $('buscaBanco').value;
  $('buscaCat').innerHTML = '<option value="">Todas as categorias</option>' + cfg.categorias.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('');
  $('buscaBanco').innerHTML = '<option value="">Todas as formas</option>' + cfg.pagamentos.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('');
  $('buscaCat').value = cat; $('buscaBanco').value = ban;
  const hist = $('histCat').value;
  $('histCat').innerHTML = '<option value="">Sobra do mês</option>' + cfg.categorias.map(c=>`<option value="${esc(c)}">Gasto em ${esc(c)}</option>`).join('');
  $('histCat').value = hist;
}
function renderPillsCartao(){
  preencherFiltros();
  montarPills($('pillsEp'), cfg.cartoes, eform.pag, v=>{ eform.pag=v; renderPillsCartao(); });
  $('sugPessoa').innerHTML = cfg.pessoas.map(p=>`<option value="${esc(p)}">`).join('');
}

// ----- registrar: regras -----
function setTipo(t){
  form.tipo = t;
  marcarSeg($('segTipo'), t);
  $('bloSai').classList.toggle('hide', t==='entrada');
  $('lblValor').textContent = t==='entrada' ? 'Quanto entrou' : 'Quanto';
  aplicarRegras();
}
document.querySelectorAll('#segTipo button').forEach(b=>b.onclick=()=>setTipo(b.dataset.v));

// Valor digitado: aceita vírgula ou ponto (iPhone manda vírgula). Retorna string com ponto.
function valorDe(v){
  let s = String(v==null?'':v).trim().replace(/\s/g,'');
  if(s.includes(',')) s = s.replace(/\./g,'').replace(',', '.');
  return s;
}
// Número para mostrar no campo, com vírgula
function valorTxt(n){ if(n==null || n==='') return ''; const x=+n; return Number.isInteger(x) ? String(x) : x.toFixed(2).replace('.', ','); }
function aplicarRegras(){
  const ent = form.tipo==='entrada';
  const pix = cfg.pix.includes(form.pag);
  const parc = $('fParc').checked, rep = $('fRepete').checked;
  $('linhaParc').classList.toggle('hide', pix || rep || ent);

  if(pix || rep || ent){ $('fParc').checked = false; }
  $('bloParc').classList.toggle('hide', !$('fParc').checked || ent);
  $('fRepete').disabled = $('fParc').checked;
  $('nVal').textContent = form.n;
  $('kVal').textContent = form.k;
  marcarSeg($('segModo'), form.modo);
  $('lblValor').textContent = ent ? 'Quanto entrou' : (($('fParc').checked) ? (form.modo==='parcela'?'Valor de cada parcela':'Valor total da compra') : 'Quanto');
  $('prevParc').textContent = textoParcelas($('fParc').checked && !ent, form.n, valorDe($('fValor').value), form.modo, form.k, $('fData').value);
}
['fParc','fRepete'].forEach(id=>$(id).addEventListener('change', aplicarRegras));
$('fValor').addEventListener('input', aplicarRegras);
$('fData').addEventListener('change', aplicarRegras);
$('nMenos').onclick = ()=>{ form.n = Math.max(2, form.n-1); form.k = Math.min(form.k, form.n); aplicarRegras(); };
$('kMenos').onclick = ()=>{ form.k = Math.max(1, form.k-1); aplicarRegras(); };
$('kMais').onclick  = ()=>{ form.k = Math.min(form.n, form.k+1); aplicarRegras(); };
$('nMais').onclick  = ()=>{ form.n = Math.min(48, form.n+1); aplicarRegras(); };
document.querySelectorAll('#segModo button').forEach(b=>b.onclick=()=>{ form.modo=b.dataset.v; aplicarRegras(); });

function textoParcelas(ativo, n, vIn, modo, k, data){
  const v = +vIn||0;
  if(!ativo || n<2 || v<=0) return '';
  const kk = Math.min(n, Math.max(1, k||1));
  const base = modo==='parcela' ? `${n} parcelas de ${BRL(v)}. Total ${BRL(Math.round(v*n*100)/100)}.` : `${n} parcelas de ${BRL(Math.floor(v/n*100)/100)}. A última ajusta os centavos.`;
  const primeira = data ? ` 1ª parcela em ${mesCurto(addYm(data.slice(0,7),1))}.` : '';
  return kk>1 ? `${base}${primeira} Já pagas: ${kk-1}. Vai lançar ${n-kk+1}, a partir da parcela ${kk}.` : `${base}${primeira}`;
}

function limparForm(){
  $('form').reset(); $('fId').value=''; $('fData').value=hojeISO();
  form.pag=''; form.cat=''; form.n=2; form.modo='total'; form.k=1;
  renderPillsForm();
  setTipo('saida');
  $('msgForm').innerHTML='';
  ['fValor','fDesc','fPag'].forEach(id=>$(id)&&$(id).classList&&$(id).classList.remove('falta'));
  document.querySelectorAll('#form .falta').forEach(e=>e.classList.remove('falta'));
  $('btnSalvar').textContent='Salvar lançamento';
  editando = null; mostrarExcluir();
  aplicarRegras();
}
$('btnLimpar').onclick = limparForm;

function sugerirPeloNome(){
  const d = $('fDesc').value.trim().toLowerCase();
  if(!d || $('fId').value) return;
  const ant = todosLancs().filter(l=>(l.descricao||'').trim().toLowerCase()===d).sort((a,b)=>a.data<b.data?1:-1)[0];
  if(!ant) return;
  if(!form.cat && ant.categoria){ form.cat = ant.categoria; renderPillsForm(); }
  if(!form.pag && ant.banco){ form.pag = ant.banco; renderPillsForm(); aplicarRegras(); }
}
$('fDesc').addEventListener('change', sugerirPeloNome);

// ----- print -----
if(!LEITURA_IA){ $('drop').classList.add('hide'); }
async function receberImagem(f){
  if(!LEITURA_IA) return;
  if(!f || !f.type.startsWith('image/')) return toast('Escolha um arquivo de imagem.', true);
  const {b64, mime, url} = await reduzir(f);
  imgB64=b64; imgMime=mime;
  $('prev').src=url; $('prev').classList.remove('hide');
  $('btnLer').classList.remove('hide'); $('msgLer').innerHTML='';
}
$('arq').addEventListener('change', e=>receberImagem(e.target.files[0]));
const drop = $('drop');
['dragenter','dragover'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('over')}));
['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('over')}));
drop.addEventListener('drop',e=>receberImagem(e.dataTransfer.files[0]));
document.addEventListener('paste', e=>{
  const it = [...(e.clipboardData?.items||[])].find(i=>i.type.startsWith('image/'));
  if(it) receberImagem(it.getAsFile());
});
function reduzir(f){
  return new Promise((ok,err)=>{
    const img = new Image();
    img.onload = ()=>{
      const k = Math.min(1, 1600/Math.max(img.width,img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width*k); c.height = Math.round(img.height*k);
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      const url = c.toDataURL('image/jpeg',0.85);
      ok({b64:url.split(',')[1], mime:'image/jpeg', url});
    };
    img.onerror = err;
    img.src = URL.createObjectURL(f);
  });
}
$('btnLer').onclick = async ()=>{
  $('btnLer').disabled = true; $('msgLer').innerHTML='<p class="aviso">Lendo o comprovante…</p>';
  try{
    const r = await G('apiLerPrint', imgB64, imgMime);
    setTipo(r.tipo==='entrada' ? 'entrada' : 'saida');
    const falta = [];
    if(r.data) $('fData').value = r.data; else { $('fData').value = hojeISO(); falta.push('fData'); }
    if(r.descricao) $('fDesc').value = r.descricao; else falta.push('fDesc');
    if(r.valor!=null) $('fValor').value = valorTxt(r.valor); else falta.push('fValor');
    if(form.tipo!=='entrada'){
      if(r.banco && cfg.pagamentos.includes(r.banco)) form.pag = r.banco; else falta.push('pag');
      if(r.categoria && cfg.categorias.includes(r.categoria)) form.cat = r.categoria; else falta.push('cat');
    }
    $('fObs').value = 'Lido de print';
    $('fParc').checked=false; $('fRepete').checked=false;
    renderPillsForm(); aplicarRegras(); sugerirPeloNome();
    document.querySelectorAll('#form .falta').forEach(e=>e.classList.remove('falta'));
    if(falta.includes('fDesc')) $('fDesc').classList.add('falta');
    if(falta.includes('fValor')) $('fValor').classList.add('falta');
    if(falta.includes('fData')) $('fData').classList.add('falta');
    $('msgLer').innerHTML = falta.length
      ? '<p class="aviso">Preenchi o que deu. Os campos sublinhados em âmbar precisam de você.</p>'
      : '<p class="aviso">Confira os dados e salve.</p>';
    $('fValor').scrollIntoView({behavior:'smooth',block:'center'});
  }catch(err){ $('msgLer').innerHTML=''; toast('Não consegui ler o comprovante: '+err.message, true); }
  $('btnLer').disabled = false;
};

// ----- salvar lançamento -----
function duplicata(l){
  return todosLancs().find(x=>x.id!==l.id && x.data===l.data && +x.valor===+l.valor &&
    (x.descricao||'').trim().toLowerCase()===(l.descricao||'').trim().toLowerCase());
}
async function salvar(continuar){
  const ent = form.tipo==='entrada';
  const id = $('fId').value || null;
  let l = {id, tipo: ent?'entrada':'saida', data:$('fData').value, descricao:$('fDesc').value.trim(),
    valor:valorDe($('fValor').value), banco: ent?'':form.pag, categoria: ent?'':form.cat, obs:$('fObs').value};
  if(id){
    const orig = todosLancs().find(x=>x.id===id);
    if(orig) l = Object.assign({}, orig, l);
  } else {
    if($('fRepete').checked) l.repete = true;
    if(!ent && $('fParc').checked){ l.parcelas = form.n; l.modoValor = form.modo; l.parcelaAtual = form.k; }
  }
  if(!l.descricao){ $('fDesc').focus(); return toast('Escreva o nome do lançamento.', true); }
  if(!(+l.valor>0)){ $('fValor').focus(); return toast('Informe o valor.', true); }
  if(!l.data){ return toast('Escolha a data.', true); }
  if(!ent && !l.banco){ return toast('Escolha a forma de pagamento.', true); }
  if(!ent && !l.categoria){ return toast('Escolha a categoria.', true); }
  if(!id && !l.repete && !l.parcelas){
    const dup = duplicata(l);
    if(dup && !confirm(`Já existe "${dup.descricao}" de ${BRL(dup.valor)} nesta data. Salvar mesmo assim?`)) return;
  }
  const btns = [$('btnSalvar'),$('btnSalvarNovo')]; btns.forEach(b=>b.disabled=true);
  try{
    const r = await G('apiSalvar', l);
    invalidar();
    const data = l.data;
    const txt = r && r.recorrente ? (l.tipo==='entrada' ? 'Entrada repetida salva. Ela entra todo mês.' : 'Gasto fixo salvo. Ele entra todo mês.')
      : r && r.parcelas ? `Parcelado em ${r.parcelas} vezes, salvo.`
      : 'Lançamento salvo.';
    if(continuar){
      const pag = form.pag, cat = form.cat, tipo = form.tipo;
      limparForm(); $('fData').value = data; form.tipo = tipo; setTipo(tipo); form.pag = pag; form.cat = cat; renderPillsForm(); aplicarRegras();
      $('prev').classList.add('hide'); imgB64=null; $('btnLer').classList.add('hide'); $('arq').value=''; $('msgLer').innerHTML='';
      toast(txt+' Pode lançar o próximo.');
    } else {
      limparForm(); toast(txt);
      ym = mesPag({data, banco:l.banco, mes:data.slice(0,7)}, false);
      renderAtual();
    }
  }catch(err){ toast('Não salvou: '+err.message, true); }
  btns.forEach(b=>b.disabled=false);
}
$('form').addEventListener('submit', e=>{ e.preventDefault(); salvar(false); });
$('btnSalvarNovo').onclick = ()=>salvar(true);

// ----- painel do mês -----
function resumo(lancs){
  const sai = lancs.filter(l=>l.tipo==='saida');
  const ent = soma(lancs.filter(l=>l.tipo==='entrada'), val);
  const total = soma(sai, val);
  const fixos = soma(sai.filter(l=>l.recorrente_id), val);
  const parcelas = soma(sai.filter(l=>!l.recorrente_id && l.parcela), val);
  const variaveis = total - fixos - parcelas;
  return {sai, ent, total, fixos, parcelas, variaveis, sobra: ent-total};
}
const COR = {fixos:'#F5F5F4', parcelas:'#818CF8', variaveis:'#FBBF77', sobra:'#C4B5FD'};

async function renderMes(){
  const d = await dadosMes(ym), a = await dadosMes(addYm(ym,-1));
  const recs = await G('apiListarRecorrentes');
  const r = resumo(d.lancs), p = resumo(a.lancs);
  const base = Math.max(r.ent, r.total, 1);
  const pct = x => (x/base*100).toFixed(2)+'%';
  $('sobra').textContent = BRL(r.sobra);
  $('sobra').className = 'big num ' + (r.sobra>=0?'pos':'neg');
  const taxa = r.ent ? Math.round(r.sobra/r.ent*100) : 0;
  $('sub').textContent = r.ent ? `Entrou ${BRL(r.ent)} e saiu ${BRL(r.total)}. Sobrou ${taxa}%.` : `Saiu ${BRL(r.total)}. Sem entradas lançadas.`;

  const sobraW = Math.max(0, r.ent - r.total);
  $('split').innerHTML =
    `<i style="width:${pct(r.fixos)};background:${COR.fixos}"></i>` +
    `<i style="width:${pct(r.parcelas)};background:${COR.parcelas}"></i>` +
    `<i style="width:${pct(r.variaveis)};background:${COR.variaveis}"></i>` +
    `<i style="width:${pct(sobraW)};background:${COR.sobra}"></i>`;
  $('legenda').innerHTML = [
    ['Fixos', COR.fixos, r.fixos], ['Parcelas', COR.parcelas, r.parcelas],
    ['Variáveis', COR.variaveis, r.variaveis], ['Sobra', COR.sobra, Math.max(0,r.sobra)]
  ].map(([n,c,v])=>`<li><span class="dot" style="background:${c}"></span>${n}<b>${BRL(v)}</b></li>`).join('');

  if(p.total>0){
    const dp = (r.total-p.total)/p.total*100;
    const txt = Math.abs(dp)<1 ? `Saiu quase igual ao mês anterior.`
      : dp>0 ? `Saiu ${Math.round(dp)}% a mais que em ${mesCurto(addYm(ym,-1))}.`
      : `Saiu ${Math.round(-dp)}% a menos que em ${mesCurto(addYm(ym,-1))}.`;
    $('comp').innerHTML = `<span class="${Math.abs(dp)<1?'muted':(dp>0?'bad':'pos')}">${txt}</span>`;
  } else $('comp').textContent = '';

  detMes = {}; r.sai.forEach(l=>{const c=l.categoria||'Sem categoria'; (detMes[c]=detMes[c]||[]).push(l);});
  const cats={}; r.sai.forEach(l=>{const c=l.categoria||'Sem categoria';cats[c]=(cats[c]||0)+val(l)});
  const alertas=[];
  Object.keys(cfg.orcamento).filter(c=>!(cfg.fixas||[]).includes(c)).forEach(c=>{ const g=cats[c]||0, o=cfg.orcamento[c];
    if(g>o) alertas.push({cls:'r', txt:`${c} estourou em ${BRL(g-o)}.`});
    else if(g>=o*0.8) alertas.push({cls:'', txt:`${c} chegou a ${Math.round(g/o*100)}% do limite.`}); });
  if(ym===ymHoje()){
    const diaHoje = +hojeISO().slice(8,10);
    recs.filter(r=>r.tipo!=='entrada' && r.inicio.slice(0,7)<=ym && (!r.fim || r.fim.slice(0,7)>=ym)).forEach(r=>{
      const dias = r.dia - diaHoje;
      if(dias>=0 && dias<=3) alertas.push({cls:'', txt: dias===0 ? `${r.nome} vence hoje.` : `${r.nome} vence em ${dias} dia${dias>1?'s':''} (dia ${r.dia}).`});
    });
  }
  if(cats['Sem categoria']) alertas.push({cls:'', txt:`${BRL(cats['Sem categoria'])} sem categoria. Categorize para a análise sair certa.`});
  const catsAnt={}; p.sai.forEach(l=>{const c=l.categoria||'Sem categoria';catsAnt[c]=(catsAnt[c]||0)+val(l)});
  Object.keys(cats).forEach(c=>{ const antes=catsAnt[c]||0, agora=cats[c];
    if(antes>0 && agora-antes>=100 && (agora-antes)/antes>=0.3)
      alertas.push({cls:'', txt:`${c} subiu ${Math.round((agora-antes)/antes*100)}% em relação a ${mesCurto(addYm(ym,-1))}.`}); });
  const faltaParc = soma(r.sai.filter(l=>l.parcela), l=>{const [a,b]=l.parcela.split('/').map(Number); return val(l)*Math.max(0,b-a);});
  if(r.ent>0 && r.total/r.ent>0.7) alertas.push({cls:'', txt:`Mais de ${Math.round(r.total/r.ent*100)}% da renda já saiu.`});
  $('alertas').innerHTML = alertas.length
    ? alertas.map(x=>`<div class="alerta ${x.cls}">${esc(x.txt)}</div>`).join('')
    : '<p class="muted" style="margin:0 0 4px">Nada fora do esperado neste mês.</p>';

  // indicadores de saúde financeira (referências comuns, não regras fixas)
  const nec = soma(Object.keys(cfg.grupos).filter(c=>cfg.grupos[c]==='necessidade'), c=>cats[c]||0);
  const des = soma(Object.keys(cfg.grupos).filter(c=>cfg.grupos[c]==='desejo'), c=>cats[c]||0);
  const parcMes = soma(r.sai.filter(l=>l.parcela && !l.recorrente_id), val);
  const pc = x => r.ent ? x/r.ent*100 : null;
  const faixa = (v, okMax, atencaoMax) => v===null ? 'atencao' : (v<=okMax ? 'ok' : (v<=atencaoMax ? 'atencao' : 'risco'));
  const ind = [];
  if(r.ent){
    const taxa = r.sobra/r.ent*100;
    ind.push({n:'Sobra do mês', v:Math.round(taxa)+'% da renda', st: taxa>=20?'ok':(taxa>=10?'atencao':'risco'),
      d:'Guardar pelo menos 20% da renda é uma referência muito usada.'});
    ind.push({n:'Saídas sobre a renda', v:Math.round(pc(r.total))+'%', st: faixa(pc(r.total),80,100),
      d:'Acima de 100% você gastou mais do que entrou.'});
    ind.push({n:'Parcelas e dívidas', v:Math.round(pc(parcMes))+'% da renda', st: faixa(pc(parcMes),30,40),
      d:'Um teto de 30% deixa espaço para imprevistos.'});
    ind.push({n:'Necessidades', v:Math.round(pc(nec))+'% da renda', st: faixa(pc(nec),50,60),
      d:'Regra 50/30/20: moradia, mercado, contas e saúde até 50%.'});
    ind.push({n:'Desejos', v:Math.round(pc(des))+'% da renda', st: faixa(pc(des),30,40),
      d:'Lazer, delivery, roupas e assinaturas até 30%.'});
  } else {
    ind.push({n:'Renda do mês', v:'não lançada', st:'atencao', d:'Lance as entradas para calcular os percentuais.'});
  }
  if(faltaParc>0) ind.push({n:'Parcelas que ainda faltam', v:BRL(faltaParc), st:'atencao',
    d:'Soma das parcelas futuras das compras deste mês. Ajuda a ver o compromisso futuro.'});
  $('saude').innerHTML = ind.map(x=>`<div class="item"><span class="st ${x.st}" aria-label="${x.st}"></span><div style="min-width:0;flex:1"><div class="t">${esc(x.n)}</div><div class="s" style="white-space:normal">${esc(x.d)}</div></div><div class="v">${esc(x.v)}</div></div>`).join('');
  $('refSaude').textContent = 'Referências comuns em finanças pessoais, não regras fixas. Você pode ajustar o seu alvo.';

  const fixasCfg = cfg.fixas || [];
  const pctOrc = x => x.g/x.o;
  const comLim = Object.keys(cfg.orcamento).map(c=>({c, g:cats[c]||0, o:cfg.orcamento[c]}));
  const semLim = cfg.categorias.filter(c=>cfg.orcamento[c]==null && (cats[c]||0)>0)
    .map(c=>({c, g:cats[c]||0, o:null})).sort((x,y)=>x.c.localeCompare(y.c,'pt-BR'));
  const naoFixa = comLim.filter(x=>!fixasCfg.includes(x.c)).sort((x,y)=>pctOrc(y)-pctOrc(x));
  const fixaLim = comLim.filter(x=>fixasCfg.includes(x.c)).sort((x,y)=>pctOrc(y)-pctOrc(x));
  const naoFixaSem = semLim.filter(x=>!fixasCfg.includes(x.c));
  const fixaSem = semLim.filter(x=>fixasCfg.includes(x.c));
  // categorias fixas (ex.: Aluguel, Assinaturas) ficam fora do orçamento: já aparecem no card Fixos
  const orcItens = [...naoFixa, ...naoFixaSem];
  $('orc').innerHTML = !orcItens.length ? '<div class="item"><span class="muted">Nenhum limite definido. Defina em Ajustes.</span></div>' : orcItens.map(({c,g,o})=>{
    if(o==null) return `<div class="item toque" data-orc="${esc(c)}" style="display:block"><div style="display:flex;justify-content:space-between;gap:12px"><span class="t">${esc(c)}</span><span class="v">${BRL(g)} <span class="muted">sem limite</span></span></div></div>`;
    const max = Math.max(g,o), w = max? (g/max*100):0, tick = max? (o/max*100):0;
    const cls = g>o?'estour':(g>=o*0.8?'perto':'');
    return `<div class="item toque" data-orc="${esc(c)}" style="display:block"><div style="display:flex;justify-content:space-between;gap:12px"><span class="t">${esc(c)}</span><span class="v ${g>o?'neg':''}">${BRL(g)} <span class="muted">de ${BRL(o)}</span></span></div>
      <div class="barra" role="img" aria-label="${esc(c)}: ${Math.round(g/o*100)}% do orçado"><i class="${cls}" style="width:${w.toFixed(1)}%"></i><b style="left:${tick.toFixed(1)}%"></b></div></div>`;
  }).join('');

  const pags={}; r.sai.forEach(l=>{const b=l.banco||'Sem forma';pags[b]=(pags[b]||0)+val(l)});
  const np = Object.keys(pags).sort((x,y)=>pags[y]-pags[x]);
  const maxP = Math.max(1, ...Object.values(pags));
  $('pag').innerHTML = np.length ? np.map(n=>`<div class="item" style="display:block"><div style="display:flex;justify-content:space-between"><span class="t">${esc(n)}</span><span class="v">${BRL(pags[n])}</span></div><div class="barra"><i style="width:${(pags[n]/maxP*100).toFixed(1)}%"></i></div></div>`).join('')
    : '<div class="item"><span class="muted">Nenhum gasto neste mês.</span></div>';

  const top=[...r.sai].sort((x,y)=>val(y)-val(x)).slice(0,5);
  $('top').innerHTML = top.length ? top.map(l=>`<div class="item"><div style="min-width:0"><div class="t">${esc(l.descricao)}${l.parcela?` <span class="muted">(${esc(l.parcela)})</span>`:''}</div><div class="s">${esc(l.banco||'')} · ${esc(l.categoria||'')}</div></div><div class="v">${BRL(val(l))}</div></div>`).join('')
    : '<div class="item"><span class="muted">Nenhum gasto neste mês.</span></div>';
}

// ----- detalhes: o que compõe um valor (orçamento e fatura) -----
function mostrarDetalhe(titulo, itens){
  const total = soma(itens, i=>i.valor);
  $('modalConteudo').innerHTML = `<div class="item"><span class="t">${esc(titulo)}</span><button class="acao" type="button" data-fechar>Fechar</button></div>` +
    (itens.length ? itens.slice().sort((a,b)=>a.data<b.data?1:-1).map(i=>`<div class="item"><div style="min-width:0"><div class="t">${esc(i.descricao||'Sem nome')}${i.parcela?` <span class="muted">(${esc(i.parcela)})</span>`:''}</div><div class="s">${dataCurta(i.data)}${i.sub?' · '+esc(i.sub):''}</div></div><div class="v">${BRL(i.valor)}</div></div>`).join('')
      : '<div class="item"><span class="muted">Nenhuma compra aqui.</span></div>') +
    `<div class="item"><span class="t">Total</span><span class="v">${BRL(total)}</span></div>`;
  $('modalDet').classList.remove('hide');
}
document.addEventListener('click', e=>{
  if(e.target.id==='modalDet' || e.target.closest('[data-fechar]')){ $('modalDet').classList.add('hide'); return; }
  const o = e.target.closest('[data-orc]');
  if(o){
    const c = o.dataset.orc;
    mostrarDetalhe(`${c} · ${mesCurto(ym)}`, (detMes[c]||[]).map(l=>({data:l.data, descricao:l.descricao, valor:val(l), parcela:l.parcela, sub:l.banco||''})));
    return;
  }
  const t = e.target.closest('[data-fat]');
  if(t) mostrarDetalhe(`Fatura ${t.dataset.fat} · ${mesCurto(ym)}`, detFat[t.dataset.fat]||[]);
});

// ----- a pagar: faturas de cartão, Pix e fixos (marcar como pago) -----
async function renderPagar(d){
  const marcas = new Set(await G('apiListarMarcas'));
  const itens = [];
  cfg.cartoes.forEach(c=>{
    const total = soma(d.lancs.filter(l=>l.tipo==='saida' && l.banco===c), val) + soma(d.emps.filter(e=>e.cartao===c), val);
    if(total>0){ const ci = cicloDe(c, ym);
      itens.push({chave:'f:'+c+'|'+ym, nome:'Fatura '+c, sub: ci ? 'vence '+dmy(ci.venc) : 'fatura do cartão', valor: total}); }
  });
  // só gastos fixos (recorrentes ou categoria marcada como fixa) que não estão no cartão; compras do dia a dia ficam de fora
  d.lancs.filter(l=>l.tipo==='saida' && !cfg.cartoes.includes(l.banco) && (l.recorrente_id || (cfg.fixas||[]).includes(l.categoria)))
    .forEach(l=>itens.push({chave:'l:'+l.id, nome:l.descricao||'Sem descrição', sub:'Fixo · '+dataCurta(l.data)+(l.banco?' · '+l.banco:''), valor: val(l)}));
  const pend = itens.filter(i=>!marcas.has(i.chave));
  $('pagarTotal').textContent = !itens.length ? '' : pend.length ? `Falta pagar ${BRL(soma(pend, i=>i.valor))}` : 'Tudo pago neste mês.';
  $('pagar').innerHTML = itens.length ? itens.slice().sort((a,b)=>(marcas.has(a.chave)?1:0)-(marcas.has(b.chave)?1:0)).map(i=>{
    const pg = marcas.has(i.chave);
    return `<div class="item"><div style="min-width:0"><div class="t">${esc(i.nome)}</div><div class="s">${esc(i.sub)}</div></div>
      <div style="display:grid;justify-items:end;gap:4px"><span class="v ${pg?'pos':''}">${BRL(i.valor)}</span>
      <button class="acao" type="button" data-marca="${esc(i.chave)}" aria-pressed="${pg}">${pg?'Desmarcar':'Marcar como pago'}</button></div></div>`;
  }).join('') : '<div class="item"><span class="muted">Nada a pagar neste mês.</span></div>';
}
document.addEventListener('click', async e=>{
  const b = e.target.closest('[data-marca]'); if(!b) return;
  const marcado = b.getAttribute('aria-pressed')!=='true';
  try{ await G('apiMarcar', b.dataset.marca, marcado); renderFaturas(); }
  catch(err){ toast('Não salvou: '+err.message, true); }
});

// ----- compromisso futuro e histórico -----
async function renderCompromisso(){
  const meses = Array.from({length:12}, (_,i)=>addYm(ymHoje(), i));
  const per = await G('apiPeriodo', addYm(ymHoje(),-2)+'-01', ymUltimo(meses[11]));
  const linhas = meses.map(m=>{
    const ls = per.lancs.filter(l=>mesPag(l,false)===m && l.tipo==='saida');
    const fixos = soma(ls.filter(l=>l.recorrente_id), val);
    const parc = soma(ls.filter(l=>!l.recorrente_id && l.parcela), val);
    const terc = soma(per.emps.filter(e=>mesPag(e,true)===m), val);
    return {m, fixos, parc, terc, total: fixos+parc+terc};
  });
  const max = Math.max(1, ...linhas.map(x=>x.total));
  const w = v => (v/max*100).toFixed(2)+'%';
  $('compro').innerHTML = linhas.map(x=>`<div class="item" style="display:block"><div style="display:flex;justify-content:space-between"><span class="t">${mesCurto(x.m)}</span><span class="v">${BRL(x.total)}</span></div>
    <div class="split" style="margin-top:8px;height:10px"><i style="width:${w(x.fixos)};background:${COR.fixos}"></i><i style="width:${w(x.parc)};background:${COR.parcelas}"></i><i style="width:${w(x.terc)};background:var(--sand)"></i></div></div>`).join('');
  $('comproLeg').innerHTML = [['Fixos',COR.fixos],['Parcelas próprias',COR.parcelas],['Terceiros','var(--sand)']]
    .map(([n,c])=>`<li><span class="dot" style="background:${c}"></span>${n}</li>`).join('');
}
async function renderHistorico(){
  const meses = Array.from({length:6}, (_,i)=>addYm(ymHoje(), i-5));
  const ds = await Promise.all(meses.map(m=>dadosMes(m)));
  const cat = $('histCat').value;
  const serie = ds.map((d,i)=>{
    const r = resumo(d.lancs);
    const v = cat ? soma(r.sai.filter(l=>l.categoria===cat), val) : r.sobra;
    return {m: meses[i], v};
  });
  const max = Math.max(1, ...serie.map(x=>Math.abs(x.v)));
  $('hist').innerHTML = serie.map(x=>`<div class="item" style="display:block"><div style="display:flex;justify-content:space-between"><span class="t">${mesCurto(x.m)}</span><span class="v ${x.v<0?'neg':''}">${BRL(x.v)}</span></div>
    <div class="barra"><i class="${x.v<0?'estour':''}" style="width:${(Math.abs(x.v)/max*100).toFixed(1)}%"></i></div></div>`).join('');
}
$('histCat').addEventListener('change', ()=>renderHistorico());

// ----- faturas -----
function compor(meus, tercs){
  return meus.map(l=>({data:l.data, descricao:l.descricao, valor:val(l), parcela:l.parcela, sub:'minha'}))
    .concat(tercs.map(e=>({data:e.data, descricao:(e.pessoa||'')+(e.descricao?' · '+e.descricao:''), valor:val(e), parcela:e.parcela, sub:'terceiro'})));
}
async function renderFaturas(){
  detFat = {};
  document.querySelectorAll('#segFat button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.v===fatModo));
  const d = await dadosMes(ym);
  let linhas;
  if(fatModo==='mes'){
    linhas = cfg.cartoes.map(c=>{
      const meu = soma(d.lancs.filter(l=>l.tipo==='saida' && l.banco===c), val);
      const terc = soma(d.emps.filter(e=>e.cartao===c), val);
      detFat[c] = compor(d.lancs.filter(l=>l.tipo==='saida' && l.banco===c), d.emps.filter(e=>e.cartao===c));
      const info = cfg.ciclos[c] ? `fecha dia ${cfg.ciclos[c].fechamento} · vence dia ${cfg.ciclos[c].vencimento}` : '';
      return {c, meu, terc, total: meu+terc, info};
    });
  } else {
    const per = await G('apiPeriodo', addYm(ym,-2)+'-01', ymUltimo(ym));
    linhas = cfg.cartoes.map(c=>{
      const ci = cicloDe(c, ym);
      if(!ci) return {c, meu:0, terc:0, total:0, info:'sem dia de fechamento: cadastre em Ajustes', semCiclo:true};
      const meu = soma(per.lancs.filter(l=>l.tipo==='saida' && l.banco===c && l.data>=ci.ini && l.data<=ci.fim), val);
      const terc = soma(per.emps.filter(e=>e.cartao===c && e.data>=ci.ini && e.data<=ci.fim), val);
      detFat[c] = compor(per.lancs.filter(l=>l.tipo==='saida' && l.banco===c && l.data>=ci.ini && l.data<=ci.fim), per.emps.filter(e=>e.cartao===c && e.data>=ci.ini && e.data<=ci.fim));
      return {c, meu, terc, total: meu+terc, info: `ciclo de ${dmy(ci.ini)} a ${dmy(ci.fim)} · vence ${dmy(ci.venc)}`};
    });
  }
  linhas = linhas.filter(x=>x.total>0).sort((a,b)=>b.total-a.total);
  const tm = soma(linhas,x=>x.meu), tt = soma(linhas,x=>x.terc), tg = tm+tt;
  $('totalFat').textContent = BRL(tg);
  $('subFat').textContent = tg ? `Seu gasto ${BRL(tm)} e de terceiros ${BRL(tt)}.` : 'Nenhum gasto em cartão neste período.';
  $('faturas').innerHTML = linhas.length ? linhas.map(x=>{
    const pm = x.total? x.meu/x.total*100 : 100;
    return `<div class="item toque" data-fat="${esc(x.c)}" style="display:block"><div style="display:flex;justify-content:space-between;align-items:baseline"><span class="t">${esc(x.c)}</span><span class="v" style="font-size:17px">${BRL(x.total)}</span></div>
      ${x.info?`<div class="s" style="font-size:13px;color:var(--mut);margin-top:2px">${esc(x.info)}</div>`:''}
      <div class="split" style="margin-top:10px;height:10px"><i style="width:${pm.toFixed(2)}%;background:var(--ink)"></i><i style="width:${(100-pm).toFixed(2)}%;background:var(--sand)"></i></div>
      <div class="s" style="font-size:13px;color:var(--mut);margin-top:6px;display:flex;gap:14px"><span>Meu ${BRL(x.meu)}</span><span class="warn">Terceiro ${BRL(x.terc)}</span></div></div>`;
  }).join('') : '<div class="item"><span class="muted">Nenhum cartão com gasto neste período.</span></div>';

  try{ await renderPagar(d); }
  catch(err){ $('pagarTotal').textContent=''; $('pagar').innerHTML = '<div class="item"><span class="muted">Não consegui carregar: '+esc(err.message)+'. Confira se o schema.sql foi rodado no Supabase.</span></div>'; }
  $('listaEmp').innerHTML = d.emps.length ? d.emps.slice().sort((a,b)=>a.data<b.data?1:-1).map(e=>`<div class="item"><div style="min-width:0"><div class="t">${esc(e.pessoa)}${e.descricao?' · '+esc(e.descricao):''}${e.parcela?` <span class="muted">(${esc(e.parcela)})</span>`:''}</div><div class="s">${esc(e.cartao)} · ${dataCurta(e.data)}</div></div><div style="display:grid;justify-items:end;gap:4px"><span class="v">${BRL(e.valor)}</span><div style="display:flex;gap:6px"><button class="acao" type="button" data-eemp="${e.id}">Editar</button><button class="acao perigo" type="button" data-demp="${e.id}">Excluir</button></div></div></div>`).join('')
    : '<div class="item"><span class="muted">Nenhum gasto de terceiro neste mês.</span></div>';
  empsAtuais = Object.fromEntries(d.emps.map(x=>[x.id, x]));
  document.querySelectorAll('[data-demp]').forEach(b=>b.onclick=async()=>{
    if(!confirm('Excluir este gasto de terceiro?')) return;
    try{ await G('apiExcluirEmprestimo', b.dataset.demp); invalidar(); toast('Gasto excluído.'); renderFaturas(); }
    catch(err){ toast('Não excluiu: '+err.message, true); }
  });
  await renderTerceiros();
}
async function renderTerceiros(){
  const t = await G('apiTerceirosResumo');
  $('terc').innerHTML = t.saldos.length ? t.saldos.map(s=>`<div class="item" style="display:block"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><span class="t">${esc(s.pessoa)}</span>
      ${s.falta<=0 ? '<span class="v pos">Quitado</span>' : `<span class="v warn">falta ${BRL(s.falta)}</span>`}</div>
      <div class="s" style="font-size:13px;color:var(--mut);margin-top:4px">Emprestado ${BRL(s.emprestado)} · já voltou ${BRL(s.pago)}</div>
      ${s.falta>0 ? `<button class="acao" type="button" data-quitar="${esc(s.pessoa)}" data-valor="${s.falta}" style="margin-top:6px">Quitar tudo (${BRL(s.falta)})</button>` : ''}</div>`).join('')
    : '<div class="item"><span class="muted">Nenhum gasto de terceiro lançado ainda.</span></div>';
  $('pagTerc').innerHTML = t.pagamentos.length ? t.pagamentos.map(p=>`<div class="item"><div style="min-width:0"><div class="t">${esc(p.pessoa)}${p.obs?' · '+esc(p.obs):''}</div><div class="s">${dataCurta(p.data)}</div></div><div style="display:grid;justify-items:end;gap:4px"><span class="v pos">${BRL(p.valor)}</span><button class="acao perigo" type="button" data-dpt="${p.id}">Excluir</button></div></div>`).join('')
    : '<div class="item"><span class="muted">Nenhum pagamento registrado.</span></div>';
  if(!$('tData').value) $('tData').value = hojeISO();
  $('sugPessoa').innerHTML = (t.saldos.map(s=>s.pessoa)).concat(cfg.pessoas).filter((v,i,a)=>a.indexOf(v)===i).map(p=>`<option value="${esc(p)}">`).join('');
}
document.addEventListener('click', async e=>{
  const q = e.target.closest('[data-quitar]');
  if(q){
    const valor = +q.dataset.valor;
    if(!confirm(`Registrar ${BRL(valor)} de ${q.dataset.quitar} como pago hoje?`)) return;
    try{ await G('apiRegistrarPagamentoTerceiro', {pessoa:q.dataset.quitar, valor, data: hojeISO(), obs:'Quitado'}); toast('Quitado.'); renderFaturas(); }
    catch(err){ toast('Não registrou: '+err.message, true); }
    return;
  }
  const x = e.target.closest('[data-dpt]');
  if(x){
    if(!confirm('Excluir este pagamento?')) return;
    try{ await G('apiExcluirPagamentoTerceiro', x.dataset.dpt); toast('Pagamento excluído.'); renderFaturas(); }
    catch(err){ toast('Não excluiu: '+err.message, true); }
  }
});
$('formPagTerc').addEventListener('submit', async e=>{
  e.preventDefault();
  try{
    await G('apiRegistrarPagamentoTerceiro', {pessoa:$('tPessoa').value, valor:$('tValor').value, data:$('tData').value, obs:$('tObs').value});
    e.target.reset(); $('tData').value = hojeISO();
    toast('Pagamento registrado.'); renderFaturas();
  }catch(err){ toast('Não registrou: '+err.message, true); }
});
document.querySelectorAll('#segFat button').forEach(b=>b.onclick=()=>{ fatModo=b.dataset.v; renderFaturas(); });
function previewEParc(){
  const ativo = $('eParc').checked;
  $('bloEParc').classList.toggle('hide', !ativo);
  $('eNVal').textContent = eform.n;
  $('ekVal').textContent = eform.k;
  marcarSeg($('segEModo'), eform.modo);
  $('lblEValor').textContent = ativo ? (eform.modo==='parcela'?'Valor de cada parcela':'Valor total da compra') : 'Quanto';
  $('prevEParc').textContent = textoParcelas(ativo, eform.n, valorDe($('eValor').value), eform.modo, eform.k, $('eData').value);
}
$('eParc').addEventListener('change', previewEParc);
$('eValor').addEventListener('input', previewEParc);
$('eData').addEventListener('change', previewEParc);
$('eMenos').onclick = ()=>{ eform.n=Math.max(2,eform.n-1); eform.k=Math.min(eform.k,eform.n); previewEParc(); };
$('ekMenos').onclick = ()=>{ eform.k=Math.max(1,eform.k-1); previewEParc(); };
$('ekMais').onclick  = ()=>{ eform.k=Math.min(eform.n,eform.k+1); previewEParc(); };
$('eMais').onclick  = ()=>{ eform.n=Math.min(48,eform.n+1); previewEParc(); };
document.querySelectorAll('#segEModo button').forEach(b=>b.onclick=()=>{ eform.modo=b.dataset.v; previewEParc(); });

function comecarEdicaoEmp(x){
  if(!x) return;
  editEmp = x;
  $('eData').value = x.data; $('eValor').value = valorTxt(x.valor); $('ePessoa').value = x.pessoa; $('eDesc').value = x.descricao || '';
  eform.pag = x.cartao; renderPillsCartao();
  $('eParc').checked = false; $('eParc').disabled = true;
  $('btnEmp').textContent = 'Salvar alterações';
  $('btnEmpCancel').classList.remove('hide');
  previewEParc();
  toast(x.parcela ? 'Editando. A parcela não muda ao editar.' : 'Editando este gasto.');
  $('formEmp').scrollIntoView({behavior:'smooth', block:'start'});
}
function cancelarEdicaoEmp(){
  editEmp = null;
  $('formEmp').reset(); $('eData').value = hojeISO(); $('eParc').checked = false; $('eParc').disabled = false;
  eform.pag = ''; eform.n = 2; eform.modo = 'total'; eform.k = 1;
  $('btnEmp').textContent = 'Salvar gasto de terceiro';
  $('btnEmpCancel').classList.add('hide');
  renderPillsCartao(); previewEParc();
}
$('btnEmpCancel').onclick = cancelarEdicaoEmp;
document.addEventListener('click', e=>{
  const ed = e.target.closest('[data-eemp]'); if(!ed) return;
  comecarEdicaoEmp(empsAtuais[ed.dataset.eemp]);
});

$('formEmp').addEventListener('submit', async e=>{
  e.preventDefault();
  if(!eform.pag) return toast('Escolha o cartão.', true);
  const obj = {data:$('eData').value, valor:$('eValor').value, cartao:eform.pag, pessoa:$('ePessoa').value.trim(), descricao:$('eDesc').value.trim()};
  if(editEmp) obj.id = editEmp.id;
  if($('eParc').checked){ obj.parcelas = eform.n; obj.modoValor = eform.modo; obj.parcelaAtual = eform.k; }
  const btn = $('btnEmp'); btn.disabled=true;
  try{
    await G('apiSalvarEmprestimo', obj);
    invalidar();
    if(obj.id) cancelarEdicaoEmp();
    $('formEmp').reset(); $('eData').value = hojeISO(); $('eParc').checked=false;
    eform.pag=''; eform.n=2; eform.modo='total'; eform.k=1; renderPillsCartao(); previewEParc();
    toast('Gasto de '+obj.pessoa+' salvo no '+obj.cartao+'.');
    renderFaturas();
  }catch(err){ toast('Não salvou: '+err.message, true); }
  btn.disabled=false;
});

// ----- lançamentos -----
async function renderLista(){
  const seq = ++listaSeq;
  const f = {texto:$('buscaTxt').value.trim(), categoria:$('buscaCat').value, banco:$('buscaBanco').value, min:$('buscaMin').value, max:$('buscaMax').value};
  const buscando = !!(f.texto || f.categoria || f.banco || f.min!=='' || f.max!=='');
  let ls;
  if(buscando) ls = await G('apiBuscarLancamentos', f);
  else ls = (await dadosMes(ym)).lancs;
  if(seq!==listaSeq) return;
  ls = ls.slice().sort((a,b)=>a.data<b.data?1:-1);
  ultimaLista = ls;
  $('contaLista').textContent = buscando
    ? (ls.length ? `${ls.length} encontrados (até 300 mais recentes)` : 'Nada encontrado com esses filtros.')
    : (ls.length ? `${ls.length} lançamentos em ${mesNome(ym)}` : `Nada lançado em ${mesNome(ym)} ainda.`);
  const grupos = {};
  ls.forEach(l=>{ (grupos[l.data] = grupos[l.data]||[]).push(l); });
  $('dias').innerHTML = Object.keys(grupos).sort((a,b)=>a<b?1:-1).map(dt=>
    `<div class="dia">${dataCurta(dt)}</div><div class="lista">` +
    grupos[dt].map(l=>`<div class="item toque" role="button" tabindex="0" data-edit="${l.id}">
      <div style="min-width:0"><div class="t">${esc(l.descricao)}${l.parcela?` <span class="muted">(${esc(l.parcela)})</span>`:''}</div>
      <div class="s">${esc(l.banco||'')}${l.categoria?' · '+esc(l.categoria):''}${l.tipo==='entrada'?' · entrada':''}${l.recorrente_id?' · fixo':''}</div></div>
      <div class="v ${l.tipo==='entrada'?'pos':''}">${l.tipo==='entrada'?'+ ':''}${BRL(l.valor)}</div></div>`).join('') + `</div>`
  ).join('');
  document.querySelectorAll('[data-edit]').forEach(el=>{
    const abrir = ()=>{
      const l = ls.find(x=>x.id===el.dataset.edit);
      editando = l; $('fId').value=l.id; setTipo(l.tipo==='entrada'?'entrada':'saida');
      $('fData').value=l.data; $('fDesc').value=l.descricao; $('fValor').value=valorTxt(l.valor); $('fObs').value=l.obs||'';
      form.pag=l.banco||''; form.cat=l.categoria||'';
      $('fParc').checked=false; $('fRepete').checked=false;
      renderPillsForm(); aplicarRegras();
      $('btnSalvar').textContent='Salvar alterações';
      mostrarExcluir();
      $('lblValor').textContent = l.tipo==='entrada' ? 'Quanto entrou' : 'Quanto';
      irPara('novo');
    };
    el.onclick = abrir;
    el.onkeydown = e=>{ if(e.key==='Enter') abrir(); };
  });

  const recs = await G('apiListarRecorrentes');
  if(seq!==listaSeq) return;
  const ativos = recs.filter(r=>r.inicio.slice(0,7) <= ym && (!r.fim || r.fim.slice(0,7) >= ym));
  $('notaRec').textContent = '';
  ['h2Fixos','notaRec','recs'].forEach(id=>$(id).classList.toggle('hide', buscando));
  $('recs').innerHTML = ativos.length ? ativos.map(r=>`<div class="item"><div style="min-width:0"><div class="t">${esc(r.nome)}</div><div class="s">${r.tipo==='entrada'?'entrada':'saída'} · todo dia ${+r.dia}${r.banco?' · '+esc(r.banco):''}${r.tipo!=='entrada'&&r.categoria?' · '+esc(r.categoria):''}</div></div>
    <div style="display:grid;justify-items:end;gap:2px"><span class="v">${BRL(r.valor)}</span>
    <span><button class="acao" type="button" data-valrec="${r.id}" data-v="${r.valor}">Alterar valor</button> <button class="acao perigo" type="button" data-encrec="${r.id}">Encerrar</button></span></div></div>`).join('')
    : '<div class="item"><span class="muted">Nenhum gasto fixo neste mês.</span></div>';
  document.querySelectorAll('[data-valrec]').forEach(b=>b.onclick=async()=>{
    const novo = prompt('Novo valor (R$) a partir de '+mesNome(ym)+':', b.dataset.v);
    if(novo===null) return;
    try{ await G('apiAtualizarRecorrente', b.dataset.valrec, novo, ym); invalidar(); toast('Valor atualizado a partir deste mês.'); renderLista(); }
    catch(err){ toast('Não atualizou: '+err.message, true); }
  });
  document.querySelectorAll('[data-encrec]').forEach(b=>b.onclick=async()=>{
    if(!confirm('Encerrar este gasto fixo? Ele some dos meses seguintes a '+mesNome(ym)+'.')) return;
    try{ await G('apiEncerrarRecorrente', b.dataset.encrec, ym); invalidar(); toast('Gasto fixo encerrado.'); renderLista(); }
    catch(err){ toast('Não encerrou: '+err.message, true); }
  });
}

// ----- nova categoria direto no Registrar -----
$('btnNovaCat').onclick = ()=>{ $('boxNovaCat').classList.toggle('hide'); if(!$('boxNovaCat').classList.contains('hide')) $('ncNome').focus(); };
$('ncCriar').onclick = async ()=>{
  const nome = $('ncNome').value.trim();
  if(!nome) return toast('Escreva o nome da categoria.', true);
  try{
    await G('apiSalvarItem', 'categorias', {nome, grupo: $('ncGrupo').value, limite: ''});
    $('ncNome').value = ''; $('boxNovaCat').classList.add('hide');
    cfg = await G('apiConfig');
    form.cat = nome; renderPillsForm();
    toast('Categoria criada e selecionada.');
  }catch(err){ toast('Não criou: '+err.message, true); }
};

// ----- ajustes -----
let ajustes = {categorias:[], pagamentos:[], pessoas:[]};
const GRUPO_NOME = {necessidade:'Necessidade', desejo:'Desejo', outro:'Não entra na conta'};
const TIPO_NOME = {cartao:'Cartão de crédito', pix:'Pix'};
async function recarregarCfg(){
  cfg = await G('apiConfig'); invalidar();
  renderPillsForm(); renderPillsCartao();
  if(aba==='ajustes') await renderAjustes(); else renderAtual();
}
async function renderAjustes(){
  ajustes = await G('apiListarConfig');
  const linha = (tab, id, corpo, ativa) => `<div class="item" style="display:block;${ativa?'':'opacity:.55'}" data-linha="${tab}" data-id="${id}">${corpo}</div>`;
  const nomeAcao = (nome, ativa) => `<div style="display:flex;justify-content:space-between;align-items:center;gap:12px">
      <span class="t">${esc(nome)}${ativa?'':' <span class="muted">(arquivada)</span>'}</span>
      <button class="acao ${ativa?'perigo':''}" type="button" data-arq="${ativa?'0':'1'}">${ativa?'Arquivar':'Reativar'}</button></div>`;
  $('ajCat').innerHTML = ajustes.categorias.length ? ajustes.categorias.map(c => linha('categorias', c.id,
    nomeAcao(c.nome, c.ativa) + `<div class="campos2" style="margin-top:10px">
      <select class="txt" data-grupo aria-label="Entra em">${Object.entries(GRUPO_NOME).map(([k,n])=>`<option value="${k}" ${c.grupo===k?'selected':''}>${n}</option>`).join('')}</select>
      <input class="txt" type="text" inputmode="decimal" placeholder="Sem limite" value="${c.limite==null?'':valorTxt(c.limite)}" data-limite aria-label="Limite mensal"></div>
      <label class="l" style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" data-fixa ${c.fixa?'checked':''}> Gasto fixo (sem alerta, fica no fim da lista)</label>
      <button class="acao" type="button" data-salvar style="margin-top:8px">Salvar</button>`, c.ativa)).join('')
    : '<div class="item"><span class="muted">Nenhuma categoria.</span></div>';
  $('ajPag').innerHTML = ajustes.pagamentos.length ? ajustes.pagamentos.map(p => linha('pagamentos', p.id,
    nomeAcao(p.nome, p.ativa) + `<div class="campos2" style="margin-top:10px">
      <select class="txt" data-tipo aria-label="Tipo">${Object.entries(TIPO_NOME).map(([k,n])=>`<option value="${k}" ${p.tipo===k?'selected':''}>${n}</option>`).join('')}</select>
      ${p.tipo==='cartao' ? `<div class="campos2"><input class="txt" type="number" inputmode="numeric" min="1" max="31" placeholder="Fecha dia" value="${p.dia_fechamento||''}" data-fech aria-label="Dia de fechamento"><input class="txt" type="number" inputmode="numeric" min="1" max="31" placeholder="Vence dia" value="${p.dia_vencimento||''}" data-venc aria-label="Dia de vencimento"></div>` : '<span></span>'}</div>
      <button class="acao" type="button" data-salvar style="margin-top:8px">Salvar</button>`, p.ativa)).join('')
    : '<div class="item"><span class="muted">Nenhuma forma de pagamento.</span></div>';
  $('ajPes').innerHTML = ajustes.pessoas.length ? ajustes.pessoas.map(p => linha('pessoas', p.id,
    nomeAcao(p.nome, p.ativa), p.ativa)).join('')
    : '<div class="item"><span class="muted">Nenhuma pessoa cadastrada.</span></div>';
}
document.addEventListener('click', async e=>{
  const b = e.target.closest('[data-salvar],[data-arq]'); if(!b) return;
  const el = b.closest('[data-linha]'); if(!el) return;
  const tab = el.dataset.linha, id = el.dataset.id;
  b.disabled = true;
  try{
    if(b.dataset.arq !== undefined){
      await G('apiArquivarItem', tab, id, b.dataset.arq==='1');
    } else {
      const item = ajustes[tab].find(x=>x.id===id);
      const obj = {id, nome: item.nome};
      if(tab==='categorias'){ obj.grupo = el.querySelector('[data-grupo]').value; obj.limite = el.querySelector('[data-limite]').value; obj.fixa = el.querySelector('[data-fixa]').checked; }
      if(tab==='pagamentos'){ obj.tipo = el.querySelector('[data-tipo]').value; obj.dia_fechamento = el.querySelector('[data-fech]')?.value; obj.dia_vencimento = el.querySelector('[data-venc]')?.value; }
      await G('apiSalvarItem', tab, obj);
    }
    await recarregarCfg(); toast('Pronto.');
  }catch(err){ toast('Não salvou: '+err.message, true); b.disabled = false; }
});
async function novoItem(tabela, obj, formEl){
  try{ await G('apiSalvarItem', tabela, obj); formEl.reset(); await recarregarCfg(); toast('Adicionado.'); }
  catch(err){ toast('Não salvou: '+err.message, true); }
}
$('formCat').addEventListener('submit', e=>{ e.preventDefault(); novoItem('categorias', {nome:$('nCatNome').value, grupo:$('nCatGrupo').value, limite:$('nCatLimite').value, fixa:$('nCatFixa').checked}, e.target); });
$('formPag').addEventListener('submit', e=>{ e.preventDefault(); novoItem('pagamentos', {nome:$('nPagNome').value, tipo:$('nPagTipo').value, dia_fechamento:$('nPagFech').value, dia_vencimento:$('nPagVenc').value}, e.target); });
$('formPes').addEventListener('submit', e=>{ e.preventDefault(); novoItem('pessoas', {nome:$('nPesNome').value}, e.target); });

// ----- busca e CSV -----
let bt = null;
['buscaTxt','buscaMin','buscaMax'].forEach(id=>$(id).addEventListener('input', ()=>{ clearTimeout(bt); bt = setTimeout(()=>{ if(aba==='lista') renderLista(); }, 300); }));
['buscaCat','buscaBanco'].forEach(id=>$(id).addEventListener('change', ()=>{ if(aba==='lista') renderLista(); }));
$('buscaLimpar').onclick = ()=>{ ['buscaTxt','buscaMin','buscaMax'].forEach(id=>$(id).value=''); $('buscaCat').value=''; $('buscaBanco').value=''; renderLista(); };
$('btnCsv').onclick = ()=>{
  const linhas = [['data','descricao','valor','tipo','categoria','forma','parcela','observacao']].concat(ultimaLista.map(l=>[
    l.data, l.descricao, String(l.valor).replace('.',','), l.tipo==='entrada'?'entrada':'saida', l.categoria||'', l.banco||'', l.parcela||'', l.obs||''
  ]));
  const csv = '\uFEFF' + linhas.map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(';')).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'}));
  a.download = 'lancamentos-' + (ultimaLista.length && $('buscaTxt').value+$('buscaCat').value+$('buscaBanco').value+$('buscaMin').value+$('buscaMax').value ? 'busca' : ym) + '.csv';
  a.click();
  toast('CSV gerado com '+ultimaLista.length+' lançamentos.');
};

// ----- excluir lançamento (pela tela de edição) -----
function mostrarExcluir(){
  const box = $('boxExcluir');
  if(!editando){ box.classList.add('hide'); box.innerHTML=''; return; }
  let botoes;
  if(editando.recorrente_id) botoes = `<button class="btn2" type="button" data-del="um">Excluir só este mês</button>
    <button class="btn2" type="button" data-del="a_partir">Excluir deste mês em diante</button>`;
  else if(editando.grupo_id) botoes = `<button class="btn2" type="button" data-del="um">Excluir só esta parcela</button>
    <button class="btn2" type="button" data-del="grupo">Excluir todas as parcelas</button>`;
  else botoes = `<button class="btn2" type="button" data-del="um">Excluir lançamento</button>`;
  box.innerHTML = botoes;
  box.classList.remove('hide');
}
$('boxExcluir').addEventListener('click', async e=>{
  const b = e.target.closest('[data-del]'); if(!b || !editando) return;
  const escopo = b.dataset.del, alvo = editando;
  if(!confirm('Excluir? Essa ação não pode ser desfeita.')) return;
  try{
    await G('apiExcluirLancamento', alvo.id, escopo);
    invalidar(); limparForm();
    ym = mesPag(alvo, false);
    toast('Excluído.');
    renderAtual();
  }catch(err){ toast('Não excluiu: '+err.message, true); }
});

// ----- registrar: frase rápida (sem IA) -----
function interpretar(texto){
  let t = ' ' + normaliza(texto).replace(/r\$/g,' ') + ' ';
  const out = {tipo: /\b(recebi|entrou|entrada|salario)\b/.test(t) ? 'entrada' : 'saida', valor:null, data:hojeISO(), banco:'', categoria:'', descricao:''};
  if(/\banteontem\b/.test(t)){ out.data = addDias(hojeISO(),-2); t = t.replace(/\banteontem\b/,' '); }
  else if(/\bontem\b/.test(t)){ out.data = addDias(hojeISO(),-1); t = t.replace(/\bontem\b/,' '); }
  else if(/\bhoje\b/.test(t)){ t = t.replace(/\bhoje\b/,' '); }
  const dm = t.match(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/);
  if(dm){
    const y = dm[3] ? (dm[3].length===2 ? '20'+dm[3] : dm[3]) : hojeISO().slice(0,4);
    out.data = y+'-'+pad(+dm[2])+'-'+pad(+dm[1]); t = t.replace(dm[0],' ');
  }
  const vm = t.match(/(\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?|\d+,\d{1,2}|\d+\.\d{2}(?!\d)|\d+)/);
  if(vm){
    let s = vm[1];
    if(s.includes(',')) s = s.replace(/\./g,'').replace(',','.');
    else if(!/^\d+\.\d{2}$/.test(s)) s = s.replace(/\./g,'');
    const v = parseFloat(s);
    if(v>0) out.valor = v;
    t = t.replace(vm[0],' ');
  }
  for(const p of [...cfg.pagamentos].sort((a,b)=>b.length-a.length)){
    const np = normaliza(p); const re = new RegExp('(^|\\s)'+np.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?=\\s)');
    if(re.test(t)){ out.banco = p; t = t.replace(re,' '); break; }
  }
  for(const c of [...cfg.categorias].sort((a,b)=>b.length-a.length)){
    const chave = normaliza(c).split(/[\s\/]+/)[0];
    const re = new RegExp('(^|\\s)'+chave.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?=\\s)');
    if(re.test(t)){ out.categoria = c; t = t.replace(re,' '); break; }
  }
  const PARADAS = ['no','na','em','de','do','da','com','pelo','pela','um','uma','e','o','a','pra','para','ao','por','foi','paguei','gastei','comprei','recebi'];
  const resto = t.trim().split(/\s+/).filter(w=>w && !PARADAS.includes(w)).join(' ');
  out.descricao = resto ? resto.charAt(0).toUpperCase()+resto.slice(1) : (out.categoria || '');
  out.falta = [];
  if(out.valor==null) out.falta.push('fValor');
  if(!out.descricao) out.falta.push('fDesc');
  if(out.tipo==='saida' && !out.banco) out.falta.push('pag');
  if(out.tipo==='saida' && !out.categoria) out.falta.push('cat');
  return out;
}
$('btnFrase').onclick = ()=>{
  const texto = $('frase').value.trim();
  if(!texto) return toast('Digite uma frase, por exemplo: mercado 120 ontem no Nubank.', true);
  const r = interpretar(texto);
  setTipo(r.tipo);
  $('fValor').value = r.valor!=null ? valorTxt(r.valor) : '';
  $('fDesc').value = r.descricao;
  $('fData').value = r.data;
  if(r.tipo!=='entrada'){ if(r.banco) form.pag = r.banco; if(r.categoria) form.cat = r.categoria; }
  $('fParc').checked = false; $('fRepete').checked = false;
  renderPillsForm(); aplicarRegras();
  document.querySelectorAll('#form .falta').forEach(e=>e.classList.remove('falta'));
  if(r.falta.includes('fValor')) $('fValor').classList.add('falta');
  if(r.falta.includes('fDesc')) $('fDesc').classList.add('falta');
  $('msgFrase').textContent = r.falta.length ? 'Preenchi o que deu. Confira os campos sublinhados em âmbar.' : 'Confira os dados e salve.';
  $('fValor').scrollIntoView({behavior:'smooth', block:'center'});
};
$('frase').addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); $('btnFrase').click(); } });

// ----- investimentos -----
async function renderInvest(){
  const lista = await G('apiListarInvestimentos');
  const res = lista.find(x=>x.reserva);
  const per = await G('apiPeriodo', addYm(ymHoje(),-3)+'-01', ymUltimo(addYm(ymHoje(),-1)));
  const sai = per.lancs.filter(l=>l.tipo==='saida');
  const total = soma(sai,val)/3;
  const fixos = soma(sai.filter(l=>l.recorrente_id), val)/3;
  const parc = soma(sai.filter(l=>!l.recorrente_id && l.parcela), val)/3;
  const essencial = Math.max(0, total-fixos-parc);
  const saldo = res ? +res.valor : 0;
  const meta = res && res.meta_meses ? res.meta_meses : 6;
  if(document.activeElement!==$('resValor')) $('resValor').value = res ? valorTxt(res.valor) : '';
  if(document.activeElement!==$('resMeta')) $('resMeta').value = meta;
  $('resSaldo').textContent = BRL(saldo);
  const pct = essencial>0 ? Math.min(100, saldo/(meta*essencial)*100) : 0;
  $('resSub').textContent = essencial>0 ? `Meta: ${meta} meses de gastos essenciais (${BRL(meta*essencial)}).` : 'Lance gastos dos últimos 3 meses para calcular a meta.';
  $('resBarra').innerHTML = `<i style="width:${pct.toFixed(1)}%"></i>`;
  const meses = (v)=> v>0 ? v.toFixed(1).replace('.',',')+' meses' : '—';
  $('resCobertura').innerHTML = [
    ['Gasto médio sem parcelas e fixos', BRL(essencial)+' por mês'],
    ['Cobertura (sem parcelas e fixos)', meses(essencial>0 ? saldo/essencial : 0)],
    ['Gasto médio total', BRL(total)+' por mês'],
    ['Cobertura (total)', meses(total>0 ? saldo/total : 0)]
  ].map(([n,v])=>`<div class="item"><span class="t">${n}</span><span class="v">${v}</span></div>`).join('');
  const outros = lista.filter(x=>!x.reserva);
  $('invLista').innerHTML = outros.length ? outros.map(i=>`<div class="item" style="display:block" data-inv="${i.id}">
      <div style="display:flex;justify-content:space-between;gap:12px"><span class="t">${esc(i.nome)} <span class="muted">· ${esc(i.tipo)}</span></span><span class="v">${BRL(i.valor)}</span></div>
      <div class="s" style="font-size:13px;color:var(--mut);margin-top:2px">${i.aporte?`aporte ${BRL(i.aporte)}/mês · `:''}atualizado em ${dmy(i.atualizado_em)}</div>
      <div style="display:flex;gap:8px;align-items:center;margin-top:8px">
        <input class="txt" type="text" inputmode="decimal" placeholder="Novo saldo" data-novo-saldo style="padding:8px 10px">
        <button class="acao" type="button" data-atualiza>Atualizar</button>
        <button class="acao perigo" type="button" data-excluiinv>Excluir</button>
      </div></div>`).join('')
    : '<div class="item"><span class="muted">Nenhum outro investimento cadastrado.</span></div>';
}
$('formRes').addEventListener('submit', async e=>{
  e.preventDefault();
  try{ await G('apiSalvarInvestimento', {reserva:true, valor:$('resValor').value, meta_meses:$('resMeta').value}); toast('Reserva salva.'); renderInvest(); }
  catch(err){ toast('Não salvou: '+err.message, true); }
});
$('formInv').addEventListener('submit', async e=>{
  e.preventDefault();
  try{
    await G('apiSalvarInvestimento', {nome:$('invNome').value, tipo:$('invTipo').value, valor:$('invValor').value, aporte:$('invAporte').value});
    e.target.reset(); toast('Investimento adicionado.'); renderInvest();
  }catch(err){ toast('Não salvou: '+err.message, true); }
});
document.getElementById('v-invest').addEventListener('click', async e=>{
  const linha = e.target.closest('[data-inv]'); if(!linha) return;
  const id = linha.dataset.inv;
  try{
    if(e.target.closest('[data-excluiinv]')){
      if(!confirm('Excluir este investimento?')) return;
      await G('apiExcluirInvestimento', id); toast('Excluído.');
    } else if(e.target.closest('[data-atualiza]')){
      const novo = linha.querySelector('[data-novo-saldo]').value;
      if(novo==='') return toast('Digite o novo saldo.', true);
      const atual = (await G('apiListarInvestimentos')).find(x=>x.id===id);
      await G('apiSalvarInvestimento', {id, nome:atual.nome, tipo:atual.tipo, valor:novo, aporte:atual.aporte});
      toast('Saldo atualizado.');
    } else return;
    renderInvest();
  }catch(err){ toast('Não salvou: '+err.message, true); }
});

// ----- início -----
function mostrarLogin(){
  ['v-novo','v-mes','v-faturas','v-invest','v-lista','v-ajustes'].forEach(s=>$(s).classList.add('hide'));
  $('v-login').classList.remove('hide');
  $('topoBar').classList.add('hide'); $('tabsBar').classList.add('hide');
}
let iniciado = false;
async function iniciarApp(){
  $('v-login').classList.add('hide');
  $('topoBar').classList.remove('hide'); $('tabsBar').classList.remove('hide');
  if(iniciado) return renderAtual();
  iniciado = true;
  cfg = await G('apiConfig');
  limparForm();
  renderPillsCartao();
  irPara('novo');
}
(async function(){
  if(window.APP_CONFIG && window.APP_CONFIG.DEMO){ return iniciarApp(); }
  if(!window.AUTH){ $('lMsg').textContent = 'Falta configurar o config.js.'; return mostrarLogin(); }
  if(await window.AUTH.sessao()) await iniciarApp(); else mostrarLogin();
  window.AUTH.onChange(async logado=>{ if(logado) await iniciarApp(); else { iniciado=false; mostrarLogin(); } });
})();
$('formLogin').addEventListener('submit', async e=>{
  e.preventDefault();
  const email = $('lEmail').value.trim(), senha = $('lSenha').value;
  if(!senha){ $('lMsg').textContent = 'Digite a senha, ou use "Enviar link por e-mail".'; return; }
  $('lMsg').textContent = 'Entrando…';
  try{ await window.AUTH.entrarSenha(email, senha); }
  catch(err){ $('lMsg').textContent = 'Não entrou: ' + (/Invalid login/i.test(err.message) ? 'e-mail ou senha incorretos.' : err.message); }
});
$('btnLink').onclick = async ()=>{
  const email = $('lEmail').value.trim();
  if(!email){ $('lMsg').textContent = 'Digite o e-mail primeiro.'; return; }
  $('lMsg').textContent = 'Enviando…';
  try{ await window.AUTH.entrar(email); $('lMsg').textContent = 'Pronto. Abra o link que chegou no e-mail, neste mesmo navegador.'; }
  catch(err){ $('lMsg').textContent = 'Não enviou: ' + err.message; }
};
$('btnSair').onclick = async ()=>{ if(window.AUTH) await window.AUTH.sair(); };
$('formSenha').addEventListener('submit', async e=>{
  e.preventDefault();
  try{ await window.AUTH.definirSenha($('nSenha').value); e.target.reset(); toast('Senha salva. Use-a para entrar daqui em diante.'); }
  catch(err){ toast('Não salvou: '+err.message, true); }
});
</script>
</body>
</html>
