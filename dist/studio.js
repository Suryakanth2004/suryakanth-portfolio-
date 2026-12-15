// Different layers respond to movement within each scene, never to the whole document.
function tilt(zone){
 const reset=()=>{zone.style.setProperty('--px',0);zone.style.setProperty('--py',0)};
 zone.addEventListener('pointermove',event=>{
   if(reduce.matches||event.pointerType==='touch')return;
   const box=zone.getBoundingClientRect();
   zone.style.setProperty('--px',((event.clientX-box.left)/box.width-.5).toFixed(3));
   zone.style.setProperty('--py',((event.clientY-box.top)/box.height-.5).toFixed(3));
 });
 zone.addEventListener('pointerleave',reset);
 zone.addEventListener('pointercancel',reset);
}
$$('.sheet,.console-area,.holder,.outro').forEach(tilt);
const scenes=$$('.stage'), art=$('.art');

function scrollScenes(){
 scrollPending=false;
 if(reduce.matches)return;
 const header=$('header').offsetHeight;
 if(scrollY<innerHeight*1.4)art.style.setProperty('--progress',Math.min(1,scrollY/innerHeight));

}
let scrollPending=false;
addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(scrollScenes)}},{passive:true});
addEventListener('resize',scrollScenes);
scrollScenes();

const hint=$('.hint');
function updateHint(){
 hint.textContent=art.getAttribute('aria-pressed')==='true'?'Show portrait':(matchMedia('(hover:none), (max-width:760px)').matches?'Tap for code':'</>  Click for code');
}
art.addEventListener('click',updateHint);
updateHint();
addEventListener('resize',updateHint);

// A voice-shaped 3D point cloud. Project the surface at most 30 times a second while visible.
const wave=$('#wave'),wctx=wave.getContext('2d');
let angleX=0,angleY=0,destX=0,destY=0,phase=0,waveFrame,last=0,onScreen=false;
$('.mind').addEventListener('pointermove',e=>{
 if(reduce.matches)return;
 const b=wave.getBoundingClientRect();
 destY=(e.clientX-b.left)/b.width-0.5;destX=(e.clientY-b.top)/b.height-0.5;
});
$('.mind').addEventListener('pointerleave',()=>{destX=destY=0});
const TAU=Math.PI*2;
function drawWave(){
 const c=wctx;
 c.clearRect(0,0,850,850);
 const ax=.84+angleX*.8+Math.sin(phase)*.25,ay=-.38+angleY*.84+phase*.2;
 const ca=Math.cos(ax),sa=Math.sin(ax),cb=Math.cos(ay),sb=Math.sin(ay);
  const g=c.createLinearGradient(180,60,630,820);
  g.addColorStop(0,'#ffa46f');g.addColorStop(.32,'#ff95e6');g.addColorStop(.64,'#a499ff');g.addColorStop(1,'#4075ff');
 for(let i=0;i<112;i++){
  const u=i*TAU/112,cos=Math.cos(u),sin=Math.sin(u);
  const r0=218+41*Math.sin(u*3+phase)+27*Math.cos(u*2-1.4*phase);
  const rise=91*Math.cos(u*2+phase)+32*Math.sin(5*u-phase);
  const width=96+26*Math.cos(3*u-2*phase);
  c.strokeStyle=g;c.fillStyle=g;c.beginPath();
  for(let j=0;j<=100;j++){
    const v=j*TAU/100+u+phase*.22;
    const radial=r0+width*Math.cos(v),z=rise+width*Math.sin(v);
    const x=radial*cos,y=radial*sin;
    const depth=z*ca+y*sa,dim=940/(1050-depth),yy=y*ca-z*sa;
    const X=425+dim*(x*cb-yy*sb),Y=425+dim*(x*sb+yy*cb);
    if(j)c.lineTo(X,Y);else c.moveTo(X,Y);
    if(j%2===0){c.globalAlpha=Math.min(1,dim*.69);const rad=dim*2.3;c.fillRect(X-rad/2,Y-rad/2,rad,rad)}
  }
  c.lineWidth=1.3;c.globalAlpha=.38;c.stroke();
 }
 c.globalAlpha=1;
}
function animateWave(t){
 if(t-last>33){phase+=Math.min(60,t-last)*.00049;last=t;angleX+=(destX-angleX)*.1;angleY+=(destY-angleY)*.1;drawWave()}
 waveFrame=requestAnimationFrame(animateWave);
}
function motion(){
 cancelAnimationFrame(waveFrame);
 if(onScreen&&!document.hidden){
   if(reduce.matches)drawWave();
   else waveFrame=requestAnimationFrame(animateWave);
 }
}
new IntersectionObserver(([e])=>{onScreen=e.isIntersecting;motion()}).observe(wave);
reduce.addEventListener('change',motion);
document.addEventListener('visibilitychange',motion);

