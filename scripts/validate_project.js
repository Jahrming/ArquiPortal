const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = process.cwd();
const indexPath = path.join(root, "index.html");
const docsPath = path.join(root, "docs", "ENTREGA.md");
const pdfPath = path.join(root, "docs", "ArquiPortal-Entrega.pdf");
const logoPath = path.join(root, "assets", "logo-udi-generico.svg");

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

const html = fs.readFileSync(indexPath, "utf8");

["inicio", "archimate", "mapa-ti", "analisis", "conclusiones"].forEach((id) => {
  assert(html.includes(`id="${id}"`), `Falta la seccion #${id}`);
});

[
  "TechCorp S.A.S.",
  "Ctrl+K",
  "TOGAF ADM",
  "ArchiMate",
  "Zero Trust",
  "ArquiPortal-Entrega.pdf",
].forEach((token) => {
  assert(html.includes(token), `Falta contenido esperado: ${token}`);
});

const scriptMatches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert(scriptMatches.length > 0, "No se encontro bloque <script> en index.html");

scriptMatches.forEach((match, index) => {
  try {
    new vm.Script(match[1], { filename: `index.inline.${index}.js` });
  } catch (error) {
    throw new Error(`Error de sintaxis en script inline ${index}: ${error.message}`);
  }
});

[docsPath, pdfPath, logoPath].forEach((filePath) => {
  assert(fs.existsSync(filePath), `No existe el archivo requerido: ${path.relative(root, filePath)}`);
});

const pdfHeader = fs.readFileSync(pdfPath).subarray(0, 8).toString("utf8");
assert(pdfHeader.startsWith("%PDF-1."), "El PDF no parece valido");

console.log("Validacion completada: estructura, contenido y sintaxis basica OK.");
