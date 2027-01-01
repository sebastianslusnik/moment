// Frontend-only visual enhancement for Music Lab Player v4.
// Prefer vibrant pixels from the artwork rather than a grey average.
let v5Request=0;
setAmbient=async function(key){
  const ticket=++v5Request;
  let color=[110,27,74];
  if(key){
    try{
      const image=new Image();image.crossOrigin='anonymous';image.src=publicURL(key);await image.decode();
      const canvas=document.createElement('canvas');canvas.width=canvas.height=64;
      const context=canvas.getContext('2d',{willReadFrequently:true});context.drawImage(image,0,0,64,64);
      const pixels=context.getImageData(0,0,64,64).data;
      let buckets=new Map();
      for(let i=0;i<pixels.length;i+=16){
        const r=pixels[i],g=pixels[i+1],b=pixels[i+2];
        const max=Math.max(r,g,b),min=Math.min(r,g,b),delta=max-min;
        if(pixels[i+3]<200||max<35||max>245||delta<22)continue;
        const h=rgbHue(r,g,b),bucket=Math.floor(h/18);
        const warmAccent=(h>=285||h<=20)?2.4:1;
        const weight=Math.pow(delta/255,2.1)*(0.45+max/510)*warmAccent;
        const prev=buckets.get(bucket)||{weight:0,r:0,g:0,b:0};
        prev.weight+=weight;prev.r+=r*weight;prev.g+=g*weight;prev.b+=b*weight;buckets.set(bucket,prev);
      }
      let best=[...buckets.values()].sort((a,b)=>b.weight-a.weight)[0];
      if(best){
        let r=best.r/best.weight,g=best.g/best.weight,b=best.b/best.weight;
        let mid=(r+g+b)/3;
        // Intensify the selected hue while retaining dark-mode contrast.
        color=[r,g,b].map(v=>Math.round(Math.min(205,Math.max(15,mid+(v-mid)*1.7))));
      }
    }catch(error){console.info('R2 kép színmintavétel nem érhető el; alap szín használatban.',error)}
  }
  if(ticket!==v5Request)return;
  const root=document.documentElement;
  ['--r','--g','--b'].forEach((name,i)=>root.style.setProperty(name,color[i]));
};
function rgbHue(r,g,b){r/=255;g/=255;b/=255;let mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(!d)return 0;let h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;return (h*60+360)%360}
// Retain navigation without the old fixed top toolbar.
const oldRender=render;
render=function(){oldRender();if(screen.type==='album'||screen.type==='playing'){
  const back=document.createElement('button');back.type='button';back.className='inlineBack';back.textContent='‹';back.setAttribute('aria-label','Vissza');
  back.onclick=()=>{if(screen.type==='playing')go(previousScreen);else go({type:'artist',id:album(screen.id)?.artistId})};
  view.prepend(back);
}};
// The initial page was already rendered asynchronously by player.js;
// later navigation uses the enhanced renderer.
