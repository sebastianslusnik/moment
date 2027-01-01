const $=id=>document.getElementById(id),C=window.MUSIC_CONFIG;
const node=(tag,text,cls)=>{let x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x};
const button=(label,fn,cls)=>{let x=node('button',label,cls);x.type='button';x.onclick=fn;return x};
const empty=()=>({version:2,revision:0,artists:[],albums:[],tracks:[]});
const newID=()=>crypto.randomUUID();
function publicURL(key){return C.publicBase.replace(/\/$/,'')+'/'+key.split('/').map(encodeURIComponent).join('/')}
async function load(){let r=await fetch(publicURL(C.catalogKey)+'?v='+Date.now(),{cache:'no-store'});if(r.status===404)return empty();if(!r.ok)throw Error('Katalógus HTTP '+r.status);let d=await r.json();for(let k of ['artists','albums','tracks'])if(!Array.isArray(d[k]))throw Error('Hibás katalógus: '+k);return d}
const img=(key,cls='cover')=>{let x=node('div',undefined,cls);if(key){let i=document.createElement('img');i.src=publicURL(key);i.alt='Borítókép';i.loading='lazy';x.append(i)}else x.textContent='♫';return x};
