// Construye el informe Word con identidad Suricata Labs.
// Uso: NODE_PATH=<carpeta con node_modules/docx> node construir_docx.js
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, FootnoteReferenceRun, ImageRun, Table, TableRow, TableCell,
  AlignmentType, WidthType, ShadingType, BorderStyle, PageBreak, Bookmark, InternalHyperlink, ExternalHyperlink,
  LevelFormat,
} = require("docx");
const { B, FUENTES, PORTADA } = require("./contenido.js");

const FONT = "Calibri";
const SZ = 22; // 11 pt
const AZUL = "32313e";
const G = path.join(__dirname, "graficos");

// ---------------------------------------------------------------- notas al pie
// Cada cita genera su propia nota (APA 7: nota completa en cada aparición), numeradas en orden de aparición.
const footnotes = {};
let nextFn = 1;
function nota(fuente) {
  const n = nextFn++;
  footnotes[n] = { children: [new Paragraph({ style: "FootnoteText", children: [
    new TextRun({ text: " " + FUENTES[fuente], font: FONT, size: 18 })] })] }; // la librería añade el número sola
  return new FootnoteReferenceRun(n);
}

// ---------------------------------------------------------------- texto con marcas
function runs(text, base = {}) {
  const out = [];
  const parts = text.split(/(\*\*[^*]+\*\*|\[\[\d+\]\]|https?:\/\/\S+)/g).filter((x) => x !== "");
  for (const part of parts) {
    let m;
    if ((m = part.match(/^\[\[(\d+)\]\]$/))) out.push(nota(parseInt(m[1])));
    else if ((m = part.match(/^\*\*([^*]+)\*\*$/))) out.push(new TextRun({ text: m[1], bold: true, font: FONT, size: SZ, ...base }));
    else if (/^https?:\/\//.test(part)) out.push(new ExternalHyperlink({ link: part, children: [new TextRun({ text: part, font: FONT, size: SZ, underline: {}, ...base })] }));
    else out.push(new TextRun({ text: part, font: FONT, size: SZ, ...base }));
  }
  return out;
}
const para = (text, opt = {}) => new Paragraph({ alignment: AlignmentType.JUSTIFIED, spacing: { after: 120, line: 276 }, children: runs(text), ...opt });

// ---------------------------------------------------------------- portada
const blank = (n) => Array.from({ length: n }, () => new Paragraph({ children: [new TextRun({ text: "", font: FONT, size: SZ })] }));
const portada = [
  ...blank(2),
  new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: PORTADA.titulo, bold: true, font: FONT, size: SZ })] }),
  ...blank(16),
  new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: PORTADA.producto, bold: true, font: FONT, size: SZ })] }),
  new Paragraph({ alignment: AlignmentType.JUSTIFIED, children: [new TextRun({ text: PORTADA.descripcion, font: FONT, size: SZ })] }),
  ...blank(14),
  new Paragraph({ children: [new TextRun({ text: PORTADA.autoria, font: FONT, size: SZ })] }),
  new Paragraph({ children: [new TextRun({ text: PORTADA.fecha, font: FONT, size: SZ })] }),
  new Paragraph({ children: [new PageBreak()] }),
];

// ---------------------------------------------------------------- índice
const anchor = (i) => "sec" + i;
const indice = [new Paragraph({ spacing: { before: 0, after: 120 }, children: [new TextRun({ text: "Contenido", bold: true, font: FONT, size: SZ })] })];
B.forEach((b, i) => {
  if (b.t !== "h2" && b.t !== "h3") return;
  const label = (b.num ? b.num + " " : "") + b.text;
  indice.push(new Paragraph({ indent: { left: b.t === "h3" ? 360 : 0 }, spacing: { after: 40 },
    children: [new InternalHyperlink({ anchor: anchor(i), children: [new TextRun({ text: label, font: FONT, size: SZ })] })] }));
});
indice.push(new Paragraph({ indent: { left: 0 }, spacing: { after: 40 }, children: [new InternalHyperlink({ anchor: "refs", children: [new TextRun({ text: "Referencias", font: FONT, size: SZ })] })] }));
indice.push(new Paragraph({ children: [new PageBreak()] }));