// Photos stay keyboard-accessible as well as draggable.
const album=[
 ['tredence-2','Tredence Infinity AI Hackathon, 2025'],
 ['bannari1','Bannari Amman project presentation, 2025'],
 ['bestoutgoing-student','Best Outgoing Student, 2023'],
 ['istestudent','ISTE Best Student Award, 2023','50% 4%']
];
const photos=$('.snapshots'),dots=$('.photo-dots');
let front=0,drag=null;
album.forEach(([src,caption,pos],i)=>{
 const snap=document.createElement('figure');
 snap.innerHTML=`<img src="images/${src}.webp" alt="${caption}" loading="lazy" draggable="false"${pos?` style="object-position:${pos}"`:''}><figcaption>${caption}</figcaption>`;
 photos.append(snap);
 const dot=document.createElement('button');
 dot.setAttribute('aria-label',caption);dot.onclick=()=>flipPhoto(i);dots.append(dot);
});
function layoutPhotos(){
 [...photos.children].forEach((photo,i)=>{
   const depth=(i-front+album.length)%album.length;
   photo.style.setProperty('--depth',depth);
   photo.style.setProperty('--rot',[-5,7,-13,2][depth]+'deg');
   photo.setAttribute('aria-hidden',depth!==0);
   dots.children[i].setAttribute('aria-pressed',depth===0);
 });
}
function flipPhoto(n){
 n=(n+album.length)%album.length;
 if(n===front)return;
 const last=photos.children[front];front=n;layoutPhotos();
 if(!reduce.matches){
  photos.children[n].animate([{translate:'18px 12px',rotate:'5deg'},{translate:'0 0',rotate:'0deg'}],{duration:510,easing:'cubic-bezier(.18,.92,.21,1.32)'});
  last.animate([{translate:'0 0'},{translate:'27% -3%'},{translate:'0 0'}],{duration:440});
 }
}
layoutPhotos();
$('#prevPhoto').onclick=()=>flipPhoto(front-1);
$('#nextPhoto').onclick=()=>flipPhoto(front+1);
photos.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 drag={x:e.clientX,start:photos.children[front]};photos.setPointerCapture(e.pointerId);
};
photos.onpointermove=e=>{
 if(!drag||!e.isPrimary||reduce.matches)return;
 const d=Math.max(-170,Math.min(170,e.clientX-drag.x));
 drag.start.style.translate=d+'px 0';drag.start.style.rotate=d/13+'deg';
};
function release(e){
 if(!drag)return;
 drag.start.style.translate='';drag.start.style.rotate='';
 if(e.type==='pointerup')flipPhoto(front+(e.clientX-drag.x>34?-1:1));
 drag=null;
}
photos.onpointerup=photos.onpointercancel=release;

// Featured work can be explored by touch, keyboard or its photographic tabs.
const reelNav=$('.feature-controls');
let sceneNumber=0,sceneTouch;
function chooseScene(n,focus=false){
 const old=sceneNumber;
 sceneNumber=(n+scenes.length)%scenes.length;
 scenes.forEach((stage,i)=>{
  stage.hidden=sceneNumber!==i;
  reelNav.children[i].setAttribute('aria-pressed',String(!stage.hidden));
 });
 const sheet=scenes[sceneNumber].firstElementChild;
 if(focus)reelNav.children[sceneNumber].focus({preventScroll:true});
 if(old!==sceneNumber&&!reduce.matches){
  const offset=n>old?1:-1;
  sheet.animate([{opacity:.5,transform:'translateX('+offset*3+'%)'},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'});
  sheet.querySelector('.stage-art').animate([{opacity:0,translate:offset*14+'% 0'},{opacity:1,translate:'0 0'}],{duration:600,easing:'cubic-bezier(.2,.8,.2,1)'});
 }
}
scenes.forEach((el,n)=>{
 const p=projects.find(p=>p.asset===el.querySelector('[data-case]').dataset.case);
 const button=document.createElement('button');
 el.id='feature-'+p.asset;
 button.setAttribute('aria-controls',el.id);
 button.innerHTML=`<img src="${p.asset==='glove'?'images/glove.webp':cover(p)}" alt=""><span>${p.name}</span>`;
 button.onclick=()=>chooseScene(n);
 reelNav.append(button);
});
chooseScene(0);
reelNav.addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 e.preventDefault();
 chooseScene(e.key==='Home'?0:e.key==='End'?scenes.length-1:sceneNumber+(e.key==='ArrowLeft'?-1:1),true);
});
$('.stack').addEventListener('touchstart',e=>{sceneTouch=e.touches.length===1?e.touches[0]:null},{passive:true});
$('.stack').addEventListener('touchend',e=>{
 if(!sceneTouch)return;
 const dx=e.changedTouches[0].clientX-sceneTouch.clientX,dy=e.changedTouches[0].clientY-sceneTouch.clientY;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.65)chooseScene(sceneNumber+(dx<0?1:-1));
 sceneTouch=null;
},{passive:true});

