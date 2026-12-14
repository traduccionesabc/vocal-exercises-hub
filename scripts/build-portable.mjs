import fs from 'fs';
import path from 'path';

const root = process.cwd();
const tmpDir = path.join(root, '.portable-tmp');
const outDir = path.join(root, 'portable');
const outFile = path.join(outDir, 'vocalhub.html');

const jsPath = path.join(tmpDir, 'bundle.js');
const cssPath = path.join(tmpDir, 'bundle.css');
const iconPath = path.join(root, 'public', 'icon.svg');

const jsCode = fs.readFileSync(jsPath, 'utf8').replace(/<\/script>/gi, '<\\/script>');
const cssCode = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, 'utf8') : '';
const iconSvg = fs.existsSync(iconPath) ? fs.readFileSync(iconPath, 'utf8') : '';
const iconDataUri = iconSvg
  ? `data:image/svg+xml;base64,${Buffer.from(iconSvg).toString('base64')}`
  : '';

const html = `<!doctype html>
<html lang="es" data-theme="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>VocalHub — Biblioteca Multi-Canal de Ejercicios de Canto (Portable)</title>
    <meta name="theme-color" content="#121110" />
    ${iconDataUri ? `<link rel="icon" type="image/svg+xml" href="${iconDataUri}" />` : ''}
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <style>${cssCode}</style>
  </head>
  <body>
    <div id="root"></div>
    <script>${jsCode}</script>
  </body>
</html>
`;

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, html, 'utf8');
fs.rmSync(tmpDir, { recursive: true, force: true });

const kb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log(`Portable single-file HTML generated: ${outFile} (${kb} KB)`);