// ---------------------------------------------------------------- tablas
const borde = { style: BorderStyle.SINGLE, size: 4, color: "cccccf" };
const bordes = { top: borde, bottom: borde, left: borde, right: borde };
function tabla(b) {
  const total = b.widths.reduce((a, x) => a + x, 0);
  const cell = (txt, head, w) => new TableCell({ width: { size: w, type: WidthType.DXA }, borders: bordes,
    shading: head ? { type: ShadingType.CLEAR, color: "auto", fill: AZUL } : undefined,
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    children: [new Paragraph({ children: [new TextRun({ text: txt, font: FONT, size: 20, bold: head, color: head ? "FFFFFF" : "000000" })] })] });
  return [
    new Paragraph({ keepNext: true, spacing: { before: 200, after: 80 }, children: [new TextRun({ text: `Tabla ${b.n}. `, bold: true, font: FONT, size: SZ }), new TextRun({ text: b.title, font: FONT, size: SZ })] }),
    new Table({ width: { size: total, type: WidthType.DXA }, columnWidths: b.widths,
      rows: [new TableRow({ tableHeader: true, children: b.head.map((h, j) => cell(h, true, b.widths[j])) }),
        ...b.rows.map((r) => new TableRow({ cantSplit: true, children: r.map((c, j) => cell(c, false, b.widths[j])) }))] }),
    new Paragraph({ spacing: { before: 60, after: 200 }, children: [new TextRun({ text: "Fuente: " + b.source, font: FONT, size: 18 })] }),
  ];
}

// ---------------------------------------------------------------- figuras
function pngSize(file) { const buf = fs.readFileSync(file); return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) }; }
function figura(b) {
  const f = path.join(G, b.file + ".png");
  const { w, h } = pngSize(f);
  const ancho = 600; // px a 96 ppp ≈ 6,25 in
  return [
    new Paragraph({ keepNext: true, spacing: { before: 200, after: 80 }, children: [new TextRun({ text: `Figura ${b.n}. `, bold: true, font: FONT, size: SZ }), new TextRun({ text: b.title, font: FONT, size: SZ })] }),
    new Paragraph({ keepNext: true, alignment: AlignmentType.CENTER, children: [new ImageRun({ type: "png", data: fs.readFileSync(f), transformation: { width: ancho, height: Math.round(ancho * h / w) } })] }),
    new Paragraph({ spacing: { before: 60, after: 200 }, children: [new TextRun({ text: "Fuente: " + b.source, font: FONT, size: 18 })] }),
  ];
}

// ---------------------------------------------------------------- cuerpo
const cuerpo = [];
let olRef = 0;
B.forEach((b, i) => {
  if (b.t === "h2") {
    const label = (b.num ? b.num + " " : "") + b.text;
    cuerpo.push(new Paragraph({ keepNext: true, spacing: { before: 360, after: 120 }, children: [new Bookmark({ id: anchor(i), children: [new TextRun({ text: label, bold: true, font: FONT, size: SZ })] })] }));
  } else if (b.t === "h3") {
    cuerpo.push(new Paragraph({ keepNext: true, spacing: { before: 240, after: 80 }, children: [new Bookmark({ id: anchor(i), children: [new TextRun({ text: b.num + " " + b.text, font: FONT, size: SZ })] })] }));
  } else if (b.t === "p") cuerpo.push(para(b.text));
  else if (b.t === "bullets") b.items.forEach((it) => cuerpo.push(new Paragraph({ numbering: { reference: "vinetas", level: 0 }, alignment: AlignmentType.JUSTIFIED, spacing: { after: 80, line: 276 }, children: runs(it) })));
  else if (b.t === "numbered") { olRef++; b.items.forEach((it) => cuerpo.push(new Paragraph({ numbering: { reference: "numeros", level: 0, instance: olRef }, alignment: AlignmentType.JUSTIFIED, spacing: { after: 100, line: 276 }, children: runs(it) }))); }
  else if (b.t === "fig") cuerpo.push(...figura(b));
  else if (b.t === "table") cuerpo.push(...tabla(b));
});

// ---------------------------------------------------------------- referencias (APA, orden alfabético)
const refs = Object.values(FUENTES).slice().sort((a, b) => a.localeCompare(b, "es"));
cuerpo.push(new Paragraph({ keepNext: true, spacing: { before: 360, after: 120 }, children: [new Bookmark({ id: "refs", children: [new TextRun({ text: "Referencias", bold: true, font: FONT, size: SZ })] })] }));
refs.forEach((r) => cuerpo.push(new Paragraph({ indent: { left: 720, hanging: 720 }, spacing: { after: 120 }, children: runs(r) })));

// ---------------------------------------------------------------- documento
const doc = new Document({
  creator: "Suricata Labs",
  title: "Análisis de la adopción de inteligencia artificial generativa en Colombia",
  footnotes,
  styles: { default: { document: { run: { font: FONT, size: SZ, color: "000000" } } } },
  numbering: { config: [
    { reference: "vinetas", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 260 } } } }] },
    { reference: "numeros", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 300 } } } }] },
  ] },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
    children: [...portada, ...indice, ...cuerpo],
  }],
});
Packer.toBuffer(doc).then((buf) => {
  const out = path.join(__dirname, "Informe_IA_Colombia_Suricata_Labs_2026.docx");
  fs.writeFileSync(out, buf); console.log("escrito", out, buf.length);
  // Parche: la librería pone un footnoteRef dentro de los separadores, que LibreOffice no acepta.
  require("child_process").execFileSync("python3", [path.join(__dirname, "parche_notas.py"), out], { stdio: "inherit" });
});
