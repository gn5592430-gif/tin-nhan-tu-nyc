import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const htmlPath = path.join(root, 'www', 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

// Replace remote Tailwind and Three.js dependencies with local bundled files.
html = html.replace(/\s*<script[^>]+src=["']https:\/\/cdn\.tailwindcss\.com\/3\.4\.17["'][^>]*><\/script>/i, '');
html = html.replace(/\s*<script[^>]+src=["']https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/three\.js\/r128\/three\.min\.js["'][^>]*><\/script>/i,
  '\n  <script src="./vendor/three.min.js"></script>');
html = html.replace(/\s*<link[^>]+fonts\.googleapis\.com[^>]*>/i, '');
if (!html.includes('./tailwind.css')) {
  html = html.replace('</head>', '  <link rel="stylesheet" href="./tailwind.css">\n</head>');
}
fs.writeFileSync(htmlPath, html, 'utf8');

fs.mkdirSync(path.join(root, 'www', 'vendor'), { recursive: true });
const threeSource = path.join(root, 'node_modules', 'three', 'build', 'three.min.js');
if (!fs.existsSync(threeSource)) throw new Error('Không tìm thấy Three.js. Hãy chạy npm install trước.');
fs.copyFileSync(threeSource, path.join(root, 'www', 'vendor', 'three.min.js'));

execFileSync(process.platform === 'win32' ? 'npx.cmd' : 'npx', [
  'tailwindcss', '-i', 'src-tailwind.css', '-o', 'www/tailwind.css', '--minify'
], { stdio: 'inherit' });
console.log('Đã chuẩn bị tài nguyên web offline (Tailwind + Three.js).');
