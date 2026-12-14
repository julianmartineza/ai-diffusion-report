// Construye la versión web (narrativa) del informe desde contenido.js.
const fs = require("fs");
const path = require("path");
const { B, FUENTES, INTERACTIVO } = require("./contenido.js");
const G = path.join(__dirname, "graficos");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
let nNota = 0; const notas = [];
function fmt(text) {
  return esc(text)
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
    .replace(/\[\[(\d+)\]\]/g, (_, id) => { nNota++; notas.push(FUENTES[id]); return `<sup><a href="#nota-${nNota}" id="ref-${nNota}">${nNota}</a></sup>`; })
    .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1">$1</a>');
}
function svg(file) {
  let s = fs.readFileSync(path.join(G, file + ".svg"), "utf8");
  s = s.replace(/<\?xml[^>]*>/, "").replace(/<!DOCTYPE[^>]*>/, "").replace(/<metadata>[\s\S]*?<\/metadata>/, "");
  s = s.replace(/<svg([^>]*?)\swidth="[^"]*"\sheight="[^"]*"/, '<svg$1 role="img"');
  return s;
}
// enlaces al informe interactivo por sección
const EXPLORA = { "3.": "", "4.": "", "5.": "", "6.": "#ocde", "7.": "#empresas" };

let html = "", secciones = [], inList = null;
const cerrarLista = () => { if (inList) { html += `</${inList}>`; inList = null; } };
B.forEach((b) => {
  if (b.t !== "bullets" && b.t !== "numbered") cerrarLista();
  if (b.t === "h2") {
    const id = b.num ? "s" + b.num.replace(".", "") : (b.text.startsWith("Resumen") ? "resumen" : "anexo");
    secciones.push({ id, label: b.num ? b.num + " " + b.text : b.text });
    if (html) html += "</section>";
    html += `<section id="${id}"><h2>${b.num ? `<span class="n">${b.num.replace(".", "")}</span>` : ""}${esc(b.text)}</h2>`;
    if (b.num && b.num in EXPLORA) html += `<p class="explora"><a href="${INTERACTIVO}${EXPLORA[b.num]}">Explorar estos datos en el informe interactivo →</a></p>`;
  } else if (b.t === "h3") html += `<h3><span class="n">${b.num}</span> ${esc(b.text)}</h3>`;
  else if (b.t === "p") html += `<p>${fmt(b.text)}</p>`;
  else if (b.t === "bullets" || b.t === "numbered") {
    const tag = b.t === "bullets" ? "ul" : "ol";
    if (inList !== tag) { cerrarLista(); html += `<${tag}>`; inList = tag; }
    b.items.forEach((it) => (html += `<li>${fmt(it)}</li>`));
  } else if (b.t === "fig") {
    html += `<figure><figcaption><b>Figura ${b.n}.</b> ${esc(b.title)}</figcaption><div class="lamina">${svg(b.file)}</div><p class="fuente">Fuente: ${esc(b.source)}</p></figure>`;
  } else if (b.t === "table") {
    html += `<figure><figcaption><b>Tabla ${b.n}.</b> ${esc(b.title)}</figcaption><div class="scroll"><table class="stack"><thead><tr>${b.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="fuente">Fuente: ${esc(b.source)}</p></figure>`;
  }
});
cerrarLista(); html += "</section>";

