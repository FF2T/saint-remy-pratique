// Site public : remplace la base de Claude par une copie en lecture seule (publie.json).
{
const lu=fetch('publie.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error(r.status);return r.json()});
const doc=(id,o)=>({id,exists:!!o,data:()=>o});
const non=async()=>{throw Error('lecture seule')};
const db={
 collection:c=>({onSnapshot:(f,ko)=>{lu.then(d=>f({docs:(d[c]||[]).map(({id,...o})=>doc(id,o))})).catch(e=>ko?.(e))}}),
 doc:()=>({set:non,update:non,delete:non,onSnapshot:f=>{setTimeout(()=>f(doc('x',null)))}})};
const downloads={save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}};
window.claude={use:async n=>({db,downloads})[n]??null};
}
