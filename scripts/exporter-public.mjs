// Prépare site/publie.json à partir de deux exports de la base : node scripts/exporter-public.mjs infos.jsonl sorties.jsonl
// Seules les infos au badge « Officiel » sortent. Ce qui vient des habitants reste dans Claude.
import{readFileSync,writeFileSync}from'node:fs';
const [,,fi,fs]=process.argv,lire=f=>{const t=readFileSync(f,'utf8').trim();try{const j=JSON.parse(t);return Array.isArray(j)?j:j.documents??j.docs??[j]}catch{return t.split('\n').filter(l=>l.startsWith('{')).map(l=>JSON.parse(l)).filter(x=>x.id&&x.data)}};
const T=new Intl.DateTimeFormat('fr-CA',{timeZone:'Europe/Paris'}).format(new Date());
const garder=(o,k)=>Object.fromEntries(k.filter(c=>o[c]!==undefined&&o[c]!=='').map(c=>[c,o[c]]));
const tri=(a,b)=>a.id<b.id?-1:1;
const infos=lire(fi).filter(x=>x.data.b==='o'&&!x.data.off&&(!x.data.f||x.data.f>=T)).map(x=>({id:x.id,...garder(x.data,['r','t','l','d','f','s','u','b','a'])})).sort(tri);
const sorties=lire(fs).filter(x=>!x.data.off&&(x.data.f||x.data.d)>=T).map(x=>({id:x.id,...garder(x.data,['d','f','h','t','l','v','k','n','s','u'])})).sort(tri);
if(!infos.length)throw Error('Export vide : rien n\'est écrit.');
const t=JSON.stringify({infos,sorties});
if(/signal\.group|(?:\+33 ?|0)[67](?:[ .]?\d\d){4}|[\w.]+@[\w.]+/.test(t))throw Error('Lien de groupe, mobile ou adresse mail : rien n\'est écrit.');
let av='';try{const{infos,sorties}=JSON.parse(readFileSync('site/publie.json','utf8'));av=JSON.stringify({infos,sorties})}catch{}
if(av===t){console.log('Inchangé');process.exit(0)}
writeFileSync('site/publie.json',JSON.stringify({maj:T,infos,sorties},null,1)+'\n');
console.log(`${infos.length} infos officielles, ${sorties.length} sorties.`);
