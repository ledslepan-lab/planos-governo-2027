/* Página de macrotema — filtros, agrupamento por subtema e exportação.
   Os dados vêm de indice.js (IDX) e de dados/M##.js (FICHAS). */
(function () {
  "use strict";
  var MT = new URLSearchParams(location.search).get("mt") || "M01";
  var META = IDX.macro.find(function (m) { return m.c === MT; });
  var ORDEM = IDX.ordem;               // ordem canônica das candidaturas
  var F = [];                          // fichas do macrotema
  var estado = { cand: {}, cls: "", lvl: "", busca: "", sel: {} };

  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function vazio(v) {
    return !v || /^n[ãa]o (identificado|se aplica|aplic)/i.test(String(v).trim());
  }

  /* ------------------------------------------------------------ filtro -- */
  function ativas() {
    var a = ORDEM.filter(function (c) { return estado.cand[c]; });
    return a.length ? a : ORDEM;       // nenhuma marcada = todas
  }
  function filtra() {
    var a = ativas();
    var q = estado.busca.toLowerCase().trim();
    return F.filter(function (f) {
      if (a.indexOf(f.c) < 0) return false;
      if (estado.cls && f.cls !== estado.cls) return false;
      if (estado.lvl && String(f.lvl) !== estado.lvl) return false;
      if (q) {
        var alvo = (f.t + " " + f.desc + " " + (f.q || "") + " " + (f.sub || "") + " " +
                    (f.obj || "") + " " + (f.mec || "") + " " + (f.busca || "")).toLowerCase();
        if (alvo.indexOf(q) < 0) return false;
      }
      return true;
    });
  }
  /* Ordena: subtema (ordem de aparição) -> candidatura (ordem canônica) */
  function agrupa(lista) {
    var ordSub = [], mapa = {};
    F.forEach(function (f) {
      var s = f.sub || "Sem subtema";
      if (!mapa[s]) { mapa[s] = []; ordSub.push(s); }
    });
    lista.forEach(function (f) { mapa[f.sub || "Sem subtema"].push(f); });
    return ordSub.filter(function (s) { return mapa[s].length; })
      .map(function (s) {
        mapa[s].sort(function (x, y) {
          var d = ORDEM.indexOf(x.c) - ORDEM.indexOf(y.c);
          return d || x.id.localeCompare(y.id);
        });
        return { sub: s, fichas: mapa[s] };
      });
  }

  /* ----------------------------------------------------------- render --- */
  function barra(lista, alvo) {
    var cont = {}, tot = lista.length;
    ORDEM.forEach(function (c) { cont[c] = 0; });
    lista.forEach(function (f) { cont[f.c]++; });
    alvo.innerHTML =
      '<div class="cob">' + ORDEM.map(function (c) {
        return cont[c] ? '<i style="flex:' + cont[c] + ';background:' + IDX.cand[c].cor + '"></i>' : "";
      }).join("") + "</div>" +
      '<div class="cob-leg">' + ORDEM.map(function (c) {
        return '<span><b style="background:' + IDX.cand[c].cor + '"></b>' +
          esc(IDX.cand[c].curto) + " " + cont[c] + "</span>";
      }).join("") + "<span>· " + tot + " fichas exibidas</span></div>";
  }

  /* Ausências e recortes declarados: sem citação, com apuração de busca. */
  function especial(f) {
    var C = IDX.cand[f.c];
    var oc = (f.ocorrencias || []).map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("");
    return '<article class="f ' + f.c + ' especial" data-id="' + f.id + '">' +
      '<div class="topo-f"><span class="cand">' + esc(C.nome) + "</span>" +
      '<span class="tag decl">' + esc(f.tipo || "DECLARADO") + "</span>" +
      '<label class="sel mini"><input type="checkbox" class="cbf" value="' + f.id + '"> selecionar</label></div>' +
      "<h4>" + esc(f.t) + "</h4>" +
      "<p style='font-size:14px;margin:0 0 9px'>" + esc(f.desc) + "</p>" +
      (f.busca ? '<p class="pag">' + esc(f.busca) + "</p>" : "") +
      (oc ? "<details><summary>Onde o assunto aparece no documento</summary><ul style='font-size:13px;" +
        "margin:9px 0 0;padding-left:18px'>" + oc + "</ul></details>" : "") +
      (f.obs ? "<p class='mini' style='color:var(--muted);margin:9px 0 0'>" + esc(f.obs) + "</p>" : "") +
      '<p class="pag" style="margin:9px 0 0">' + esc(f.id) + "</p></article>";
  }

  function ficha(f) {
    if (!f.q) return especial(f);
    var C = IDX.cand[f.c];
    var campos = [
      ["Objetivo", f.obj], ["Público", f.pub], ["Mecanismo", f.mec],
      ["Responsável", f.org], ["Prazo", f.prazo], ["Meta", f.meta],
      ["Custo", f.custo], ["Financiamento", f.fin], ["Legislação", f.leg],
      ["Indicador", f.ind + (f.indn === "tema" ? " — indicador do tema, não da proposta" : "")],
      ["Dependências", Array.isArray(f.dep) ? f.dep.join("; ") : f.dep]
    ].filter(function (p) { return !vazio(p[1]); });

    var av = /SOBREPOSIÇÃO DECLARADA/.test(f.obs || "")
      ? '<div class="aviso">' + f.obs.replace(/\[SOBREPOSIÇÃO DECLARADA\]/, "<b>Sobreposição declarada.</b>") + "</div>"
      : (f.obs ? '<p class="mini" style="color:var(--muted)">' + esc(f.obs) + "</p>" : "");

    return '<article class="f ' + f.c + '" data-id="' + f.id + '">' +
      '<div class="topo-f"><span class="cand">' + esc(C.nome) + "</span>" +
      '<span class="tag ' + f.cls + '">' + (f.cls === "P" ? "PROPOSTA" : "DIRETRIZ") + "</span>" +
      '<span class="tag">Especificidade ' + f.lvl + "/5</span>" +
      '<label class="sel mini"><input type="checkbox" class="cbf" value="' + f.id + '"> selecionar</label></div>' +
      "<h4>" + esc(f.t) + "</h4>" +
      '<blockquote class="cit">“' + esc(f.q) + "”</blockquote>" +
      '<p class="pag">' + esc(f.pag) + " · " + esc(f.id) + "</p>" + av +
      "<details><summary>Ver os campos da ficha</summary><dl>" +
      campos.map(function (p) {
        return "<dt>" + esc(p[0]) + "</dt><dd>" + esc(p[1]) + "</dd>";
      }).join("") +
      "<dt>Classificação</dt><dd>" + esc(f.clsj) + "</dd>" +
      "</dl><h4 style='margin:14px 0 6px'>As onze dimensões</h4><dl>" +
      (f.sc || []).map(function (s) {
        return "<dt>" + esc(s[1]) + " · " + s[2] + "/5</dt><dd>" + esc(s[3]) + "</dd>";
      }).join("") + "</dl></details></article>";
  }

  function render() {
    var lista = filtra(), grupos = agrupa(lista);
    barra(lista, $("#barra"));
    $("#contagem").textContent = lista.length + " de " + F.length + " fichas";
    $("#lista").innerHTML = grupos.length
      ? grupos.map(function (g) {
          return '<section class="subgrupo"><div class="subhead">' +
            "<h3>" + esc(g.sub) + '</h3><span class="q">' + g.fichas.length + " fichas</span>" +
            '<label><input type="checkbox" class="cbs" data-sub="' + esc(g.sub) +
            '"> selecionar este subtema</label></div>' +
            '<div class="fichas">' + g.fichas.map(ficha).join("") + "</div></section>";
        }).join("")
      : '<div class="nota"><p style="margin:0"><b>Nenhuma ficha corresponde a estes filtros.</b> ' +
        "Tente remover um filtro ou limpar a busca — o botão “Limpar filtros” devolve o macrotema inteiro.</p></div>";
    sincronizaSel();
    atualizaBotoes();
  }

  /* --------------------------------------------------------- seleção ---- */
  function sincronizaSel() {
    document.querySelectorAll(".cbf").forEach(function (cb) { cb.checked = !!estado.sel[cb.value]; });
    document.querySelectorAll(".cbs").forEach(function (cb) {
      var da = filtra().filter(function (f) { return (f.sub || "Sem subtema") === cb.dataset.sub; });
      cb.checked = da.length > 0 && da.every(function (f) { return estado.sel[f.id]; });
    });
  }
  function selecionadas() {
    var ids = Object.keys(estado.sel).filter(function (k) { return estado.sel[k]; });
    return ids.length ? F.filter(function (f) { return estado.sel[f.id]; }) : filtra();
  }
  function atualizaBotoes() {
    var n = Object.keys(estado.sel).filter(function (k) { return estado.sel[k]; }).length;
    $("#quantas").textContent = n
      ? n + (n === 1 ? " ficha selecionada" : " fichas selecionadas")
      : "nenhuma seleção — o download levará as " + filtra().length + " fichas filtradas";
  }

  /* ------------------------------------------------------- exportação --- */
  function md(lista) {
    var d = new Date().toISOString().slice(0, 10);
    var por = {}, ordSub = [];
    F.forEach(function (f) {                       // mesma ordem canônica da tela
      var s = f.sub || "Sem subtema";
      if (!por[s]) { por[s] = []; ordSub.push(s); }
    });
    lista.forEach(function (f) { por[f.sub || "Sem subtema"].push(f); });
    ordSub = ordSub.filter(function (s) { return por[s].length; });
    var L = [];
    L.push("# " + META.c + " · " + META.n);
    L.push("");
    L.push("> Recorte extraído do estudo comparativo dos planos de governo 2027-2030.");
    L.push("> " + lista.length + " fichas · gerado em " + d + " · versão " + IDX.versao);
    L.push("");
    L.push("**Escopo do macrotema.** " + META.desc);
    L.push("");
    L.push("**Antes de usar estes dados, leia:** cada ficha traz um trecho literal do documento "
      + "original e a página. Contar fichas mede como o documento foi escrito, não a qualidade nem "
      + "a quantidade de propostas de uma candidatura. As onze dimensões nunca são somadas em nota "
      + "única, e o estudo não produz ranking nem recomendação de voto.");
    L.push("");
    L.push("---");
    ordSub.forEach(function (s) {
      L.push(""); L.push("## " + s); L.push("");
      por[s].sort(function (x, y) { return ORDEM.indexOf(x.c) - ORDEM.indexOf(y.c); });
      por[s].forEach(function (f) {
        var C = IDX.cand[f.c];
        L.push("### " + C.nome + " (" + C.partido + ") — " + f.t);
        L.push("");
        if (!f.q) {
          L.push("- **Ficha:** `" + f.id + "` · **" + (f.tipo || "DECLARADO") + "**");
          L.push("");
          L.push(f.desc);
          if (f.busca) { L.push(""); L.push("- **Apuração:** " + f.busca); }
          (f.ocorrencias || []).forEach(function (o) { L.push("- Onde o assunto aparece: " + o); });
          if (f.obs) L.push("- **Observação:** " + f.obs);
          L.push("");
          return;
        }
        L.push("- **Ficha:** `" + f.id + "` · **Fonte:** " + f.pag);
        L.push("- **Natureza:** " + (f.cls === "P" ? "PROPOSTA" : "DIRETRIZ") + " — " + f.clsj);
        L.push("- **Especificidade:** " + f.lvl + "/5");
        L.push("");
        L.push("> " + f.q.replace(/\n/g, " "));
        L.push("");
        [["Objetivo", f.obj], ["Público", f.pub], ["Mecanismo", f.mec], ["Responsável", f.org],
         ["Prazo", f.prazo], ["Meta", f.meta], ["Custo", f.custo], ["Financiamento", f.fin],
         ["Legislação", f.leg], ["Indicador", f.ind], ["Dependências",
          Array.isArray(f.dep) ? f.dep.join("; ") : f.dep]].forEach(function (p) {
          if (!vazio(p[1])) L.push("- **" + p[0] + ":** " + p[1]);
        });
        if (f.indn === "tema") {
          L.push("- **Atenção:** o indicador acima é declarado no nível do tema do documento, "
            + "não no nível desta proposta.");
        }
        if (f.obs) L.push("- **Observação:** " + f.obs);
        L.push("");
        L.push("| Dimensão | Nota | Justificativa |");
        L.push("|---|---|---|");
        (f.sc || []).forEach(function (s) {
          L.push("| " + s[1] + " | " + s[2] + "/5 | " + String(s[3]).replace(/\|/g, "\\|") + " |");
        });
        L.push("");
      });
    });
    L.push("---");
    L.push("");
    L.push("Fonte de cada trecho: documento registrado ou publicado da respectiva candidatura. "
      + "Confira sempre na página indicada.");
    return L.join("\n");
  }

  function contexto(lista) {
    var cands = {}, subs = {};
    lista.forEach(function (f) { cands[f.c] = (cands[f.c] || 0) + 1; subs[f.sub || "—"] = 1; });
    return [
"# Contexto de apoio para analisar este recorte",
"",
"Este arquivo acompanha o recorte de fichas que você baixou. Ele existe para que",
"você — ou uma IA que você use para analisar o material — entenda o que os dados são,",
"como foram produzidos e, principalmente, **o que eles não permitem concluir**.",
"",
"## 1. O que você tem em mãos",
"",
"Um recorte de **" + lista.length + " fichas** do macrotema **" + META.c + " · " + META.n + "**,",
"de um estudo comparativo de cinco planos de governo para a Presidência do Brasil, mandato",
"2027-2030. Distribuição do recorte:",
"",
ORDEM.filter(function (c) { return cands[c]; }).map(function (c) {
  return "- " + IDX.cand[c].nome + " (" + IDX.cand[c].partido + "): " + cands[c] + " fichas";
}).join("\n"),
"",
"Subtemas presentes: " + Object.keys(subs).join(", ") + ".",
"",
"## 2. O que é uma ficha",
"",
"Cada ficha corresponde a **uma proposta identificada no documento de uma candidatura**.",
"Ela contém: um trecho **literal** do documento original, a página de onde saiu, campos",
"descritivos (objetivo, mecanismo, responsável, prazo, meta, custo, indicador) e onze",
"dimensões pontuadas de 1 a 5, cada uma com justificativa escrita.",
"",
"Os trechos citados são literais e foram **verificados por script** contra o texto do",
"documento original. A página declarada também é conferida por script.",
"",
"## 3. PROPOSTA e DIRETRIZ",
"",
"- **PROPOSTA**: compromisso verificável — há ação identificável e é possível cobrar depois.",
"- **DIRETRIZ**: enunciado aberto, de intenção ou orientação, sem ação delimitada.",
"",
"A distinção é sobre **como o texto foi escrito**, não sobre mérito. Uma diretriz não é",
"pior que uma proposta; é menos cobrável.",
"",
"## 4. As onze dimensões",
"",
"Medem coisas diferentes e **nunca devem ser somadas em nota única**. Um índice agregado",
"por candidatura é exatamente o que este estudo se recusa a produzir, porque escolher os",
"pesos da soma é uma escolha política disfarçada de cálculo.",
"",
"## 5. Erros de interpretação a evitar",
"",
"1. **Não conte fichas para decidir quem propõe mais.** A quantidade de fichas reflete o",
"   tamanho e o formato do documento. A fração do texto que virou citação varia de cerca de",
"   15% a 28% entre os cinco planos.",
"2. **Não trate ausência como posição.** Se uma candidatura não aparece num subtema, isso",
"   significa que **o documento não trata do assunto** — não que a candidatura seja contra.",
"3. **Não compare notas entre dimensões.** Nota 4 em “clareza” e nota 4 em “custo” não",
"   significam a mesma coisa.",
"4. **Cuidado com o indicador de nível de tema.** Um dos documentos declara painéis de",
"   indicadores ao fim de cada capítulo; as fichas desse capítulo herdam o painel. Onde",
"   isso ocorre, a ficha avisa. Não leia como indicador daquela proposta específica.",
"5. **Documentos têm naturezas diferentes.** Um deles se declara “Diretrizes”, outro é um",
"   resumo executivo de obra maior. Comparar detalhamento sem qualificar isso distorce.",
"",
"## 6. Perguntas que este material responde bem",
"",
"- Como cada plano formula sua posição sobre um assunto específico, nas palavras do documento?",
"- Quais propostas trazem meta, prazo ou indicador declarados, e quais não trazem?",
"- Onde as candidaturas propõem instrumentos opostos para o mesmo problema?",
"- O que uma candidatura diz sobre um subtema que as outras não mencionam?",
"",
"## 7. Perguntas que este material NÃO responde",
"",
"- Qual plano é melhor. Não há resposta técnica para isso, e o estudo não a produz.",
"- Se as propostas são exequíveis, ou se serão cumpridas.",
"- Qual é a real intenção de governo por trás do texto.",
"",
"## 8. Como citar",
"",
"Cite **a ficha e a página do documento original**, não este estudo. A fonte é o plano de",
"governo; este material é apenas o índice que leva até ele.",
"",
"---",
"Recorte gerado em " + new Date().toISOString().slice(0, 10) + " · versão " + IDX.versao + "."
    ].join("\n");
  }

  function baixar(nome, txt, tipo) {
    var b = new Blob([txt], { type: (tipo || "text/markdown") + ";charset=utf-8" });
    var u = URL.createObjectURL(b), a = document.createElement("a");
    a.href = u; a.download = nome; document.body.appendChild(a); a.click();
    document.body.removeChild(a); setTimeout(function () { URL.revokeObjectURL(u); }, 1500);
  }

  /* ------------------------------------------------------------ eventos -- */
  function liga() {
    $("#chips-cand").addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      var c = b.dataset.cand;
      estado.cand[c] = !estado.cand[c];
      b.setAttribute("aria-pressed", estado.cand[c] ? "true" : "false");
      render();
    });
    ["cls", "lvl"].forEach(function (k) {
      $("#f-" + k).addEventListener("change", function (e) { estado[k] = e.target.value; render(); });
    });
    var t;
    $("#f-busca").addEventListener("input", function (e) {
      clearTimeout(t); var v = e.target.value;
      t = setTimeout(function () { estado.busca = v; render(); }, 200);
    });
    $("#limpar").addEventListener("click", function () {
      estado = { cand: {}, cls: "", lvl: "", busca: "", sel: {} };
      $("#f-cls").value = ""; $("#f-lvl").value = ""; $("#f-busca").value = "";
      document.querySelectorAll("#chips-cand .chip").forEach(function (b) {
        b.setAttribute("aria-pressed", "false");
      });
      render();
    });
    $("#lista").addEventListener("change", function (e) {
      if (e.target.classList.contains("cbf")) {
        estado.sel[e.target.value] = e.target.checked;
      } else if (e.target.classList.contains("cbs")) {
        var sub = e.target.dataset.sub, on = e.target.checked;
        filtra().forEach(function (f) {
          if ((f.sub || "Sem subtema") === sub) estado.sel[f.id] = on;
        });
      } else return;
      sincronizaSel(); atualizaBotoes();
    });
    $("#sel-tudo").addEventListener("click", function () {
      filtra().forEach(function (f) { estado.sel[f.id] = true; });
      sincronizaSel(); atualizaBotoes();
    });
    $("#sel-nada").addEventListener("click", function () {
      estado.sel = {}; sincronizaSel(); atualizaBotoes();
    });
    $("#dl-md").addEventListener("click", function () {
      baixar(MT + "-fichas.md", md(selecionadas()));
    });
    $("#dl-json").addEventListener("click", function () {
      baixar(MT + "-fichas.json", JSON.stringify({
        macrotema: MT, nome: META.n, versao: IDX.versao,
        gerado: new Date().toISOString(), fichas: selecionadas()
      }, null, 1), "application/json");
    });
    $("#dl-ctx").addEventListener("click", function () {
      baixar(MT + "-contexto-para-analise.md", contexto(selecionadas()));
    });
    $("#dl-tudo").addEventListener("click", function () {
      /* Um único arquivo. Dois downloads seguidos fazem o navegador pedir
         permissão para "baixar vários arquivos" e bloquear os próximos.
         O contexto vem primeiro: quem colar isto numa IA lê as ressalvas antes
         dos dados. */
      var l = selecionadas();
      baixar(MT + "-recorte.md",
        contexto(l) + "\n\n\n---\n\n\n" + md(l));
    });
  }

  /* ------------------------------------------------------------- início -- */
  function inicia() {
    if (!META) {
      $("#lista").innerHTML =
        '<div class="nota forte"><p style="margin:0 0 8px"><b>Macrotema não encontrado.</b> ' +
        'O endereço pede <code>' + esc(MT) + "</code>, que não existe neste relatório.</p>" +
        '<p style="margin:0"><a class="btn sm" href="relatorio.html">Ver os 25 macrotemas</a></p></div>';
      return;
    }
    F = window["FICHAS_" + MT] || [];
    if (!F.length) {
      $("#lista").innerHTML =
        '<div class="nota forte"><p style="margin:0 0 8px"><b>Os dados deste macrotema não ' +
        'carregaram.</b> O arquivo <code>dados/' + esc(MT) + ".js</code> não foi encontrado ou não " +
        "pôde ser lido. Verifique se a pasta <code>dados</code> está junto das páginas.</p>" +
        '<p style="margin:0"><a class="btn sm" href="relatorio.html">Voltar aos macrotemas</a></p></div>';
      return;
    }
    document.title = META.c + " · " + META.n + " — Planos de Governo 2027-2030";
    $("#mt-cod").textContent = META.c;
    $("#mt-nome").textContent = META.n;
    $("#mt-desc").textContent = META.desc;
    $("#chips-cand").innerHTML = ORDEM.map(function (c) {
      var n = F.filter(function (f) { return f.c === c; }).length;
      return '<button class="chip c-' + c + '" data-cand="' + c + '" aria-pressed="false">' +
        esc(IDX.cand[c].nome) + ' <span class="n">' + n + "</span></button>";
    }).join("");
    var nota = IDX.notas[MT];
    if (nota) {
      $("#abrir-nota").hidden = false;
      $("#corpo-nota").innerHTML = nota;
    }
    liga();
    render();
  }
  /* Os dados chegam por script injetado, que é assíncrono: quando este arquivo
     executa, o DOMContentLoaded já pode ter disparado. Esperar por ele deixaria
     a página parada na estrutura estática. */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicia);
  } else {
    inicia();
  }
})();
