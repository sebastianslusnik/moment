// Music Lab v6: faithful artwork color, dark art stays dark, home stays charcoal.
let v6Request=0;
setAmbient=async function(key){
  const ticket=++v6Request;
  let result=[23,24,28]; // elegant near-black default, never pink fallback
  if(key){
    try{
      const image=new Image();image.crossOrigin='anonymous';image.src=publicURL(key);await image.decode();
      const canvas=document.createElement('canvas');canvas.width=canvas.height=64;
      const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0,64,64);
      const pixels=ctx.getImageData(0,0,64,64).data;
      let all=[0,0,0,0],colors=[],satWeight=0,brightness=0;
      for(let i=0;i<pixels.length;i+=4){
        const alpha=pixels[i+3]/255;if(alpha<.5)continue;
        const r=pixels[i],g=pixels[i+1],b=pixels[i+2];
        const max=Math.max(r,g,b),min=Math.min(r,g,b),sat=max-min;
        all[0]+=r*alpha;all[1]+=g*alpha;all[2]+=b*alpha;all[3]+=alpha;
        brightness+=((r+g+b)/3)*alpha;satWeight+=sat*alpha;
        // Select visible saturated areas, but never amplify their original saturation.
        if(max>20&&max<245&&sat>28)colors.push({r,g,b,sat,weight:alpha*(.35+sat/255)});
      }
      if(all[3]){
        const mean=all.slice(0,3).map(v=>v/all[3]);
        const avgSat=satWeight/all[3],avgBright=brightness/all[3];
        if(avgSat<24){
          // Monochrome artwork: charcoal matching its actual brightness.
          const shade=Math.round(Math.max(16,Math.min(57,avgBright*.62)));
          result=[shade,shade,shade+1];
        }else{
          // Average only the naturally colored pixels. No hue favoritism or saturation boost.
          let sum=[0,0,0,0];
          for(const p of colors){sum[0]+=p.r*p.weight;sum[1]+=p.g*p.weight;sum[2]+=p.b*p.weight;sum[3]+=p.weight}
          let dominant=sum[3]?sum.slice(0,3).map(v=>v/sum[3]):mean;
          // Blend with the actual average so small accent pixels do not dominate.
          let mix=Math.min(.5,avgSat/180);
          result=mean.map((v,i)=>Math.round(Math.min(165,Math.max(15,v*(1-mix)+dominant[i]*mix))));
        }
      }
    }catch(error){console.info('Színmintavétel sikertelen, semleges háttér.',error)}
  }
  if(ticket!==v6Request)return;
  for(let i=0;i<3;i++)document.documentElement.style.setProperty(['--r','--g','--b'][i],result[i]);
};
// Keep the v5 no-toolbar navigation behavior, with an inline back button on album/player.
const v6Render=render;
render=function(){v6Render();if(screen.type==='album'||screen.type==='playing'){
 const back=document.createElement('button');back.type='button';back.className='inlineBack';back.textContent='‹';back.setAttribute('aria-label','Vissza');
 back.onclick=()=>screen.type==='playing'?go(previousScreen):go({type:'artist',id:album(screen.id)?.artistId});
 view.prepend(back);
}};
