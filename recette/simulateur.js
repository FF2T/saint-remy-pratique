// Remplace Claude et la base partagée pendant la recette. Données fictives, gardées en mémoire.
{
const jour=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const lecteur=new URLSearchParams(location.search).has('lecteur');
const S={
 infos:{
  bus:{r:'Transports',t:'Ligne de bus déviée (fictif)',l:['Arrêt Mairie non desservi.','Reporte-toi sur l\'arrêt Lac.'],d:jour(-1),f:jour(5),s:'Transporteur',u:'https://example.org/',b:'o',a:1},
  bacs:{r:'Déchets',t:'Bacs jaunes en retard (fictif)',l:['Passage prévu demain matin.'],d:jour(0),f:jour(2),s:'Habitants',u:'',b:'h',a:0},
  boulanger:{r:'Commerces',t:'Boulangerie fermée (fictif)',l:['Réouverture mardi à 7 h 30.'],d:jour(-2),f:jour(3),s:'Habitant',u:'',b:'c',a:0},
  mairie:{r:'Services',t:'Horaires du guichet (fictif)',l:['Lundi à vendredi : 9 h à 12 h.'],d:jour(-20),f:'',s:'Site officiel',u:'https://example.org/',b:'o',a:0},
  vieille:{r:'Écoles',t:'Info ancienne sans date de fin (fictif)',l:['Doit repasser en « À confirmer ».'],d:jour(-60),f:'',s:'Habitants',u:'',b:'h',a:0},
  finie:{r:'Services',t:'Info expirée, ne doit pas apparaître',l:['Invisible.'],d:jour(-30),f:jour(-1),s:'Test',u:'',b:'o',a:0}},
 sorties:{
  expo:{d:jour(-5),f:jour(10),h:'',t:'Exposition de photos (fictif)',l:'Salle du Lac',v:'Saint-Rémy',k:'g',n:'Entrée libre.',s:'Affiche',u:''},
  conte:{d:jour(3),f:'',h:'10 h 30',t:'Contes pour enfants (fictif)',l:'Bibliothèque',v:'Saint-Rémy',k:'ge',n:'',s:'Affiche',u:''},
  concert:{d:jour(6),f:'',h:'20 h à 22 h',t:'Concert (fictif)',l:'Église',v:'Chevreuse',k:'',n:'10 €.',s:'Affiche',u:'https://example.org/'}},
 attente:lecteur?{}:{'acces-relecteur':{repere:true}},
 config:{signal:{lien:''},copie:{tache:'tache-fictive'}}};
const mcp={callTool:async(s,o,a)=>{(window.copies??=[]).push([s,o,a.trigger_id]);return{payload:{}}}};
const abonnes=[],doc=(id,o)=>({id,exists:!!o,data:()=>Object.freeze({...o})}),prevenir=()=>abonnes.forEach(f=>f());
const suivre=f=>{abonnes.push(f);setTimeout(f)};
const ecrire=f=>async o=>{if(lecteur)throw Error('refusé');f(o);prevenir()};
const db={
 collection:c=>({onSnapshot:f=>suivre(()=>f({docs:Object.entries(S[c]).map(([i,o])=>doc(i,o))}))}),
 doc:p=>{const[c,i]=p.split('/');return{set:ecrire(o=>S[c][i]=o),update:ecrire(o=>S[c][i]={...S[c][i],...o}),delete:ecrire(()=>delete S[c][i]),onSnapshot:f=>suivre(()=>f(doc(i,S[c][i])))}}};
const sample={json:async(q,o)=>o?.images&&/"lignes"/.test(q)?{rubrique:'Commerces',titre:'Horaires de la boulangerie (fictif)',lignes:['Mardi à samedi : 7 h à 19 h.','Fermée le lundi.'],jusquau:'',source:'Affichage de la boulangerie'}:o?.images?{titre:'Affiche lue (fictif)',date:jour(8),heure:'18 h',lieu:'Salle du Lac',ville:'Saint-Rémy',note:'Réponse simulée.',gratuit:true,enfants:false}:[{rubrique:'Déchets',titre:'Tri simulé (fictif)',texte:'Le vrai tri se teste dans Claude.',jusquau:jour(2),confirmer:true}]};
window.claude={use:async n=>({db,sample,mcp})[n]??null};
}
