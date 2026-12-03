// Gera os ícones (logo rosa no fundo escuro) e a imagem de compartilhamento og.png a partir de HTML, com o Playwright.
// Uso: node scripts/imagens.cjs  (precisa do Playwright instalado em ../templates)
const { chromium } = require("../../templates/node_modules/@playwright/test");
const fs = require("fs"); const path = require("path");
const pub = path.join(__dirname, "../public");
const logo = fs.readFileSync(path.join(__dirname, "../src/components/Logo.astro"), "utf8").match(/<svg[\s\S]*<\/svg>/)[0]
  .replace(/class=\{[^}]*\}/, "").replace(/aria-label=\{[^}]*\}/, "");
const fonte = path.join(__dirname, "../node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2");
const css = `@font-face{font-family:O;src:url(file://${fonte})}*{margin:0}body{background:#09090b;color:#fafafa;font-family:O}svg{color:#f089d9}`;
(async () => {
  const b = await chromium.launch();
  for (const [n, s] of [["apple-touch-icon.png", 180], ["icon-192.png", 192], ["icon-512.png", 512], ["logo.png", 512]]) {
    const p = await b.newPage({ viewport: { width: s, height: s } });
    await p.setContent(`<style>${css}body{display:grid;place-items:center;height:100vh}svg{width:72%}</style>${logo}`);
    await p.screenshot({ path: path.join(pub, n) }); await p.close();
  }
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.setContent(`<style>${css}
    body{height:630px;padding:72px 80px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;
      background:radial-gradient(900px 420px at 50% 125%,rgba(240,137,217,.35),transparent 65%),radial-gradient(1px 1px at 20% 30%,#fff8,transparent),radial-gradient(1.5px 1.5px at 70% 18%,#fffa,transparent),radial-gradient(1px 1px at 86% 60%,#fff7,transparent),radial-gradient(1px 1px at 42% 12%,#fff9,transparent),#09090b}
    svg{width:200px}h1{font-size:76px;line-height:1.02;font-weight:600;letter-spacing:-.035em;max-width:900px}h1 span{color:#f089d9}
    p{font-size:30px;color:#a1a1aa}</style>${logo}<h1>Sites para negócios de <span>Castanhal</span> e região</h1><p>Sites · Cardápios digitais · Sistemas · navelabz.com.br</p>`);
  await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(pub, "og.png") });
  await b.close();
  console.log("ícones e og.png gerados");
})();