// The career pass gives a short overview. Open it to read the complete record.
const groups=[roles,schools.map(([org,title,date,summary])=>({org,title,date,summary}))],pass=$('#pass-data');
const roleModal=$('#role-info'),readRole=$('.read-role');
let category=0,selectedRole=0;
function selectEntry(idx){
 const entry=groups[category][idx];
 selectedRole=idx;
 $$('#entries button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===idx)));
 pass.innerHTML=`<div class="ticket-head"><div class="tile-logo"><img alt="" src="images/suryakanth-hero.webp?v=6"></div>
 <div><small>${entry.date}</small><h3>${entry.org}</h3></div></div>
 <h4>${entry.title}</h4>${entry.mode?'<div class="location">'+[entry.mode,entry.place].filter(Boolean).join(' · ')+'</div>':''}<p>${entry.summary}</p>`;
 readRole.hidden=!!category;
 if(!reduce.matches){
  $('.lanyard').animate([{rotate:'0deg'},{rotate:'-4deg',offset:.22},{rotate:'2deg',offset:.54},{rotate:'-1deg',offset:.82},{rotate:'0deg'}],{duration:940,easing:'ease-in-out'});
  pass.animate([{opacity:.25,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:400});
 }
}
function roleDetails(n){
 const i=(n+roles.length)%roles.length;
 if(i!==selectedRole)selectEntry(i);
 const r=roles[i],p=projects.find(p=>p.asset===r.project);
 $('#role-body').innerHTML=`<div class="mono">${r.focus}</div>
  <h2 tabindex="-1" id="role-title">${r.org}<span>.</span></h2>
  <h3>${r.title}</h3>
  <div class="where">${[r.company,r.exact||r.date,r.mode,r.place].filter(Boolean).join(' · ')}</div>
  <ul>${r.highlights.map(t=>'<li>'+t+'</li>').join('')}</ul>
  ${pills(r.tools)}
  ${p?'<button class="inline-work">View '+p.name+' project</button>':''}`;
 if(p)$('#role-body button').onclick=()=>openCase(p.asset);
 $('#role-count').textContent=(i+1)+' / '+roles.length;
 if(!roleModal.open)roleModal.showModal();
 roleModal.scrollTop=0;
 $('#role-title').focus({preventScroll:true});
}
$('#prev-role').onclick=()=>roleDetails(selectedRole-1);
$('#next-role').onclick=()=>roleDetails(selectedRole+1);
readRole.onclick=()=>roleDetails(selectedRole);
function changeGroup(i){
 category=i;
 $$('.switch button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 const entries=$('#entries');entries.replaceChildren();
 groups[i].forEach(({org,title,date,active},n)=>{
   const b=document.createElement('button');b.setAttribute('aria-controls','pass-data');
   b.innerHTML=`<div><span>${org}</span><small>${title}</small></div><time class="${active?'present':''}">${date}</time>`;
   b.onclick=()=>{
    const again=selectedRole===n;
    selectEntry(n);
    if(!category&&(again||innerWidth<=760))roleDetails(n);
    else if(innerWidth<=760)$('.pass').scrollIntoView({block:'center'});
   };
   entries.append(b);
 });
 selectEntry(0);
}
$$('.switch button').forEach((b,i)=>b.onclick=()=>changeGroup(i));
changeGroup(0);
