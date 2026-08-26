/* Dicionário de critérios — reaproveita GLOSS do relatório v1.0. */
(function () {
  "use strict";
  if (typeof GLOSS === "undefined") return;
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c];
    });
  }
  function item(g) {
    var h = '<div class="gl-item"><p class="gl-k">' + esc(g.k || "Critério") + "</p><h4>" +
      esc(g.t) + "</h4><p style='font-size:14px;margin:0'>" + esc(g.def) + "</p>";
    if (g.scale) {
      h += "<ol>" + g.scale.map(function (s) {
        return "<li><b>" + s[0] + "</b> — " + esc(s[1]) + "</li>";
      }).join("") + "</ol>";
    }
    if (g.ex) h += "<p class='mini' style='color:var(--muted);margin:7px 0 0'>" + esc(g.ex) + "</p>";
    return h + "</div>";
  }
  window.openGloss = function (chave) {
    var corpo, tit;
    if (!chave || chave === "index") {
      tit = "Dicionário de critérios";
      corpo = Object.keys(GLOSS).filter(function (k) { return GLOSS[k] && GLOSS[k].t; })
        .map(function (k) { return item(GLOSS[k]); }).join("");
    } else if (GLOSS[chave] && GLOSS[chave].t) {
      tit = GLOSS[chave].t; corpo = item(GLOSS[chave]);
    } else { return; }
    var k = document.getElementById("mask");
    if (!k) return;
    document.getElementById("mt-modal").textContent = tit;
    document.getElementById("corpo-nota").innerHTML = corpo;
    k.setAttribute("open", "");
  };
})();
