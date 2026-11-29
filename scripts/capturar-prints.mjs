// Refaz os prints das lojas de demonstração usados na seção
// "Seu próprio cardápio digital" (public/demo/*.webp).
//
// Como usar (na pasta do projeto, com o Google Chrome instalado):
//   npm install --no-save playwright     (não altera o package.json)
//   node scripts/capturar-prints.mjs
//
// Depois, ABRA as imagens geradas e confira: loja aberta, sem imagem quebrada,
// sem esqueleto de carregamento, sem tutorial e sem aviso de instalar app.
// O script também avisa no terminal se encontrar algum desses problemas.

import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const STORES = [
  { slug: "demo-hamburgueria", file: "hamburgueria.webp" },
  { slug: "demo-pizzaria", file: "pizzaria.webp" },
];
const BASE_URL = "https://www.alo-delivery.com.br";
const OUT_DIR = path.resolve("public/demo");
const MAX_BYTES = 150 * 1024;

const browser = await chromium.launch({ channel: "chrome" }); // usa o Chrome já instalado
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  locale: "pt-BR",
  colorScheme: "light",
  reducedMotion: "reduce",
});
// O tutorial do cliente fica como "já dispensado" (na demo ele já não abre sozinho).
await context.addInitScript(() => {
  try {
    localStorage.setItem("tutorial-cliente", "dismissed");
  } catch {}
});

mkdirSync(OUT_DIR, { recursive: true });

for (const store of STORES) {
  const page = await context.newPage();
  await page.goto(`${BASE_URL}/${store.slug}?demo=1`, { waitUntil: "networkidle" });
  // Função usada nas verificações abaixo: imagens dentro da área do print.
  await page.evaluate(() => {
    window.visibleImages = () =>
      [...document.images].filter((img) => {
        const box = img.getBoundingClientRect();
        return box.width > 0 && box.top < innerHeight && box.bottom > 0;
      });
  });

  // Sem animações nem transições na hora da foto.
  await page.addStyleTag({
    content: "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}",
  });
  // Espera as imagens que aparecem no print (logo, banner, produtos) carregarem.
  // As de baixo da página só carregam ao rolar, então ficam de fora.
  await page.waitForFunction(
    () => visibleImages().every((img) => img.complete && img.naturalWidth > 0),
    null,
    { timeout: 20000 }
  );
  await page.waitForTimeout(1500);

  const problems = await page.evaluate(() => {
    const text = document.body.innerText;
    const found = [];
    if (/\bFechad[oa]\b/i.test(text)) found.push('texto "Fechado"');
    if (/instalar/i.test(text)) found.push("aviso de instalar app");
    if (/Como pedir\?/i.test(text) && document.querySelector("[role=dialog]")) found.push("tutorial aberto");
    if (visibleImages().some((img) => img.naturalWidth === 0)) found.push("imagem quebrada");
    if (document.querySelector("[class*=skeleton], [class*=animate-pulse]")) found.push("esqueleto de carregamento");
    return found;
  });

  const png = await page.screenshot({ type: "png" }); // só a viewport: 780 x 1688
  const webp = await toWebp(page, png);
  writeFileSync(path.join(OUT_DIR, store.file), webp);

  const kb = (webp.length / 1024).toFixed(0);
  console.log(`${store.file}: ${kb} KB${problems.length ? `  ⚠ confira: ${problems.join(", ")}` : "  ok"}`);
  await page.close();
}

await browser.close();

// Converte para WebP no próprio Chrome (canvas), sem biblioteca extra.
// Começa na qualidade 0.8 e só baixa se passar do limite de tamanho.
async function toWebp(page, png) {
  const base64 = png.toString("base64");
  for (const quality of [0.8, 0.75, 0.7, 0.65, 0.6]) {
    const dataUrl = await page.evaluate(
      async ({ base64, quality }) => {
        const img = new Image();
        img.src = `data:image/png;base64,${base64}`;
        await img.decode();
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        canvas.getContext("2d").drawImage(img, 0, 0);
        return canvas.toDataURL("image/webp", quality);
      },
      { base64, quality }
    );
    const buffer = Buffer.from(dataUrl.split(",")[1], "base64");
    if (buffer.length <= MAX_BYTES || quality === 0.6) return buffer;
  }
}
