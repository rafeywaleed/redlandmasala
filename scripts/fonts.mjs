import fs from 'node:fs/promises';
const css = await (await fetch('https://api.fontshare.com/v2/css?f[]=zodiak@1&f[]=ranade@400,500,700&display=swap',{headers:{'user-agent':'Mozilla/5.0 Chrome/130'}})).text();
for (const block of css.split('@font-face').slice(1)) {
  const fam = /font-family:\s*'([^']+)'/.exec(block)[1];
  const weight = /font-weight:\s*([\d ]+);/.exec(block)[1].trim();
  const style = /font-style:\s*(\w+)/.exec(block)[1];
  const url = /url\('([^']+\.woff2)'\)/.exec(block)[1];
  if (style !== 'normal') continue;
  const name = `${fam.toLowerCase()}-${weight.replace(' ','-')}.woff2`;
  const buf = Buffer.from(await (await fetch('https:'+url)).arrayBuffer());
  await fs.writeFile('public/fonts/'+name, buf);
  console.log(name, buf.length);
}
