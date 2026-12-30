"use strict";
const one = q=>document.querySelector(q), all=q=>Array.from(document.querySelectorAll(q));
const scene=one('#space'), twin=one('#duo'), run=one('#run'), scrub=one('#scrub');
const colors=['#59d5ff','#ffb454'];
const sprites=['blue','amber'].map(n=>{let im=new Image(); im.src='./'+n+'.png'; return im});
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let mode='hit',frame=470,playing=!reduce, last=performance.now(),visible=true;
function dot(ctx,x,y,r,c){ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fillStyle=c;ctx.fill()}
function glow(ctx,x,y,r,c,a=1){
 ctx.save();ctx.translate(x,y);ctx.scale(1,a);const g=ctx.createRadialGradient(0,0,0,0,0,r);
 g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');ctx.fillStyle=g;ctx.fillRect(-r,-r,2*r,2*r);ctx.restore();
}
function line(ctx,x,y,u,v,c,width=1){
 ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.strokeStyle=c;ctx.lineWidth=width;ctx.stroke();
}
function plot(ctx,type,k,small=false){
 const W=672,H=small?230:470,z=small?91:144,r=.45*z,oy=small?125:235,ox=small?407:462;
 const pt=([x,y,d])=>[ox+x*z,oy+z*((y-.3354)*.766044-(d-10.55)*.642788)];
 ctx.save();ctx.beginPath();ctx.rect(0,0,W,H);ctx.clip();
 if(!small){
  glow(ctx,393,265,323,'#337ac635',.68);
  for(let j=-19;j<=19;j++)line(ctx,375+j*24,80,357+j*88,435,'#aad9ff27',.8);
  for(let j=0;j<14;j++){let h=82+j*12+j*j*1.24;line(ctx,0,h,W,h,'#a4cffa2b',.8)}
  ctx.globalCompositeOperation='destination-in';
  const mask=ctx.createRadialGradient(336,238,80,336,238,332);
  mask.addColorStop(0,'#fff');mask.addColorStop(1,'#fff0');
  ctx.save();ctx.translate(336,238);ctx.scale(1,.63);ctx.translate(-336,-238);
  ctx.fillStyle=mask;ctx.fillRect(0,-250,672,980);ctx.restore();ctx.globalCompositeOperation='source-over';
 }
 const drawTrack=(tr,a,b,c,weight)=>{
  ctx.strokeStyle=c;ctx.lineWidth=weight;ctx.beginPath();ctx.moveTo(...pt(tr[a]));
  for(let j=a+1;j<b;j+=5)ctx.lineTo(...pt(tr[j]));ctx.lineTo(...pt(tr[b]));ctx.stroke()
 };
 ['b','a'].forEach((m,i)=>{
  const tr=paths3D[type][m],color=colors[i]; const [x,y]=pt(tr[k]);
  if(!small){
    glow(ctx,x,y+r*1.25,r*1.65,color+'68',.18);glow(ctx,x,y+r*1.23,r*1.2,'#020816ef',.19);
    line(ctx,x,y,x,y+r*1.19,color+'55');ctx.strokeStyle=color+'68';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,y+r*1.23,r*.88,r*.19,0,0,Math.PI*2);ctx.stroke();
  }
  ctx.save();ctx.setLineDash([5,7]);drawTrack(tr,k,840,color+'aa',1.6);ctx.restore();
  drawTrack(tr,0,k,color+'18',17);drawTrack(tr,0,k,color+'45',5);drawTrack(tr,0,k,color,1.85);
  for(let i=0;i<=k;i+=60)dot(ctx,...pt(tr[i]),i%120?2:3.7,color);
  if(!small&&i===1){
   for(let j=0;j<=k-140;j+=120){const [a,b]=pt(tr[j]);ctx.beginPath();ctx.strokeStyle=color+'28';ctx.lineWidth=1;ctx.arc(a,b,r,0,2*Math.PI);ctx.stroke()}
  }
  glow(ctx,x,y,r*1.63,color+'70');const im=sprites[i];
  if(im.naturalWidth)ctx.drawImage(im,x-r,y-r,2*r,2*r);else dot(ctx,x,y,r,color);
 });
 if(!small){
  ctx.font='500 14px ui-monospace, monospace';ctx.fillStyle='#aacce2';ctx.textAlign='left';
  ctx.fillText('3D REPLAY',64,40);ctx.textAlign='right';ctx.fillText('t = '+signed(k),610,40);
  line(ctx,64,404,610,404,'#95bcd660');
  for(let j=0;j<8;j++){
   const x=64+j*78;dot(ctx,x,404,3.5,j<=3?'#b6cfe7':'#66ead2');
   ctx.fillStyle=j<=3?'#bdd4ed':'#76e6d0';ctx.font='14px ui-monospace, monospace';ctx.textAlign='center';ctx.fillText((j>3?'+':'')+(j-3),x,431);
  }
  const cur=64+k*.65;dot(ctx,cur,404,10,'#ffffff40');dot(ctx,cur,404,5.5,'#fff');
 }else{
  ctx.textAlign='left';ctx.font='550 25px Helvetica, sans-serif';ctx.fillStyle=type==='hit'?'#ffb45f':'#66ead2';ctx.fillText(type==='hit'?'Contact':'Near miss',15,32);
  ctx.textAlign='right';ctx.font='20px monospace';ctx.fillStyle='#c7d8e9';ctx.fillText(type==='hit'?'Δz = 0.00':'Δz = +0.12',652,32);
 }
 ctx.restore()
}
function signed(k){return(k>=360?'+':'')+(k/120-3).toFixed(2)}
function paint(){
 let ctx=scene.getContext('2d');ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,672,470);
 plot(ctx,mode,Math.min(840,Math.floor(frame)))
}
function compare(){
 let ctx=twin.getContext('2d');ctx.setTransform(1140/672,0,0,850/500,0,0);ctx.clearRect(0,0,672,500);
 plot(ctx,'hit',+scrub.value,true);line(ctx,15,250,652,250,'#ffffff44');ctx.translate(0,270);
 plot(ctx,'miss',+scrub.value,true);one('#time').value=signed(+scrub.value)
}
function updateRun(){
 run.setAttribute('aria-label',playing?'Pause simulation':'Play simulation');
 one('#run path').setAttribute('d',playing?'M3 2h3v12H3zM10 2h3v12h-3z':'M3 1L15 8 3 15Z');
}
function tick(t){if(playing&&visible&&t-last>=30){frame=(frame+Math.min(t-last,65)*.094)%940;last=t;paint()}requestAnimationFrame(tick)}
run.onclick=()=>{playing=!playing;updateRun()};
all('[data-orbit]').forEach(b=>b.onclick=()=>{
 mode=b.dataset.orbit;frame=playing?488:840;
 all('[data-orbit]').forEach(el=>el.setAttribute('aria-pressed',el===b));
 one('#outcome').textContent=mode==='hit'?'The blue sphere moves after contact at t ≈ +1.98.':'At 0.12 units farther back, the blue sphere stays still.';paint()
});
new IntersectionObserver(r=>visible=r[0].isIntersecting).observe(scene);
scrub.oninput=compare; sprites.forEach(i=>i.onload=()=>{paint();compare()});paint();compare();updateRun();requestAnimationFrame(tick);

