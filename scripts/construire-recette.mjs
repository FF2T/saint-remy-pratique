// Fabrique dist/ : l'appli, plus le simulateur à la place de Claude.
import{cpSync,rmSync,readFileSync,writeFileSync}from'node:fs';
rmSync('dist',{recursive:true,force:true});cpSync('app','dist',{recursive:true});cpSync('recette/simulateur.js','dist/simulateur.js');
const h=readFileSync('app/index.html','utf8'),b='<script src="app.js"></script>';
if(!h.includes(b))throw Error('app.js introuvable dans index.html');
writeFileSync('dist/index.html',h.replace(b,'<script src="simulateur.js"></script>'+b).replace('<title>','<meta name="robots" content="noindex"><title>Recette : '));
console.log('dist/ est prêt.');
