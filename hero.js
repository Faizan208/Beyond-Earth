/* R3 cinematic controller — all rendering uses native browser APIs. */
(function () {
  'use strict';
  const timeline = document.getElementById('hero');
  const stage = document.getElementById('cinematic-stage');
  const canvas = document.getElementById('stars');
  const orb = document.getElementById('orb-control');
  if (!timeline || !stage || !canvas || !orb) return;
  const ctx = canvas.getContext('2d');
  const cursor = document.getElementById('custom-cursor');
  const chapter = document.getElementById('chapter-copy');
  const selector = document.getElementById('world-selector');
  const chapterFrames = Array.from(orb.querySelectorAll('.chapter-world'));
  const actions = document.getElementById('opening-actions');
  const heading = document.getElementById('opening-copy');
  const cue = document.getElementById('scroll-cue');
  const frames = Array.from(orb.querySelectorAll('.world-frame'));
  const preview = document.getElementById('orb-preview');
  const status = document.getElementById('world-status');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 760px)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  let width=0, height=0, stars=[], frame=0, visible=true;
  let progress=0, target=0, reveal=0, wanted=0;
  const chapterKeys=['living','ocean','planets','galaxy'];
  let chapterIndex=-1;
  let worldIndex=0, suppressPreview=false, swapping=false, swapTimer=0;
  let rx=50, ry=65, px=0, py=0, sx=0, sy=0, lastTime=0;
  const clamp = (n,min=0,max=1) => Math.max(min,Math.min(max,n));
  function smooth(a,b,x) { const t=clamp((x-a)/(b-a)); return t*t*(3-2*t); }
  function set(name,value) { stage.style.setProperty(name,value); }
  function resize() {
    width=stage.clientWidth; height=stage.clientHeight;
    const ratio=Math.min(devicePixelRatio||1,1.5);
    canvas.width=Math.round(width*ratio); canvas.height=Math.round(height*ratio);
    if(ctx) ctx.setTransform(ratio,0,0,ratio,0,0);
    // Deterministic placement: no random jumps while scrolling.
    stars=Array.from({length:width<760?35:80},(_,i)=>({x:((i*127.83)%997)/997*width,y:((i*331.91)%991)/991*height,r:.35+(i%7)*.12,phase:i*2.39}));
    updateTarget();
    renderState(); drawStars(0);
  }
  function updateTarget() {
    const offset=-timeline.getBoundingClientRect().top;
    target=clamp(offset/(height*1.04));
    const next=clamp(Math.floor((offset/height-0.78)/0.67),0,3);
    if(offset/height>=0.64 && next!==chapterIndex) selectScene(next);
    if(offset/height<0.64) chapterIndex=-1;
    if(motion.matches) {progress=target; renderState();}
  }
  function drawStars(time) {
    if(!ctx)return;
    ctx.clearRect(0,0,width,height);
    for(const star of stars) {
      const a=motion.matches?.35:.32+.24*Math.sin(time*.001+star.phase);
      ctx.fillStyle=`rgba(225,237,231,${a})`;
      ctx.beginPath();ctx.arc(star.x+sx*8,star.y+sy*8,star.r,0,Math.PI*2);ctx.fill();
    }
  }
  function renderState() {
    const p=progress, shift=smooth(.08,.88,p), second=smooth(.53,.93,p);
    const open=1-smooth(.08,.42,p), galaxy=smooth(.22,.77,p);
    set('--open-opacity',open); set('--chapter-opacity',second); set('--galaxy',galaxy);
    set('--moon-opacity',1-smooth(.22,.85,p)*.35); // Lunar position never moves; only light fades.
    set('--orb-left',`${50+(mobile.matches?0:10)*shift}%`);
    set('--orb-top',`${(mobile.matches?51:63)+(mobile.matches?-21:-11)*shift}%`);
    set('--orb-scale',1+(mobile.matches?.20:.88)*shift);
    set('--px',`${sx*10}px`);set('--py',`${sy*7}px`);
    set('--tilt-x',`${-sy*(1-shift)*2.5}deg`);set('--tilt-y',`${sx*(1-shift)*3.5}deg`);
    if(p>.15) wanted=0;
    orb.style.setProperty('--reveal-radius',`${reveal}%`);
    orb.style.setProperty('--reveal-size',`${orb.clientWidth * reveal / 100}px`);
    orb.style.setProperty('--reveal-x',`${rx}%`);orb.style.setProperty('--reveal-y',`${ry}%`);
    orb.classList.toggle('revealing',reveal>1 && p<.15);
    const active=p>.64;
    selector.inert=!active; selector.setAttribute('aria-hidden',String(!active));
    chapter.inert=!active;chapter.setAttribute('aria-hidden',String(!active));
    actions.inert=open<.2; actions.setAttribute('aria-hidden',String(open<.2));
    heading.setAttribute('aria-hidden',String(open<.2));
    orb.disabled=p>.15; orb.tabIndex=p>.15?-1:0;
    document.getElementById('chapter-number').textContent=active?'02':'01';
    document.getElementById('index-progress').style.width=`${p*100}%`;
    cue.href=active?['#chapter-ocean','#chapter-planets','#chapter-cosmos','#journey'][Math.max(0,chapterIndex)]:'#chapter-two';
    document.getElementById('cue-text').textContent=active?(chapterIndex===3?'Explore the destinations':'Next world'):'Scroll to discover';

  }
  const worldStories = {
    living: ['Discover worlds\nbeyond the ordinary', 'From the first signs of life to the vastness of the cosmos, discover the extraordinary worlds that inspire our night expeditions.'],
    ocean: ['Beneath the surface', 'Life thrives in hidden worlds. Discover the wonder of Earth’s natural rhythms and the mysteries that emerge after dark.'],
    planets: ['Beyond our horizon', 'Look up from Earth. Our guided astronomy experiences bring distant planets and the night sky a little closer.'],
    galaxy: ['Into the infinite', 'Millions of distant stars fill the darkness. Follow the Milky Way through our stargazing and night-photography experiences.']
  };
  function selectScene(index) {
    chapterIndex=index;const scene=chapterKeys[index];
    for (const image of chapterFrames) image.classList.toggle('is-selected', image.dataset.scene === scene);
    for (const control of selector.querySelectorAll('button')) {const active=control.dataset.scene===scene;control.classList.toggle('is-active',active);control.setAttribute('aria-pressed',String(active));}
    document.getElementById('journey-headline').textContent=worldStories[scene][0];
    document.getElementById('journey-description').textContent=worldStories[scene][1];
    const copy=document.getElementById('chapter-narrative');copy.classList.remove('world-enter');void copy.offsetWidth;copy.classList.add('world-enter');
  }
  for(const button of selector.querySelectorAll('button')) button.addEventListener('click',()=>{
    const index=chapterKeys.indexOf(button.dataset.scene);selectScene(index);
    window.scrollTo({top:timeline.offsetTop+height*(1.04+index*.67),behavior:'instant'});
  });
  function tick(now) {
    frame=0; if(!visible||document.hidden)return;
    const dt=lastTime?Math.min(50,now-lastTime):16;lastTime=now;
    const ease=1-Math.exp(-dt/100);
    progress+=(target-progress)*(motion.matches?1:ease);
    sx+=(px-sx)*(motion.matches?1:ease);sy+=(py-sy)*(motion.matches?1:ease);
    reveal+=(wanted-reveal)*(motion.matches?1:1-Math.exp(-dt/145));
    if(Math.abs(wanted-reveal)<.1)reveal=wanted;
    renderState();drawStars(now);frame=requestAnimationFrame(tick);
  }
  function playback() {
    if(frame)cancelAnimationFrame(frame);frame=0;lastTime=0;
    if(visible&&!document.hidden)frame=requestAnimationFrame(tick);
  }
  function scan(event) {
    if(progress>.15||event.pointerType==='touch')return;
    const box=orb.getBoundingClientRect();
    rx=clamp((event.clientX-box.left)/box.width)*100;
    ry=clamp((event.clientY-box.top)/box.height)*100;
    if(!suppressPreview && !swapping)wanted=57;
  }
  function nextWorld() { return (worldIndex+1)%frames.length; }
  function preparePreview() { preview.src=frames[nextWorld()].src; }
  function settleWorld() {
    clearTimeout(swapTimer);
    for(let i=0;i<frames.length;i++) {
      frames[i].classList.toggle('is-current',i===worldIndex);
      frames[i].classList.remove('is-outgoing');
    }
    swapping=false;
    preparePreview();
  }
  orb.addEventListener('pointerenter',scan);orb.addEventListener('pointermove',scan);
  orb.addEventListener('pointerleave',()=>{wanted=0;suppressPreview=false;});
  orb.addEventListener('click',()=>{
    if(progress>.15)return;
    // If clicks arrive quickly, settle the preceding transition, then advance exactly once.
    if(swapping)settleWorld();
    const old=frames[worldIndex];
    worldIndex=nextWorld();
    old.classList.replace('is-current','is-outgoing');
    frames[worldIndex].classList.add('is-current');
    const label=frames[worldIndex].dataset.label;
    orb.setAttribute('aria-label','Explore another world. Current world: '+label+'.');
    status.textContent=label;
    suppressPreview=true;wanted=0;swapping=true;
    if(motion.matches)settleWorld();
    else swapTimer=setTimeout(settleWorld,620);
  });
  preparePreview();
  document.addEventListener('pointermove',event=>{
    if(event.pointerType!=='mouse'||!fine.matches||motion.matches)return;
    const r=stage.getBoundingClientRect();px=clamp((event.clientX-r.left)/r.width)*2-1;py=clamp((event.clientY-r.top)/r.height)*2-1;
    cursor.style.left=event.clientX+'px';cursor.style.top=event.clientY+'px';
    cursor.classList.toggle('scanning',!!event.target.closest('#orb-control')&&!orb.disabled);
    cursor.classList.toggle('target',!!event.target.closest('a,button'));
    document.body.classList.add('cursor-active');
  },{passive:true});
  document.addEventListener('pointerout',event=>{if(!event.relatedTarget){document.body.classList.remove('cursor-active');px=py=0;}});
  window.addEventListener('blur',()=>{document.body.classList.remove('cursor-active');px=py=0;});
  window.addEventListener('scroll',updateTarget,{passive:true});
  window.addEventListener('resize',resize,{passive:true});
  document.addEventListener('visibilitychange',playback);
  motion.addEventListener('change',()=>{if(motion.matches){px=py=sx=sy=0;document.body.classList.remove('cursor-active');}updateTarget();playback();});
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;playback();}).observe(timeline);
  document.body.classList.add('cinematic-ready');
  resize();playback();
})();