const nav = secciones.filter((s) => s.id !== "anexo").map((s) => `<a href="#${s.id}">${esc(s.label.replace(/^\d+\.\s/, ""))}</a>`).join("");
const notasHtml = notas.map((t, i) => `<li id="nota-${i + 1}">${fmt0(t)} <a href="#ref-${i + 1}" aria-label="Volver">↩</a></li>`).join("");
function fmt0(t) { return esc(t).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1">$1</a>'); }

const page = `<!DOCTYPE html>
<html lang="es"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>IA generativa en Colombia: informe Suricata Labs</title>
<meta name="claude:search" content="Informe narrativo de Suricata Labs sobre la adopción de inteligencia artificial generativa en Colombia, con método, hallazgos, conclusiones y limitaciones. Cruza datos de Microsoft, BID, OCDE, Anthropic y OpenAI en un relato con gráficos, cifras clave y notas al pie. Se lee como un informe de investigación largo con enlaces a un tablero interactivo.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Carlito:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
<style>
:root{color-scheme:light dark;--bg:light-dark(#ffffff,#13173e);--ink:light-dark(#000000,#ffffff);--ink2:light-dark(#32313e,#cccccf);--mut:light-dark(#65646e,#98989e);
  --azul:light-dark(#32313e,#eaeaec);--rosa:light-dark(#ff365b,#ff6884);--banda:light-dark(#32313e,#0b0e2a);--suave:light-dark(#eaeaec,#1b1f4a);--linea:light-dark(#cccccf,#2b3060)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
html{scroll-padding-top:72px}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 Carlito,Calibri,system-ui,sans-serif;overflow-x:clip}
a{color:inherit}
.wrap{max-width:1180px;margin:0 auto;padding:0 20px}
.texto{max-width:740px}
header.hero{background:#32313e;color:#fff;padding:56px 0 44px}
.hero .firma{font-size:15px;color:#cccccf;margin:0 0 18px}
.hero h1{font-size:clamp(32px,5vw,52px);line-height:1.06;margin:0 0 18px;font-weight:700;max-width:20ch}
.hero h1 em{font-style:normal;color:#ff6884}
.hero .bajada{font-size:19px;max-width:62ch;color:#eaeaec;margin:0 0 30px}
.cifras{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:14px;margin:0 0 30px}
.cifra{border-top:3px solid #ff365b;padding-top:10px}
.cifra b{display:block;font-size:40px;line-height:1.05;color:#fff}
.cifra span{color:#cccccf;font-size:15px}
.cta{display:inline-block;background:#ff365b;color:#fff;text-decoration:none;font-weight:700;padding:13px 22px;border-radius:999px;min-height:44px}
.cta:focus-visible,.nav a:focus-visible{outline:3px solid #ff9aad;outline-offset:3px}
.cta.sec{background:transparent;border:1.5px solid #cccccf;margin-left:8px}
.nav{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--linea)}
.nav .scroll{display:flex;gap:4px;overflow-x:auto;padding:8px 0;scrollbar-width:thin}
.nav a{flex:none;font-size:14px;color:var(--ink2);text-decoration:none;padding:8px 12px;border-radius:999px;white-space:nowrap}
.nav a:hover{background:var(--suave)}
@media(max-width:900px){.nav{position:static}}
section{padding:34px 0 10px;border-bottom:1px solid var(--linea)}
section:last-of-type{border-bottom:0}
h2{font-size:clamp(26px,3.2vw,34px);line-height:1.12;margin:10px 0 16px;max-width:30ch}
h2 .n{display:inline-block;color:var(--rosa);margin-right:12px}
h3{font-size:20px;margin:28px 0 8px;font-weight:700}
h3 .n{color:var(--mut);font-weight:400;margin-right:4px}
p,li{max-width:740px}
li{margin-bottom:8px}
ol li::marker{color:var(--rosa);font-weight:700}
ul li::marker{color:var(--rosa)}
sup{line-height:0}
sup a{color:var(--rosa);text-decoration:none;font-weight:700;padding:0 1px}
.explora a{display:inline-block;font-weight:700;color:var(--rosa);text-decoration:none;min-height:44px;padding:10px 0}
figure{margin:26px 0 30px;max-width:900px}
figcaption{font-size:16px;margin-bottom:10px}
.lamina{background:#fff;border-radius:12px;padding:14px;border:1px solid var(--linea)}
.lamina svg{width:100%;height:auto;display:block}
.fuente{font-size:13.5px;color:var(--mut);margin-top:8px}
.scroll{overflow-x:auto}
table{border-collapse:collapse;width:100%;font-size:15px}
th{background:#32313e;color:#fff;text-align:left;padding:9px 10px;font-weight:700}
td{padding:9px 10px;border-bottom:1px solid var(--linea);vertical-align:top}
#resumen{background:var(--suave);border-bottom:0;padding:34px 22px;margin:30px -22px 0;border-radius:14px}
#s8 ol{counter-reset:none}
.notas{font-size:14px;color:var(--ink2)}
.notas li{max-width:900px;overflow-wrap:anywhere}
footer{background:var(--banda);color:#eaeaec;padding:34px 0 46px;margin-top:40px;font-size:15px}
footer a{color:#fff}
@media(max-width:600px){body{font-size:16px}.cifra b{font-size:34px}.cta.sec{margin:10px 0 0}#resumen{margin:24px 0 0;padding:24px 16px}table{font-size:13px}.stack thead{display:none}.stack tr{display:grid;padding-block:10px;border-bottom:1px solid var(--linea)}.stack td{display:flow-root;border:0;padding:3px 0;padding-inline-start:8em;text-align:start}.stack td::before{content:attr(data-l);float:inline-start;width:7.5em;margin-inline-start:-8em;white-space:normal;font-weight:700}}
@media(prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
</style>
<script>new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})</script>
</head><body>
<header class="hero"><div class="wrap">
  <p class="firma">Suricata Labs · Informe de análisis · Diciembre 14 de 2026</p>
  <h1>Quien usa IA en Colombia la usa para trabajar. El reto está en las empresas.</h1>
  <p class="bajada">Cruzamos siete fuentes públicas (Microsoft, BID, OCDE, Anthropic, OpenAI y Our World in Data) para responder dónde está Colombia en la adopción de inteligencia artificial generativa, para qué la usa y qué le falta para convertirla en productividad.</p>
  <div class="cifras">
    <div class="cifra"><b>26 % a 34 %</b><span>de los colombianos usa IA generativa, según cómo se mida (Microsoft y BID)</span></div>
    <div class="cifra"><b>37,6 %</b><span>de los mensajes a ChatGPT desde Colombia es de trabajo: 1.º de la OCDE</span></div>
    <div class="cifra"><b>8 %</b><span>de las empresas usaba IA en la última medición oficial (DANE, 2020)</span></div>
    <div class="cifra"><b>+5,7 %</b><span>de PIB en 10 años si la adopción es amplia: 2.º de la región (BID)</span></div>
  </div>
  <a class="cta" href="${INTERACTIVO}">Abrir el informe interactivo</a><a class="cta sec" href="#s2">Ver el método</a>
</div></header>
<nav class="nav" aria-label="Secciones"><div class="wrap"><div class="scroll">${nav}<a href="#notas">Notas</a></div></div></nav>
<main class="wrap">
${html}
<section id="notas"><h2>Notas y fuentes</h2><ol class="notas">${notasHtml}</ol></section>
</main>
<footer><div class="wrap">
  <p><b>Suricata Labs</b> · Análisis con datos públicos, diciembre de 2026.</p>
  <p>Los gráficos de esta página son estáticos. Para filtrar por región, nivel de ingreso o pertenencia a la OCDE, cambiar de métrica y ver las tablas completas, abra el <a href="${INTERACTIVO}">informe interactivo</a>.</p>
</div></footer>
</body></html>`;
fs.writeFileSync(path.join(__dirname, "informe_web.html"), page);
console.log("escrito informe_web.html", page.length, "notas", notas.length);
