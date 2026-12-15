const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const root=document.documentElement;
const nav=$('nav'), menu=$('#menu'), links=$$('nav a'), sections=$$('main>section');
function setMenu(open) {
 menu.setAttribute('aria-expanded',String(open));
 nav.classList.toggle('open',open);
}
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))setMenu(false)});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}
});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))setMenu(false)});
function labelTheme() {
 $('#theme').setAttribute('aria-label',root.classList.contains('dark')?'Switch to light mode':'Switch to dark mode');
}
labelTheme();
$('#theme').onclick=()=>{
 root.classList.toggle('dark');labelTheme();
 try{localStorage.setItem('sr-theme',root.classList.contains('dark')?'dark':'light')}catch{}
};
const clock = new Intl.DateTimeFormat('en-US',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'Asia/Kolkata'});
function updateClock(){$('.local time').textContent=clock.format(new Date())}
updateClock();setInterval(updateClock,1000);
$('#year').textContent=new Date().getFullYear();
let current, pending=false;
function spy(){
 pending=false;
 $('header').style.setProperty("--read" ,Math.max(0,scrollY / Math.max(1,root.scrollHeight-innerHeight)));
 $('header').classList.toggle('scrolled',scrollY>10);
 const selected=scrollY+innerHeight>=root.scrollHeight-3?'contact':
 sections.filter(el=>el.getBoundingClientRect().top<=innerHeight*.36).pop()?.id||'home';
 if(current!==selected){
  current=selected;
  for(const link of links) if(link.hash==='#'+current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
 }
}
addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(spy)}},{passive:true});
addEventListener('resize',spy);
const reveal=new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){entry.target.classList.remove('waiting');reveal.unobserve(entry.target)}
},{rootMargin:'0px 0px -4% 0px'});
function watch(el){
 if(!reduce.matches){el.classList.add('reveal','waiting');reveal.observe(el)}
}
// The index keeps its own filtered order when a project opens from a skill or an award.
const dialog=$("#project"),gallery=$('#gallery'),monitor=$('#monitor'),finder=$('#find-project');
let visible=projects,index=0,group='all',page=0,results=projects;
const perPage=6;
const cover=p=>'images/'+(p.url?p.asset+'.webp':p.photos?p.photos[0]:'covers/'+p.asset+'.svg');
const pills=tools=>tools?'<div class="tool-line">'+tools.split(' · ').map(t=>'<span>'+t+'</span>').join('')+'</div>':'';
const repository=name=>'https://github.com/Suryakanth2004/'+name;
const resultsLabel=$('#matches');
const prevPage=$('#previous-page'),nextPage=$('#next-page');
function preview(p){
 if(monitor.dataset.key===p.asset)return;
 monitor.dataset.key=p.asset;
 monitor.innerHTML=`<div><img src="${cover(p)}" class="${p.url?'site-cover':''}" alt=""><span>View project</span></div>
  <strong>${p.name}</strong><p>${p.summary||p.text}</p>`;
 monitor.setAttribute('aria-label','View '+p.name);
 monitor.onclick=()=>{visible=results;showProject(visible.indexOf(p))};
 if(!reduce.matches)monitor.firstElementChild.animate([{opacity:.45,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:270});
}
function render(reset=true){
 if(reset)page=0;
 const terms=finder.value.toLowerCase().trim().split(/\s+/);
 const includes=(p,key)=>key==='all'||p.group.includes(key);
 const matched=projects.filter(p=>{
   const haystack=[p.name,p.category,p.tools,p.text,p.note,p.date,p.result,p.repos?.join(' '),p.url,p.group.map(g=>({web:'Web development',iot:'Electronics IoT embedded',ai:'AI data'})[g]).join(' ')].join(' ').toLowerCase();
   return terms.every(t=>haystack.includes(t));
 });
 $$('.filters button').forEach(b=>{
   b.setAttribute('aria-pressed',String(b.dataset.filter===group));
   b.querySelector('small').textContent=matched.filter(p=>includes(p,b.dataset.filter)).length;
 });
 results=matched.filter(p=>includes(p,group));
 const start=page*perPage,end=Math.min(start+perPage,results.length);
 prevPage.disabled=!page;nextPage.disabled=end===results.length;
 resultsLabel.textContent=results.length===1?'1 project':results.length?(start+1)+'–'+end+' of '+results.length+' projects':'No matching projects';
 gallery.replaceChildren();
 monitor.dataset.key='';
 const empty=!results.length;
 $('.index-body').classList.toggle('empty',empty);
 monitor.hidden=empty;
 if(empty){
   const clear=document.createElement('button');clear.className='btn line';clear.textContent='Reset search and filters';
   clear.onclick=()=>{finder.value='';group='all';render();finder.focus()};
   gallery.append(clear);return;
 }
 results.slice(start,end).forEach((p,j)=>{
   const card=document.createElement('button');
   card.className='project-row';
   card.setAttribute('aria-haspopup','dialog');
   card.innerHTML=`<img loading="lazy" src="${cover(p)}" alt=""><div><strong>${p.name}</strong><small>${p.category}</small></div><i aria-hidden="true">+</i>`;
   const highlight=()=>{
    for(const node of gallery.children)node.classList.toggle('viewing',node===card);
    preview(p);
   };
   card.onpointerenter=e=>{if(e.pointerType!=='touch')highlight()};
   card.onfocus=highlight;
   card.onclick=()=>{visible=results;showProject(start+j)};
   gallery.append(card);if(!j)highlight();
 });
}
function pageBy(amount){
 page+=amount;render(false);
 gallery.firstElementChild.focus({preventScroll:true});
 if($('.filters').getBoundingClientRect().top<$('header').offsetHeight) $('.filters').scrollIntoView({block:'start',behavior:'instant'});
}
prevPage.onclick=()=>pageBy(-1);nextPage.onclick=()=>pageBy(1);
for(const b of $$('.filters button')){
 b.append(document.createElement('small'));b.onclick=()=>{group=b.dataset.filter;render()};
}
finder.oninput=()=>render();
$('.browse-work').addEventListener('click',()=>{group='all';finder.value='';render()});
render();
function openCase(asset){
 visible=projects;showProject(projects.findIndex(p=>p.asset===asset));
}
function showProject(i){
 index=(i+visible.length)%visible.length;
 const p=visible[index];
 const media=p.photos?`<div class="photos">${p.photos.map((src,n)=>`<img src="images/${src}" alt="${p.name} ${n?'detail':'prototype'}">`).join('')}</div>`:
   p.url?`<a href="https://${p.url}/" rel="noopener" target="_blank"><img src="${cover(p)}" alt="${p.name} homepage"></a>`:
   `<img class="project-plate" src="${cover(p)}" alt="">`;
 const links=p.url?`<a href="https://${p.url}/" target="_blank" rel="noopener" class="btn blue">Visit website</a>`:(p.repos||[]).map(repo=>`<a href="${repository(repo)}" target="_blank" rel="noopener" class="btn ink"><svg><use href="#github"/></svg>${p.repos.length>1?repo:'View on GitHub'}</a>`).join('');
 $('#story').innerHTML=`<p class="mono">${p.category} &nbsp;/&nbsp; ${p.date}</p><h2 id="project-title" tabindex="-1">${p.name}<span>.</span></h2>
 <div class="project-media">${media}</div><div class="project-copy">${p.result?`<div class="result-line">${p.result}</div>`:''}<p>${p.text}</p>
 ${p.note?'<p>'+p.note+'</p>':''}${pills(p.tools)}${links?'<div class="repo-links">'+links+'</div>':''}</div>`;
 $('#position').textContent=(index+1)+' / '+visible.length;
 $('#project .pager').hidden=visible.length===1;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 $('#project-title').focus({preventScroll:true});
}
$('#prev-project').onclick=()=>showProject(index-1);
$('#next').onclick=()=>showProject(index+1);
for(const modal of $$('dialog')){
 modal.querySelector('.close').onclick=()=>modal.close();
 modal.onclick=e=>{if(e.target===modal)modal.close()};
}
for(const b of $$('[data-case]'))b.onclick=()=>openCase(b.dataset.case);
$('#compose').onclick=$('.plane').onclick=()=>$('#message').showModal();
$('#footer-social').append($('.social').cloneNode(true));
$$('section:not(#home) h2,.bio,.scrap,.reach').forEach(watch);
spy();
$('#copy').onclick=async()=>{
 const msg=$('#copied');
 try{await navigator.clipboard.writeText($('.address a').textContent);msg.textContent='Email copied'}
 catch{const range=document.createRange();range.selectNodeContents($('.address a'));getSelection().removeAllRanges();getSelection().addRange(range);msg.textContent='Email selected. Copy to clipboard.'}
 setTimeout(()=>msg.textContent='',3000);
};
$('form').onsubmit=async e=>{
 e.preventDefault();
 const form=e.currentTarget, submit=form.querySelector('button'), output=$('#result');
 submit.disabled=true;output.textContent='Sending…';
 try{
  const response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'},signal:AbortSignal.timeout(18000)});
  if(!response.ok)throw Error();
  output.textContent='Thanks for getting in touch. Your message was sent.';form.reset();
 }catch{output.innerHTML='I couldn’t confirm delivery. Please <a href="mailto:suryakanth1011@gmail.com">email me directly</a>.'}
 finally{submit.disabled=false}
};

// Build a text portrait once. Only the circular reveal and layer positions animate.
function portrait(){
 const art=$('.art'), photo=$('.photo img'), surface=$('.photo canvas');
 const ctx=surface.getContext('2d'), sheet=document.createElement('canvas'), grid=document.createElement('canvas');
 const w=1120,h=1400,nx=112,ny=112;
 sheet.width=surface.width=w;sheet.height=surface.height=h;grid.width=nx;grid.height=ny;
 const mini=grid.getContext('2d'), buffer=sheet.getContext('2d');
 let built=false,locked=false,hover=false,frame=0;
 let x=w*.5,y=h*.45,targetX=x,targetY=y,radius=0,dx=0,dy=0;
 function build(){
  if(built||!photo.naturalWidth)return;
  mini.drawImage(photo,0,0,nx,ny);
  let pixels;
  try{pixels=mini.getImageData(0,0,nx,ny).data}catch{pixels=null}
  buffer.drawImage(photo,0,0,w,h);
  buffer.globalCompositeOperation='source-atop';buffer.fillStyle='#061243';buffer.fillRect(0,0,w,h);
  buffer.font='bold 14px monospace';buffer.textBaseline='middle';
  const codes='·.:/+=1*0#@S';
  for(let row=0;row<ny;row++)for(let col=0;col<nx;col++){
   const k=(row*nx+col)*4;
   let l;
   if(pixels){
    if(pixels[k+3]<70)continue;
    l=pixels[k]/255;
   }else{
    // Local file previews may restrict canvas pixel access.
    l='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'.indexOf(shades[row][col])/35;
    if(l<0)continue;
   }
   buffer.fillStyle='hsl('+(229-43*l)+' 100% '+(41+59*l)+'%)';
   buffer.fillText(codes[Math.min(codes.length-1,Math.floor(Math.pow(l,.76)*codes.length))],col*w/nx,(row+.5)*h/ny);
  }
  built=true;
 }
 function paint(){
  frame=0;
  const factor=reduce.matches?1:.15,goal=locked?1900:(hover?178:0);
  const tx=hover?(targetX/w-.5)*14:0,ty=hover?(targetY/h-.5)*12:0;
  dx+=(tx-dx)*factor;dy+=(ty-dy)*factor;x+=(targetX-x)*factor;y+=(targetY-y)*factor;
  radius+=(goal-radius)*factor;
  art.style.setProperty('--x',dx+'px');art.style.setProperty('--y',dy+'px');
  ctx.clearRect(0,0,w,h);
  if(radius>1){
   ctx.save();ctx.beginPath();ctx.arc(x,y,radius,0,2*Math.PI);ctx.clip();ctx.drawImage(sheet,0,0);ctx.restore();
  }
  if(Math.abs(goal-radius)+Math.abs(x-targetX)+Math.abs(y-targetY)+Math.abs(tx-dx)+Math.abs(ty-dy)>.15)request();
 }
 function request(){if(!frame)frame=requestAnimationFrame(paint)}
 art.onpointermove=e=>{
  if(reduce.matches||e.pointerType==='touch')return;
  const box=surface.getBoundingClientRect();
  targetX=(e.clientX-box.left)*w/box.width;targetY=(e.clientY-box.top)*h/box.height;
  build();hover=true;request();
 };
 art.onpointerleave=()=>{hover=false;request()};
 art.onpointercancel=art.onpointerleave;
 art.onclick=()=>{build();locked=!locked;hover=false;art.setAttribute('aria-pressed',String(locked));request()};
 if(!photo.complete)photo.onload=()=>{if(locked||hover){build();request()}};
}
portrait();
