// Resaltado de código y botón Copiar
document.querySelectorAll("pre code").forEach(function (el) {
  if (window.hljs) hljs.highlightElement(el);
  var pre = el.parentElement;
  var m = (el.className.match(/language-(\w+)/) || [])[1];
  if (m) { var l = document.createElement("span"); l.className = "lang"; l.textContent = m === "csharp" ? "C#" : m; pre.appendChild(l); }
  var b = document.createElement("button");
  b.className = "copy"; b.type = "button"; b.textContent = "Copiar";
  b.onclick = function () {
    navigator.clipboard.writeText(el.innerText).then(function () {
      b.textContent = "¡Copiado!"; setTimeout(function () { b.textContent = "Copiar"; }, 1500);
    });
  };
  pre.appendChild(b);
});

// Buscador
(function () {
  var q = document.getElementById("q"), res = document.getElementById("results");
  var idx = window.SEARCH_INDEX || [], sel = -1;
  function norm(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function render() {
    var term = norm(q.value.trim());
    res.innerHTML = ""; sel = -1;
    if (!term) { res.hidden = true; return; }
    var hits = idx.filter(function (e) { return norm(e.t).indexOf(term) !== -1; })
      .sort(function (a, b) { return norm(a.t).indexOf(term) - norm(b.t).indexOf(term); }).slice(0, 25);
    if (!hits.length) { res.innerHTML = '<li><a>Sin resultados</a></li>'; res.hidden = false; return; }
    hits.forEach(function (h) {
      var li = document.createElement("li"), a = document.createElement("a");
      a.href = h.u; a.textContent = h.t;
      if (h.p) { var s = document.createElement("small"); s.textContent = h.p; a.appendChild(s); }
      li.appendChild(a); res.appendChild(li);
    });
    res.hidden = false;
  }
  function move(d) {
    var links = res.querySelectorAll("a[href]");
    if (!links.length) return;
    if (sel >= 0) links[sel].classList.remove("sel");
    sel = (sel + d + links.length) % links.length;
    links[sel].classList.add("sel"); links[sel].scrollIntoView({ block: "nearest" });
  }
  q.addEventListener("input", render);
  q.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Enter") { var l = res.querySelectorAll("a[href]")[sel < 0 ? 0 : sel]; if (l) location.href = l.href; }
    else if (e.key === "Escape") { q.value = ""; render(); q.blur(); }
  });
  document.addEventListener("click", function (e) { if (!e.target.closest(".search")) res.hidden = true; });
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== q) { e.preventDefault(); q.focus(); }
  });
})();

// Resaltar en el índice lateral la sección visible
(function () {
  var links = document.querySelectorAll(".toc a");
  if (!links.length || !("IntersectionObserver" in window)) return;
  var map = {};
  links.forEach(function (a) { map[decodeURIComponent(a.getAttribute("href").slice(1))] = a; });
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting && map[en.target.id]) {
        links.forEach(function (a) { a.classList.remove("current"); });
        map[en.target.id].classList.add("current");
      }
    });
  }, { rootMargin: "-60px 0px -75% 0px" });
  document.querySelectorAll(".content h2[id], .content h3[id]").forEach(function (h) { obs.observe(h); });
})();

// Cerrar el menú móvil al pulsar un enlace
document.querySelectorAll(".sidebar a").forEach(function (a) {
  a.addEventListener("click", function () { document.body.classList.remove("nav-open"); });
});
