// Old .html addresses -> new pages. Writes public/.htaccess (Apache) and public/_redirects (Netlify/Cloudflare).
import fs from 'node:fs';
import { products, productPath } from '../src/data/products.ts';

const map = [['index.html', '/'], ['aboutus.html', '/our-story/'], ['contact.html', '/contact/'], ['powders.html', '/spices/powders/'], ['masalas.html', '/spices/masalas/'],
  ['paste.html', '/spices/pastes/'], ['pas.html', '/spices/pastes/'], ['allmixpowders.html', '/spices/blends/'], ['privacypolicy.html', '/privacy/'],
  ...products.flatMap((p) => (p.legacy ?? []).map((l) => [l, productPath(p)]))];
const esc = (s) => s.replace(/[.\\+*?()[\]{}^$|]/g, '\\$&').replace(/ /g, '\\ ');

fs.writeFileSync('public/_redirects', map.map(([a, b]) => `/${encodeURI(a)} ${b} 301`).join('\n') + '\n');
fs.writeFileSync('public/.htaccess', `Options -Indexes
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTPS} off [OR]
  RewriteCond %{HTTP_HOST} ^www\\. [NC]
  RewriteRule ^ https://redlandmasala.com%{REQUEST_URI} [L,R=301]
${map.map(([a, b]) => `  RewriteRule ^${esc(a)}$ ${b} [NC,L,R=301]`).join('\n')}
</IfModule>

<IfModule mod_brotli.c>
  AddOutputFilterByType BROTLI_COMPRESS text/html text/css text/plain application/javascript application/json image/svg+xml application/xml
</IfModule>
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css text/plain application/javascript application/json image/svg+xml application/xml
</IfModule>

AddType image/avif .avif
AddType font/woff2 .woff2
AddType application/manifest+json .webmanifest

<IfModule mod_headers.c>
  <If "%{REQUEST_URI} =~ m#^/(_astro|fonts)/#">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </If>
  <FilesMatch "\\.html$">
    Header set Cache-Control "public, max-age=300"
  </FilesMatch>
  Header always set Strict-Transport-Security "max-age=31536000"
  Header set X-Content-Type-Options "nosniff"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
  Header set Permissions-Policy "camera=(), microphone=(), geolocation=()"
  Header set Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://*.google-analytics.com https://www.googletagmanager.com; font-src 'self' data:; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://api.web3forms.com; frame-src https://www.youtube-nocookie.com; base-uri 'self'; form-action 'self' https://api.web3forms.com; frame-ancestors 'self'"
</IfModule>
`);
console.log(map.length, 'redirects');
