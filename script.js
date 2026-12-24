'use strict';
const form=document.querySelector('#password-form');
const field=document.querySelector('#password');
const error=document.querySelector('#error');
const experience=document.querySelector('#experience');
form.addEventListener('submit',event=>{
  event.preventDefault();
  if(field.value!=='Anjali'){
    error.textContent='Not quite. Check the capital letter and try again.';
    field.setAttribute('aria-invalid','true');
    field.focus();return;
  }
  error.textContent='';field.removeAttribute('aria-invalid');
  experience.removeAttribute('inert');experience.setAttribute('aria-hidden','false');
  document.body.classList.add('unlocked');
  setTimeout(()=>document.querySelector('#gate').setAttribute('aria-hidden','true'),900);
  startTree();
  startMusic();
});
field.addEventListener('input',()=>{error.textContent='';field.removeAttribute('aria-invalid')});
const photo=document.querySelector('#photo');
const missing=document.querySelector('#photo-missing');
function missingPhoto(){photo.hidden=true;missing.hidden=false}
photo.addEventListener('error',missingPhoto);
if(photo.complete&&!photo.naturalWidth)missingPhoto();
// A lightweight rotating 3D projection of layered, individually shaded fir branches.
// No external library or network connection is required.
const canvas=document.querySelector('#tree');
const ctx=canvas.getContext('2d');
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
const branches=[];const ornaments=[];
let seed=1842;
function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
for(let layer=0;layer<5;layer++){
 const top=64+layer*41;
 const radius=29+layer*13;
 for(let row=0;row<5;row++){
  const y=top+row*11;
  const r=radius*(.38+row*.17);
  for(let i=0;i<30;i++){
   const a=i*Math.PI*2/30+row*.19+layer*.33;
   branches.push({x:Math.cos(a)*r,y:y+rand()*6,z:Math.sin(a)*r,len:10+rand()*13,shade:rand(),a});
  }
 }
 for(let i=0;i<9;i++){
  const a=rand()*Math.PI*2;
  ornaments.push({x:Math.cos(a)*radius*.9,y:top+29+rand()*22,z:Math.sin(a)*radius*.9,color:['#f4c76e','#d75543','#f7e6b0'][i%3]});
 }
}
function project(x,y,z,angle){const c=Math.cos(angle),s=Math.sin(angle);const X=x*c-z*s;const Z=x*s+z*c;return {x:140+X*(1+Z/550),y:y-Z*.13,z:Z}}
function drawTree(angle){
 ctx.clearRect(0,0,280,360);
 const trunk=project(0,292,0,angle);ctx.fillStyle='#503520';ctx.fillRect(trunk.x-10,265,20,49);
 const all=[];
 for(const b of branches){const p=project(b.x,b.y,b.z,angle);all.push({z:p.z,kind:'branch',p,b})}
 for(const o of ornaments){const p=project(o.x,o.y,o.z,angle);all.push({z:p.z+4,kind:'ornament',p,o})}
 all.sort((a,b)=>a.z-b.z);
 for(const item of all){const p=item.p;
  if(item.kind==='branch'){
   const b=item.b;const light=Math.max(0,Math.min(1,(p.z+90)/180));
   ctx.strokeStyle=`hsl(${137+b.shade*13} ${34+b.shade*17}% ${12+light*20+b.shade*7}%)`;
   ctx.lineWidth=3.5+b.shade*2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(p.x,p.y-8);ctx.lineTo(p.x+(p.x-140)*.12,p.y+b.len);ctx.stroke();
  }else{
   ctx.shadowBlur=9;ctx.shadowColor=item.o.color;ctx.fillStyle=item.o.color;ctx.beginPath();ctx.arc(p.x,p.y,3.4,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
  }
 }
 // Gold star with a subtle front-to-back wobble.
 const star=project(0,43,0,angle);ctx.save();ctx.translate(star.x,star.y);ctx.rotate(angle*.15);ctx.shadowBlur=16;ctx.shadowColor='#e8b94e';ctx.fillStyle='#f9df91';ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5;const r=i%2?6:15;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.closePath();ctx.fill();ctx.restore();
}
let running=false;
function startTree(){if(running||!ctx)return;running=true;const started=performance.now();function frame(now){drawTree(reduce.matches?0:(now-started)*.00024);if(!reduce.matches&&document.body.classList.contains('unlocked'))requestAnimationFrame(frame)}requestAnimationFrame(frame)}
reduce.addEventListener('change',()=>{if(reduce.matches)drawTree(0);else{running=false;startTree()}});

// The password submit is a real user interaction, allowing playback on most browsers.
const music=document.getElementById('background-music');
const musicButton=document.getElementById('music-toggle');
let musicAvailable=true;
music.volume=.32;
music.addEventListener('error',()=>{musicAvailable=false;musicButton.hidden=true});
function updateMusicButton(){
 musicButton.hidden=!musicAvailable;
 const playing=!music.paused;
 musicButton.querySelector('span').textContent=playing?'Pause music':'Play music';
 musicButton.setAttribute('aria-label',playing?'Pause background music':'Play background music');
 musicButton.setAttribute('aria-pressed',String(playing));
}
function startMusic(){
 if(!musicAvailable)return;
 musicButton.hidden=false;
 const attempt=music.play();
 if(attempt&&typeof attempt.then==='function')attempt.then(updateMusicButton).catch(updateMusicButton);
 else updateMusicButton();
}
musicButton.addEventListener('click',()=>{
 if(music.paused)startMusic();else{music.pause();updateMusicButton()}
});