const domains=['Double spring','HamiBalls 1','HamiBalls 2','Moving MNIST','CLEVRER','BAIR','KTH','PhysiFormer toy'];
const chapters=[[0,'Four observations'],[20,'Model architecture'],[40,'Motion matching'],[46,'Velocity jumps'],[72,'RGB comparisons'],[100,'Two possible futures'],[120,'Shape and perspective'],[140,'Three-body results']];
const cuts=[
 ['film','English narration · 2:40',chapters],
 ['Closeups','Silent · 1:04',[4,3,0,1,2,5,7,6].map((j,i)=>[i*8,domains[j]])],
 ['Visual-Atlas','Silent · 1:36',domains.map((s,i)=>[i*12,s])],
 ['original','English narration · 2:40',chapters.map(([s,l])=>[s,s===20?'Motion features':l])]
];
const player=one('#player'), filmButtons=all('.editions button');
function switchFilm(i){
 const [file,meta,points]=cuts[i];filmButtons.forEach((b,n)=>b.setAttribute('aria-pressed',i===n));
 one('#cut').textContent=filmButtons[i].textContent;player.setAttribute("aria-label","TIDE-4D "+filmButtons[i].textContent);one('#language').textContent=meta;
 const src='./'+file+'.mp4';one('#movieLink').href=src;
 if(player.getAttribute('src')!==src){
  player.pause();player.replaceChildren();player.src=src;
  player.poster= i===0||i===3?'./poster.png':'./'+file+'.jpg';
  if(i===0||i===3){
   const t=document.createElement('track');t.kind='captions';t.src='./'+file+'.vtt';t.srclang='en';t.label='English';player.appendChild(t);
  }player.load()
 }
 const list=one('#chapters');list.replaceChildren();const buttons=points.map(([sec,name])=>{
 const b=document.createElement('button');b.innerHTML='<span>'+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')+'</span>'+name;
 b.onclick=()=>{player.currentTime=sec;player.play().catch(()=>{})};list.appendChild(b);return b});
 player.ontimeupdate=()=>buttons.forEach((b,n)=>b.classList.toggle('active',player.currentTime>=points[n][0]&&(!points[n+1]||player.currentTime<points[n+1][0])));
 player.ontimeupdate()
}
filmButtons.forEach((b,i)=>b.onclick=()=>switchFilm(i));switchFilm(0);
one('.watch').addEventListener('click',()=>{switchFilm(0);player.play().catch(()=>{})});
const diagrams=all('.tabs button');
diagrams.forEach((b,i)=>b.onclick=()=>{
 diagrams.forEach(n=>n.setAttribute('aria-pressed',n===b));const fig=one('#fig img');fig.src='./'+(i?'features':'architecture')+'.png';
 fig.alt=i?'Model features, depth and motion fields on the observed clip':'The three paths of TIDE-4D';
 one('#expand').href=fig.src;one('#fig').scrollLeft=0
});
const settings=['MOVi-Sphere','MOVi-A','MOVi-B','Double spring','HamiBalls 1','HamiBalls 2','PhysiFormer toy','CLEVRER','BAIR','KTH','Moving MNIST','MOVi-C','DAVIS','Sintel','KITTI-L'];
const reference=one('#reference');
[10,0,1,2,3,4,5,6,7,8,9].forEach(i=>reference.add(new Option(psnr[i][0],i)));
function populate(){
 const ctrl=psnr[+reference.value],ours=psnr[11];one('#refLabel').textContent=ctrl[0];
 one('#chart').innerHTML='<div class="row"><span>Setting</span><span>PSNR (dB)</span><span>TIDE-4D</span><span>Control</span></div>'+settings.map((x,i)=>{
 const a=ours[i+1],b=ctrl[i+1];return '<div class="row"><strong>'+x+'</strong><div class="bar" aria-hidden="true"><i style="width:'+a*2.5+'%"></i><i style="width:'+b*2.5+'%"></i></div><b>'+a.toFixed(2)+'</b><span>'+b.toFixed(2)+'</span></div>'
 }).join('')
}
reference.onchange=populate;populate();
one('#copy').onclick=async function(){
 try{await navigator.clipboard.writeText(one('#bib').textContent);this.textContent='Copied'}
 catch(e){const sel=window.getSelection();sel.selectAllChildren(one('#bib'));this.textContent='Selected · Copy with ⌘/Ctrl+C'}
 setTimeout(()=>this.textContent='Copy BibTeX',2600)
};
