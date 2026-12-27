// Prépare site/publie.json à partir de deux exports de la base : node scripts/exporter-public.mjs infos.jsonl sorties.jsonl
// Sortent toutes les infos validées, avec leur badge, sauf celles marquées « Garder dans Claude » (pv).
import{readFileSync,writeFileSync}from'node:fs';
const [,,fi,fs]=process.argv,lire=f=>{const t=readFileSync(f,'utf8').trim();try{const j=JSON.parse(t);return Array.isArray(j)?j:j.documents??j.docs??[j]}catch{return t.split('\n').filter(l=>l.startsWith('{')).map(l=>JSON.parse(l)).filter(x=>x.id&&x.data)}};
const T=new Intl.DateTimeFormat('fr-CA',{timeZone:'Europe/Paris'}).format(new Date());
const garder=(o,k)=>Object.fromEntries(k.filter(c=>o[c]!==undefined&&o[c]!=='').map(c=>[c,o[c]]));
const PRIVE=/signal\.group|(?:\+33 ?|0)[67](?:[ .]?\d\d){4}|[\w.]+@[\w.]+/;
const sur=x=>{if(!PRIVE.test(JSON.stringify(x.data)))return true;console.log(`Écartée (mobile, mail ou lien de groupe) : ${x.id}`);return false};
const RUB=r=>({'Réseaux':'Services','Bonnes adresses':'Commerces'})[r]||r;
const tri=(a,b)=>a.id<b.id?-1:1;
const infos=lire(fi).filter(x=>!x.data.pv&&!x.data.off&&(!x.data.f||x.data.f>=T)&&sur(x)).map(x=>({id:x.id,...garder({...x.data,r:RUB(x.data.r)},['r','t','l','d','f','s','u','b','a'])})).sort(tri);
const sorties=lire(fs).filter(x=>!x.data.off&&(x.data.f||x.data.d)>=T&&sur(x)).map(x=>({id:x.id,...garder(x.data,['d','f','h','t','l','v','k','n','s','u'])})).sort(tri);
if(!infos.length)throw Error('Export vide : rien n\'est écrit.');
const t=JSON.stringify({infos,sorties});
if(PRIVE.test(t))throw Error('Lien de groupe, mobile ou adresse mail : rien n\'est écrit.');
let av='';try{const{infos,sorties}=JSON.parse(readFileSync('site/publie.json','utf8'));av=JSON.stringify({infos,sorties})}catch{}
if(av===t){console.log('Inchangé');process.exit(0)}
writeFileSync('site/publie.json',JSON.stringify({maj:T,infos,sorties},null,1)+'\n');
console.log(`${infos.length} infos, ${sorties.length} sorties.`);
