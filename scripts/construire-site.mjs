// Fabrique dist-site/ : la page publique, en lecture seule.
import{cpSync,rmSync,readFileSync,writeFileSync}from'node:fs';
const D='dist-site';rmSync(D,{recursive:true,force:true});cpSync('app',D,{recursive:true});cpSync('site',D,{recursive:true});
const P=JSON.parse(readFileSync('site/publie.json','utf8'));
const maj=new Intl.DateTimeFormat('fr-FR',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(P.maj));
const change=(t,L)=>L.reduce((t,[a,b])=>{const n=t.replace(a,()=>b);if(n===t)throw Error('Texte introuvable : '+a);return n},t);
const url='https://ff2t.github.io/saint-remy-pratique/',desc='Transports, déchets, services et sorties à Saint-Rémy-lès-Chevreuse, rangés par sujet.';
writeFileSync(D+'/index.html',change(readFileSync('app/index.html','utf8'),[
 [/<meta name="claude:search"[^>]*>/,`<meta name="description" content="${desc}"><meta name="robots" content="noindex"><meta property="og:title" content="Saint-Rémy pratique"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:type" content="website">`],
 [/<link href="https:\/\/fonts[^>]*>/,'<link rel="stylesheet" href="polices/polices.css">'],
 ['</head>','<style>#il .inf>.row:last-child{display:none}</style></head>'],
 ["Ce qui se dit en ville, rangé par sujet.",`Les infos de la ville, rangées par sujet. Site d'habitants, sans lien avec la mairie. Mis à jour le ${maj}.`],
 ['Démo personnelle, sans lien avec la mairie.','Site personnel, sans lien avec la mairie.'],
 ['les sites publics, les affiches et le groupe des habitants, sans aucun nom.','les sites publics et les affiches.'],
 [/<p id="fr"[^>]*>.*?<\/p>/,`<p id="fr" style="margin-top:12px">Dernière mise à jour : ${maj}.</p>`],
 [/<script type="module">[\s\S]*?<\/script>/,''],
 ['<script src="app.js"></script>','<script src="lecture.js"></script><script src="app.js"></script>']]));
const app=readFileSync('app/app.js','utf8'),R=/const R=(\[.*?\]);/.exec(app)[1],ici=[...R.matchAll(/'([^']+)'/g)].map(m=>m[1]).filter(r=>P.infos.some(i=>i.r===r));
writeFileSync(D+'/app.js',change(app,[
 [/const R=\[.*?\];/,'const R='+JSON.stringify(ici)+';'],
 [" Pose la question dans Signal. La réponse sera rangée ici.",''],
 ['Copier pour Signal','Copier'],['Copié. Colle-le dans Signal.','Copié.']]));
console.log(D+'/ est prêt.');
