// Trophy designs are illustrations. Event names, results and original photos come from projects.js.
(()=>{
const designs=[
 ['infinity','mind'],['presentation','alert'],['smart','sort'],['challenge'],['idea','glove'],['graduate'],['iste']
];
const items=awards.map(([event,place,year,story,pictures=[],url],i)=>({
 event,place,year,story,pictures,url,art:designs[i][0],project:designs[i][1]
}));
const count=items.length;
$('#total-awards').textContent=count;
const shelf=$('#shelf'),track=$('.trophy-row'),dots=$('.shelf-dots'),caption=$('.award-label');
const info=$('#award-info'),list=$('#honors'),photo=$('#souvenir'),slider=$('.spin-pad'),reel=$('#reel');
const wrap=n=>(n%count+count)%count;
const signed=n=>wrap(n+count/2)-count/2;
const clamp=(x,min,max)=>Math.max(min,Math.min(x,max));
let selection=0,cursor=0,target=0,frame=0,grab=null,dragged=false,step,token,small;
const trophySrc=item=>'images/awards/'+item.art+'.webp';
const medals=items.map((entry,i)=>{
 const choice=document.createElement('button');
 choice.className='trophy';choice.type='button';
 choice.setAttribute('aria-label',entry.event);
 choice.setAttribute('aria-controls','award-info');
 choice.innerHTML=`<img alt="" src="${trophySrc(entry)}" width="720" height="720" loading="lazy" decoding="async" draggable="false">`;
 choice.onclick=e=>{
  if(dragged&&e.detail>0)return;
  if(i===selection)openStory(i);
  else change(i);
 };
 track.append(choice);
 const dot=document.createElement('button');
 dot.setAttribute('aria-label',entry.event+' · '+entry.year);
 dot.onclick=()=>change(i);
 dots.append(dot);
 const row=document.createElement('button');
 row.innerHTML=`<img src="${trophySrc(entry)}" alt="" loading="lazy"><div><strong>${entry.event}</strong><small>${entry.place}</small></div><time class="mono">${entry.year}</time>`;
 row.onclick=()=>{list.close();openStory(i)};
 $('#honor-rows').append(row);
 return choice;
});
function measure(){
 small=shelf.clientWidth<=760;
 token=medals[0].offsetWidth;
 step=small?Math.max(shelf.clientWidth*.434,token*.78):shelf.clientWidth*.251;
 placeObjects();
}
function placeObjects(){
 const mobile=small;
 medals.forEach((el,i)=>{
  const x=signed(i-cursor),d=Math.abs(x);
  if(d>(mobile?1.9:2.88)){el.style.visibility='hidden';return}
  el.style.visibility='visible';
  const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
  const near=smooth(d),far=smooth(d-1);
  // Objects travel around a shallow arc. The neighboring plinths recede as they move out.
  const zoom=1-(mobile?.44:.358)*near-.188*far;
  const tx=Math.sign(x)*step*(Math.min(1,d)+Math.max(0,d-1)*.81);
  const ty=(-.038*near-.046*far)*token;
  el.style.transform='translate(-50%,-50%) translate3d('+tx+'px,'+ty+'px,0) scale('+zoom+')';
  el.style.zIndex=String(100-Math.round(d*25));
  el.style.opacity=(1-(mobile?.32:.12)*near-.28*far)*(1-smooth((d-(mobile?1.05:2.03))/.63));
  el.style.filter='blur('+(.12*near+.78*far)+'px)';
  el.style.pointerEvents=d>(mobile?1.46:2.32)?'none':'auto';
 });
}
function glints(){
 if(reduce.matches||!shelf.getBoundingClientRect().height)return;
 const sparks=$('.burst');
 sparks.replaceChildren();
 const colors=['#3154ff','#fcb728','#7095ff','#ffd275'];
 for(let i=0;i<19;i++){
   const a=(i+.45)*2*Math.PI/19,k=i%3===0?1.2:1;
   const x=Math.cos(a)*token*k,y=Math.sin(a)*token*k;
   const fleck=document.createElement('i');
   fleck.style.background=colors[i%4];
   sparks.append(fleck);
   const t=(r,deg)=>'translate('+r*x+'px,'+(r*y+token*.18*r*r)+'px) rotate('+deg+'deg)';
   const fx=fleck.animate([{opacity:0,transform:t(.34,0)},{opacity:1,transform:t(.50,110),offset:.25},{opacity:0,transform:t(.78,i%2?370:530)}],{duration:620+(i%4)*80,easing:'ease-out'});
   fx.onfinish=()=>fleck.remove();
 }
}
function move(){
 const start=cursor,delta=target-start;
 cancelAnimationFrame(frame);
 if(reduce.matches||Math.abs(delta)<.001){
  cursor=target;placeObjects();return;
 }
 const duration=450+Math.abs(delta)*86, time=performance.now();
 let popped=false;
 function run(t){
  const s=clamp((t-time)/duration,0,1);
  cursor=start+delta*(1-Math.pow(1-s,3.55));
  placeObjects();
  if(!popped&&s>.46&&!info.open){glints();popped=true}
  if(s<1)frame=requestAnimationFrame(run);
  else{cursor=target=wrap(target);placeObjects()}
 }
 frame=requestAnimationFrame(run);
}
function change(n,immediate=false){
 const hadFocus=track.contains(document.activeElement);
 selection=wrap(n);
 target=Math.round(cursor+signed(selection-cursor));
 const entry=items[selection];
 caption.innerHTML=`<div class="mono"><time>${entry.year}</time><span>${entry.place}</span></div><h3>${entry.event}</h3>`;
 medals.forEach((el,i)=>{
   el.tabIndex=selection===i?0:-1;
   el.setAttribute('aria-current',String(i===selection));
   el.setAttribute('aria-label',i===selection?'View details for '+entry.event:'Select '+items[i].event);
   dots.children[i].setAttribute('aria-pressed',String(selection===i));
 });
 if(!immediate&&!reduce.matches)caption.animate([{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:410,easing:'ease-out'});
 if(immediate){cancelAnimationFrame(frame);cursor=target=selection;placeObjects()}
 else move();
 if(hadFocus){
  // A Home or End jump may start with the selected trophy outside the visible arc.
  if(medals[selection].style.visibility==='hidden'){
   cancelAnimationFrame(frame);cursor=target=selection;placeObjects();
  }
  medals[selection].focus({preventScroll:true});
 }
}
new ResizeObserver(measure).observe(shelf);
measure();change(0,true);
$('#honors-list').onclick=()=>{list.showModal();list.scrollTop=0};
$('#inspect').onclick=()=>openStory(selection);
$('#before-award').onclick=()=>change(selection-1);
$('#after-award').onclick=()=>change(selection+1);
$('.collection').addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight','End','Home'].includes(e.key))return;
 e.preventDefault();
 const idx=e.key==='Home'?0:e.key==='End'?count-1:selection+(e.key==='ArrowLeft'?-1:1);
 change(idx);
 if(dots.contains(e.target))dots.children[selection].focus({preventScroll:true});
});
shelf.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary)return;
 dragged=false;
 grab={id:e.pointerId,origin:cursor,x:e.clientX,last:e.clientX,v:0,t:e.timeStamp};
};
shelf.onpointermove=e=>{
 if(!grab||grab.id!==e.pointerId)return;
 const travel=grab.x-e.clientX;
 if(!dragged&&Math.abs(travel)<7)return;
 if(!dragged){
  shelf.setPointerCapture(e.pointerId);
  cancelAnimationFrame(frame);dragged=true;
  shelf.classList.add('is-dragging');
 }
 grab.v=(grab.last-e.clientX)/Math.max(8,e.timeStamp-grab.t);
 grab.last=e.clientX;grab.t=e.timeStamp;
 cursor=grab.origin+travel/step;
 placeObjects();
};
function release(e){
 if(!grab||grab.id!==e.pointerId)return;
 if(dragged){
   const v=e.timeStamp-grab.t<90&&e.type==='pointerup'?grab.v:0;
   const dv=cursor-grab.origin;
   let next=Math.round(cursor+clamp(v*.16,-.68,.68));
   if(next===selection&&Math.abs(dv)>.19)next+=Math.sign(dv);
   change(next);
 }
 grab=null;shelf.classList.remove('is-dragging');
}
shelf.onpointerup=shelf.onpointercancel=shelf.onlostpointercapture=release;
shelf.onpointerleave=e=>{if(grab&&!dragged&&e.pointerType==='mouse')grab=null};

