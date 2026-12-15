// Full name, icon, short keycap label, practical use, related project where applicable.
const banks=[
 [
 ['HTML5','< >','HTML5','I use semantic HTML to give pages meaningful headings, forms and navigation.','little'],
 ['CSS3','#','CSS3','I use grid, flexbox and transforms to build layouts and motion, including the keyboard here.'],
 ['JavaScript','JS','JavaScript','I connect WordPress controls to the media renaming API and update the interface after each batch.','rename'],
 ['React.js','atom','React.js','I built the live gesture interface for the glove and a chat screen for MindMate.','glove'],
 ['Node.js','node','Node.js','I use Node.js for server-side JavaScript and full-stack web applications.'],
 ['Express.js','ex','Express','I use Express to route requests between the browser and server-side logic.'],
 ['REST API Design & Integration','sim','REST APIs','I connect frontends to server data through REST endpoints, including in my media plugin.','rename'],
 ['WordPress (Custom Plugin Development & Elementor Pro)','W','WordPress','I build custom plugins and develop responsive pages with Elementor Pro.','rename'],
 ['Shopify','bag','Shopify','I manage themes, product catalogs, quality checks and performance across three Volatus stores.'],
 ['Responsive UI Design','screens','UI design','I adapt navigation, typography and layouts to work on phones, tablets and desktops.','pahadi'],
 ['Site Security & Malware Recovery','shield','Security','At Bloom Agency, I restored a compromised WordPress site and strengthened its access controls.'],
 ['PageSpeed & SEO Optimization','speed','Speed & SEO','I improved PageSpeed scores by 20–40 points per site through image compression, lazy loading and caching.']
 ],[
 ['Python','Py','Python','I use Python for machine learning experiments, image classification and automation.','gtm'],
 ['Large Language Models (LLMs)','chat','LLMs','MindMate uses LLaMA 2 to produce responses that reflect the conversation.','mind'],
 ['RAG Pipelines','layers','RAG','I’m connecting EchoLoved to documents and recorded memories through retrieval and vector search.','echo'],
 ['Prompt Engineering','>_','Prompts','I designed prompts to help MindMate respond to changes in conversational tone.','mind'],
 ['Claude API','claude','Claude API','I use the Claude API to bring language model responses into software workflows.'],
 ['Google Gemini API (2.5 Flash)','spark','Gemini','Gemini 2.5 Flash analyzes an image and suggests a descriptive filename for WordPress.','rename'],
 ['Transformers','nodes','Transformers','I used a transformer to classify the emotional tone of messages in MindMate.','mind'],
 ['TensorFlow','TF','TensorFlow','I built the vision classifier for our automated waste sorter with TensorFlow.','sort'],
 ['CNN','grid','CNN','A convolutional neural network identifies material categories in the camera feed.','sort'],
 ['SQL','db','SQL','I write queries that join, filter and summarize structured data.'],
 ['MongoDB','leaf','MongoDB','I used MongoDB to record sorting events and recycling incentives in Thooyazh.','sort'],
 ['Databricks','layers','Databricks','I worked on model experiments and inference pipelines for MindMate in Databricks.','mind']
 ],[
 ['Embedded C','C','Embedded C','I write firmware that reads sensors and controls hardware.'],
 ['C / C++','C++','C / C++','My C++ algorithm translates digitized finger sensor readings into text.','glove'],
 ['ESP32','chip','ESP32','I used ESP32 controllers for accident alerts and industrial motor automation.','alert'],
 ['Arduino','∞','Arduino','Arduino reads the flex sensors on the translation glove.','glove'],
 ['Raspberry Pi','chip','Pi','A Raspberry Pi connects the image classifier to the waste sorter’s servos.','sort'],
 ['RTOS','clock','RTOS','I use real-time operating system concepts to schedule time-sensitive tasks.'],
 ['MQTT','nodes','MQTT','MQTT carries accident alerts from the gateway to the web dashboard.','alert'],
 ['LoRa (SX1278) & RF Modules','radio','LoRa & RF','We used LoRa signal strength to estimate a zone when GPS was unavailable.','alert'],
 ['UART & RS485','wave','UART / RS485','I use serial communication to exchange data between controllers and peripherals.'],
 ['PCB Design & Circuit Testing','pcb','PCB design','I plan circuit layouts and test hardware before field installation.'],
 ['Battery Management Systems (BMS)','battery','BMS','At EV Hub, I checked cell voltage differences and studied battery balancing logic.'],
 ['Xilinx, Vivado & MATLAB','M','Vivado','I use Vivado for digital logic on Xilinx devices and MATLAB for analysis.']
 ]
];
const shapes={
 screens:'<rect x="2" y="5" width="24" height="17" rx="2"/><path d="M13 22v5M7 27h11"/><rect x="20" y="12" width="10" height="17" rx="2" fill="var(--cap)"/>',
 shield:'<path d="M16 2l12 5v8Q28 24 16 30Q4 24 4 15V7zM10 15l4 4 8-8"/>',
 speed:'<path d="M3 24a14 14 0 1 1 26 0H3ZM16 21l7-10"/><circle cx="16" cy="21" r="2"/>',
 claude:'<path d="M16 2v28M2 16h28M6 6l20 20M6 26L26 6M3 10l26 12M10 3l12 26M3 22l26-12M10 29L22 3"/>',
 battery:'<rect x="2" y="8" width="25" height="16" rx="3"/><path d="M30 13v6M8 13v6m5-6v6m5-6v6"/>',
 atom:'<g><ellipse rx="14" ry="5.3" cx="16" cy="16"/><ellipse rx="14" ry="5.3" cx="16" cy="16" transform="rotate(60 16 16)"/><ellipse rx="14" ry="5.3" cx="16" cy="16" transform="rotate(-60 16 16)"/><circle cx="16" cy="16" r="2" fill="currentColor"/></g>',
 node:'<path d="M16 2l12 7v14l-12 7L4 23V9z"/><path d="M11 22V12l10 10V12"/>',
 leaf:'<path d="M16 1Q-1 22 16 28Q33 22 16 1Z" fill="currentColor"/><path d="M16 12v17" stroke="var(--cap)"/>',
 editor:'<circle cx="16" cy="16" r="14" fill="currentColor"/><path d="M10 9v14m5-14h7m-7 7h7m-7 7h7" stroke="var(--cap)" stroke-width="3"/>',
 bag:'<path d="M6 10L26 7l3 22L3 27ZM10 9Q13 -6 20 8M19 14Q11 13 16 18T13 23"/>',
 cart:'<path d="M2 5h4l4 16h14l5-12H8"/><circle cx="12" cy="26" r="2"/><circle cx="22" cy="26" r="2"/>',
 chip:'<rect x="6" y="6" width="20" height="20" rx="4"/><rect x="12" y="12" width="8" height="8"/><path d="M11 2v4m5 0V2m5 0v4M11 26v4m5 0v-4m5 0v4M2 11h4m0 5H2m0 5h4m20-10h4m0 5h-4m0 5h4"/>',
 signal:'<path d="M4 27V20m8 7V15m8 12V9m8 18V4" stroke-width="4"/>',
 pcb:'<path d="M5 2v11l8 8v9M16 2v12l8 8v8M25 3v7"/><circle cx="25" cy="13" r="3"/>',
 clock:'<circle cx="16" cy="16" r="13"/><path d="M16 7v10l6 3"/>',
 radio:'<path d="M3 10Q16 -1 29 10M7 15Q16 7 25 15M11 20Q16 16 21 20"/><circle cx="16" cy="25" r="2"/>',
 sat:'<path d="M16 29Q-6 4 16 3Q38 4 16 29Z"/><circle cx="16" cy="13" r="4"/>',
 wave:'<path d="M3 15v4m5-10v14m5-20v26m6-21v16m5-13v9m5-6v4" stroke-width="3"/>',
 sim:'<rect x="2" y="3" width="11" height="9" rx="2"/><rect x="19" y="20" width="11" height="9" rx="2"/><path d="M7 12v12h12M13 8h11v12"/>',
 db:'<ellipse cx="16" cy="8" rx="12" ry="5"/><path d="M4 8v16C4 31 28 31 28 24V8M4 16c0 7 24 7 24 0"/>',
 cup:'<path d="M4 13H23V19Q22 26 14 26T4 19ZM23 14Q33 14 27 20L23 21M12 10q-4-4 0-7m5 7q-4-4 0-7"/>',
 eye:'<path d="M2 16Q16 -4 30 16Q16 36 2 16Z"/><circle cx="16" cy="16" r="5"/>',
 grid:'<path d="M4 4h24v24H4zM4 12h24M4 20h24M12 4v24M20 4v24"/>',
 chat:'<path d="M5 5h22q3 0 3 3v12q0 4-4 4H12l-7 5v-5q-3 0-3-3V9q0-4 3-4ZM8 12h16M8 17h10"/>',
 spark:'<path d="M15 1Q16 16 30 16Q16 17 15 31Q14 17 1 16Q14 16 15 1Z" fill="currentColor"/>',
 layers:'<path d="M16 2l14 8-14 7L2 10ZM2 16l14 8 14-8M2 22l14 8 14-8"/>',
 nodes:'<circle cx="16" cy="6" r="4"/><circle cx="6" cy="25" r="4"/><circle cx="26" cy="25" r="4"/><path d="M8 21l6-11m4 0l6 11M10 25h12"/>'
};
const keyboard=$('#keys'), channels=$$('.channels button'), keys='qwerasdfzxcv';
let bank=0;
function setSkill(i){

 const [name,,legend,description,related]=banks[bank][i];
 $('.live-skill').innerHTML=`<h3>${name}</h3><p>${description}</p>`;
 $('.lcd span').textContent=legend;
 if(related){
   const work=projects.find(p=>p.asset===related);
   const link=document.createElement('button');
   link.textContent='View '+work.name;
   link.className='inline-work';
   link.onclick=()=>openCase(related);
   $('.live-skill').append(link);
 }
 [...keyboard.children].forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
 if(!reduce.matches){
   $('.live-skill').animate([{opacity:.3,translate:'0 9px'},{opacity:1,translate:'0 0'}],{duration:300});
   keyboard.children[i].animate([{translate:'0 0'},{translate:'0 5px'},{translate:'0 0'}],{duration:240});
 }
}
function setBank(n){
 bank=n;
 channels.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===bank)));
 $('.knob').style.setProperty('--turn',(-55+n*112)+'deg');
 keyboard.replaceChildren();
 banks[n].forEach(([name,icon,legend],i)=>{
   const b=document.createElement('button');b.className='key';
   b.setAttribute('aria-label',name);b.title=name+' ('+keys[i].toUpperCase()+')';
   const shape=icon==='git'?'<svg><use href="#github"/></svg>':shapes[icon]?`<svg viewBox="0 0 32 32">${shapes[icon]}</svg>`:`<b class="symbol-${icon==='W'?'wordpress':'text'}">${icon}</b>`;
   b.innerHTML=`<span class="cap"><span aria-hidden="true">${shape}</span><small>${legend==='Transformers'?'Trans&shy;formers':legend==='WordPress'?'Word&shy;Press':legend==='JavaScript'?'Java&shy;Script':legend==='TensorFlow'?'Tensor&shy;Flow':legend==='Databricks'?'Data&shy;bricks':legend}</small></span>`;
   b.onclick=()=>{
     setSkill(i);
     const output=$('.live-skill');
     if(innerWidth<=760 && output.getBoundingClientRect().top<$('header').offsetHeight)output.scrollIntoView({block:'start'});
   };
   keyboard.append(b);
   if(!reduce.matches)b.animate([{transform:'translateY(-12px) rotateX(40deg)',opacity:.2},{transform:'none',opacity:1}],{delay:i*20,duration:340,fill:'backwards'});
 });
 setSkill(0);
}
channels.forEach((b,i)=>b.onclick=()=>setBank(i));
$('.knob').onclick=()=>setBank((bank+1)%banks.length);
document.addEventListener('keydown',e=>{
 if(current!=='skills'||!e.target.closest('#skills')||e.altKey||e.ctrlKey||e.metaKey||e.repeat||$('dialog[open]')||e.target.matches('input,textarea,[contenteditable]'))return;
 const i=keys.indexOf(e.key.toLowerCase());
 if(i>=0&&e.key.length===1)setSkill(i);
});
setBank(0);

// Compact text index for people who want to scan the entire stack at once.
banks.forEach((group,n)=>{
 const list=document.createElement('section');
 const title=document.createElement('h3');title.textContent=channels[n].textContent;
 list.append(title);
 group.forEach(([name],i)=>{
  const button=document.createElement('button');button.textContent=name;
  button.onclick=()=>{
   $('#skill-list').close();setBank(n);setSkill(i);
   keyboard.children[i].focus({preventScroll:true});
   $('.live-skill').scrollIntoView({block:'center'});
  };
  list.append(button);
 });
 $('#bank-index').append(list);
});
$('#browse-skills').onclick=()=>{$('#skill-list').showModal();$('#skill-list').scrollTop=0};
