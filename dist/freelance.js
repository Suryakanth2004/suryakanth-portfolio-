(() => {
  // The owner-only preview can reach Studio before its custom domain is connected.
  if (location.hostname === 'suryakanth-r-portfolio.shakti-7969.chatgpt.site') {
    document.querySelectorAll('[data-studio-link]').forEach(a => {
      a.href = 'https://suryakanth-freelance.shakti-7969.chatgpt.site/';
    });
  }

  const root = document.getElementById('sk-studio');
  const link = root.querySelector('.sk-jump');
  const screen = root.querySelector('canvas');
  const ctx = screen.getContext('2d');
  if (!ctx) return;

  const slow = matchMedia('(prefers-reduced-motion: reduce)');
  const {round, sin, cos} = Math;
  const box = (x,y,w,h,c) => {
    ctx.fillStyle = c;
    ctx.fillRect(round(x),round(y),round(w),round(h));
  };
  function tree(x,y,h,color) {
    box(x,y-h,1,h,color);
    for(let j=2;j<h-1;j++){
      const w = Math.floor(j*.23)-(j%4===0?1:0);
      if(w>0) box(x-w,y-h+j,2*w+1,1,color);
    }
  }

  function paint(t) {
    // Each pixel is a whole canvas unit. The screen scales with the computer.
    const wave = sin(t*Math.PI);
    const sky = ctx.createLinearGradient(0,0,0,78);
    sky.addColorStop(0,'#362f91');
    sky.addColorStop(.38,'#ad549b');
    sky.addColorStop(.74,'#ff7445');
    sky.addColorStop(1,'#ffd460');
    box(0,0,176,112,sky);
    for(let i=1;i<42;i++){
      const u = (i*47)%176, v = (i*13)%35;
      box(u,v,1,1,'#fff1beac');
      if(i%7===0 && sin(t*12+i)>.3){
        box(u-1,v,3,1,'#fffbe4'); box(u,v-1,1,3,'#fffbe4');
      }
    }
    const sunY = 45-8*wave;
    for(let j=-17;j<=17;j++){
      if(j>4 && j%4===0)continue;
      const r=round(Math.sqrt(289-j*j));
      box(68-r,sunY+j,r*2+1,1,j<0?'#fff9b6':'#ffd36b');
    }
    for(let i=0;i<12;i++){
      const x=((i*29+10*t)%206)-20, y=12+((i*9)%37);
      box(x,y,8+i%5*3,1,'#ffc08b99');
      box(x+6,y-1,5,1,'#ffbd9999');
    }
    for(let i=0;i<3;i++){
      const x=99+36*t+i*8,y=30+i*3+sin(t*8+i)*2,wing=round(sin(t*24+i));
      box(x,y,2,1,'#331843');box(x-2,y+wing,2,1,'#331843');box(x+2,y+wing,2,1,'#331843');
    }
    // Snow ridges and the lake.
    for(let z=0;z<3;z++){
      for(let x=0;x<176;x++){
        const slope=Math.abs(x-81)*(.22-z*.015);
        const y=round(65+z*7-slope+sin(x*.103+z*4)*5+cos(x*.26+z)*2+sin(x*1.77));
        box(x,y,1,90-y,['#954379','#543483','#302669'][z]);
        if(z===0 && y<57)box(x,y,1,1+round(1.4+sin(x*.58)),'#ffae7b');
      }
    }
    box(0,77,176,35,'#543686');
    for(let j=0;j<34;j++){
      const size=round(14+sin(j*21)*6+j*.23);
      box(70-size,77+j,2*size,1,j<9?'#fa8854':'#b64c81');
      const shine=sin(j*23+t*18)*9;
      box(60+shine,77+j,8+j%9,1,j%3?'#ffb75b':'#fff5a2');
      box((j*61)%171,77+j,6+j%12,1,'#eb85b9');
    }
    for(let x=0;x<176;x++){
      const left=x<75;
      const y=round(left?78+x*.55:73+(176-x)*.41);
      if(y>=112)continue;
      box(x,y,1,112-y,'#171940');
      if(x%4===0)tree(x,y+1,5+round(4+4*cos(x*3)),'#171940');
    }
    for(const [x,h] of [[0,56],[11,50],[20,36],[29,26],[39,19],[160,44],[145,30],[132,21],[172,68]]) {
      tree(x,112,h,'#0b102c');
    }
  }

  let frame=0;
  function still() {
    cancelAnimationFrame(frame);
    frame=0;
    paint(0);
  }
  function wake() {
    if(slow.matches || document.hidden || frame)return;
    const start=performance.now();
    let last=-100;
    function render(now) {
      const p=(now-start)/3200;
      if(p>=1 || slow.matches){still();return}
      if(now-last>40){paint(.5-.5*cos(2*Math.PI*p));last=now}
      frame=requestAnimationFrame(render);
    }
    frame=requestAnimationFrame(render);
  }
  still();
  link.addEventListener('pointerenter',wake);
  link.addEventListener('focus',wake);
  slow.addEventListener?.('change',still);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)still()});
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting && entry.intersectionRatio>=.22)wake();
      else if(!entry.isIntersecting)still();
    },{threshold:[0,.22]});
    observer.observe(root);
  }
})();