// Each turntable is a single 8 by 4 atlas, fetched only when its detail view is requested.
let yaw=0,turn=null,spinFrame=0,revision=0,ready=false;
function showAngle(index){
 yaw=(Math.round(index)%32+32)%32;
 reel.style.transform='translate3d('+(yaw%8)*-12.5+'%,'+Math.floor(yaw/8)*-25+'%,0)';
 slider.setAttribute('aria-valuenow',Math.round(yaw*360/32));
 slider.setAttribute('aria-valuetext',Math.round(yaw*360/32)+' degrees');
 $('.still').hidden=ready&&yaw!==0;
 reel.hidden=!ready||yaw===0;
}
function glide(distance,ms){
 cancelAnimationFrame(spinFrame);
 if(reduce.matches){showAngle(yaw+distance);return}
 const start=performance.now(),initial=yaw;
 function tick(now){
   const t=clamp((now-start)/ms,0,1);
   showAngle(initial+distance*t*(2-t));
   if(t<1)spinFrame=requestAnimationFrame(tick);
 }
 spinFrame=requestAnimationFrame(tick);
}
function getSpin(item){
 cancelAnimationFrame(spinFrame);
 ready=false;turn=null;
 const loading=++revision;
 showAngle(0);
 $('.still').src=trophySrc(item);
 $('.still').alt=item.event+' trophy illustration';
 $('#spin-help').textContent='Trophy illustration';
 reel.src='images/awards/'+item.art+'-turn.webp';
 // Keep the front view in place until the browser has decoded all 32 angles.
 reel.decode().then(()=>{
   if(loading!==revision||!info.open)return;
   ready=true;
   $('#spin-help').textContent='Drag to rotate';
   if(!reduce.matches)glide(32,1800);
 }).catch(()=>{ /* The still and the full award story remain available offline. */ });
}
slider.onpointerdown=e=>{
 if(!ready||e.button!==0||!e.isPrimary)return;
 cancelAnimationFrame(spinFrame);
 turn={id:e.pointerId,x:e.clientX,yaw};
 slider.setPointerCapture(e.pointerId);
};
slider.onpointermove=e=>{
 if(turn&&turn.id===e.pointerId)showAngle(turn.yaw+(turn.x-e.clientX)*32/slider.offsetWidth);
};
slider.onpointerup=e=>{
 if(!turn||turn.id!==e.pointerId)return;
 if(Math.abs(e.clientX-turn.x)<5)glide(reduce.matches?4:32,1450);
 turn=null;
};
slider.onpointercancel=slider.onlostpointercapture=()=>{turn=null};
slider.onkeydown=e=>{
 if(!ready||!['ArrowLeft','ArrowRight','Home','End',' ','Enter'].includes(e.key))return;
 e.preventDefault();cancelAnimationFrame(spinFrame);
 if(e.key===' '||e.key==='Enter')glide(reduce.matches?4:32,1450);
 else showAngle(e.key==='Home'?0:e.key==='End'?31:yaw+(e.key==='ArrowLeft'?-1:1));
};
function openStory(idx){
 change(idx,true);
 const item=items[selection];
 $('.prize-story').innerHTML=`<div class="mono">${item.year} &nbsp; / &nbsp; ${selection<5?'Competition':'Student honor'}</div>
  <h2 id="award-title" tabindex="-1">${item.event}<span>.</span></h2>
  <h3>${item.place}</h3><p>${item.story}</p><div class="prize-media"></div>`;
 const media=$('.prize-media');
 item.pictures.forEach((pic,i)=>{
   const button=document.createElement('button');
   const title=i?'Participation certificate':'Event photo';
   button.innerHTML=`<img src="images/${pic}.webp" alt="">${title}`;
   button.onclick=()=>{
    const label=title+' · '+item.event+' '+item.year;
    $('#souvenir-title').textContent=label;
    $('#souvenir img').alt=label;
    $('#souvenir img').src='images/'+pic+'.webp';
    photo.showModal();photo.scrollTop=0;
   };
   media.append(button);
 });
 if(item.url){
   const a=document.createElement('a');a.className='source-link';a.textContent='Press coverage';
   a.target='_blank';a.href=item.url;a.rel='noopener';media.append(a);
 }
 if(item.project){
  const b=document.createElement('button');
  b.className='source-link';b.textContent='View project';
  b.onclick=()=>openCase(item.project);
  media.append(b);
 }
 $('.prize-nav .mono').textContent=(selection+1)+' / '+count;
 if(!info.open)info.showModal();
 info.scrollTop=0;
 $('#award-title').focus({preventScroll:true});
 getSpin(item);
}
$('#next-detail').onclick=()=>openStory(selection+1);
$('#previous-detail').onclick=()=>openStory(selection-1);
info.addEventListener('close',()=>{
 revision++;cancelAnimationFrame(spinFrame);
 turn=null;ready=false;reel.removeAttribute('src');
});
})();
