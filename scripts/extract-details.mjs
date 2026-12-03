import fs from 'node:fs';
const dir='source-assets/original/';
const txt=fs.readFileSync(dir+'content.md','utf8').split(/\n## /).slice(1);
const out={};
for(const s of txt){
  const [page,...rest]=s.split('\n'); const body=rest.join('\n');
  const i=body.indexOf('support 24/7 time'), j=body.indexOf('EXTRA'); 
  const seg=body.slice(i+17, j>0?j:body.indexOf('Address: Deccan'));
  const html=fs.readFileSync(dir+'html/'+page,'utf8');
  const imgs=[...html.matchAll(/(?:src|data-imgbigurl)="\.?\/?(img\/(?:product|blog)[^"]+)"/g)].map(m=>m[1]);
  out[page]={text:seg.replace(/Share on\n?/g,'').trim(),imgs:[...new Set(imgs)]};
}
fs.writeFileSync(dir+'details.json',JSON.stringify(out,null,1));
