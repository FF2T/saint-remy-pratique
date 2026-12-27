// Bloque un envoi qui contiendrait une clé, un lien de groupe Signal ou un numéro de mobile.
import{execSync}from'node:child_process';import{readFileSync}from'node:fs';
const R=[[/sk-ant-[\w-]{8,}/,'clé Claude'],[/gh[pousr]_\w{20,}/,'jeton GitHub'],[/signal\.group\/#[\w-]{20,}/,'lien de groupe Signal'],[/(?:\+33 ?|0)[67](?:[ .]?\d\d){4}/,'numéro de mobile'],[/-----BEGIN [A-Z ]*PRIVATE KEY/,'clé privée']];
const L=execSync('git ls-files -co --exclude-standard',{encoding:'utf8'}).split('\n').filter(f=>f&&!/\.(png|jpe?g|zip)$/.test(f));let k=0;
for(const f of L){let t;try{t=readFileSync(f,'utf8')}catch{continue}for(const[r,n]of R)if(r.test(t)){console.error(`${f} : ${n}`);k=1}}
if(k){console.error('Envoi bloqué.');process.exit(1)}console.log('Aucun secret trouvé.');
