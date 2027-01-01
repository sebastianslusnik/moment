const $=id=>document.getElementById(id),C=window.MUSIC_CONFIG;
const node=(tag,text,cls)=>{const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x};
const btn=(label,action,cls='')=>{const b=node('button',label,cls);b.type='button';b.addEventListener('click',action);return b};
const blank=()=>({version:2,revision:0,artists:[],albums:[],tracks:[]});
function publicURL(key){return C.publicBase.replace(/\/$/,'')+'/'+key.split('/').map(encodeURIComponent).join('/')}
async function catalog(){const r=await fetch(publicURL(C.catalogKey)+'?v='+Date.now(),{cache:'no-store'});if(r.status===404)return blank();if(!r.ok)throw Error('Catalog could not be loaded (HTTP '+r.status+').');const d=await r.json();for(const k of ['artists','albums','tracks'])if(!Array.isArray(d[k]))throw Error('Invalid catalog');return d}
function art(key,cls='cover'){const box=node('div',undefined,cls);if(key){const image=document.createElement('img');image.src=publicURL(key);image.alt='Cover art';image.loading='lazy';box.append(image)}else box.textContent='♫';return box}
const clock=s=>Number.isFinite(s)?Math.floor(Math.max(0,s)/60)+':'+String(Math.floor(Math.max(0,s)%60)).padStart(2,'0'):'0:00';
