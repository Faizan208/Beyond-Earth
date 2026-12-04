/* Chapter 03: catalogue-backed interactive atlas. Native DOM and SVG only. */
(function () {
  'use strict';
  const scene = document.getElementById('destination-scene');
  const list = document.getElementById('destination-tours');
  if (!scene || !list || typeof tours === 'undefined') return;
  const buttons = Array.from(scene.querySelectorAll('.collection-button'));
  const nodes = document.getElementById('atlas-nodes');
  const route = document.getElementById('atlas-route');
  const traveler = document.getElementById('atlas-traveler');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const maps = {
    Astronomy: { points:[[145,245],[288,119],[454,158]], path:'M145 245 Q203 148 288 119 T454 158' },
    Adventure: { points:[[139,170],[300,254],[452,91]], path:'M139 170 Q216 289 300 254 T452 91' },
    Nature: { points:[[144,104],[306,211],[468,139]], path:'M144 104 Q222 201 306 211 T468 139' }
  };
  let frame=0, visible=true, pointerX=0, pointerY=0, x=0,y=0,last=0, distance=0, length=1;
  const stars=document.getElementById('atlas-stars');
  for(let i=0;i<78;i++){
    const star=document.createElementNS('http://www.w3.org/2000/svg','circle');
    star.setAttribute('cx',String(18+(i*137.51)%564));star.setAttribute('cy',String(16+(i*71.19)%348));star.setAttribute('r',i%13===0?'1.25':'.55');star.setAttribute('opacity',i%13===0?'.65':'.25');stars.append(star);
  }
  function selectTour(tour){
    for(const control of scene.querySelectorAll('[data-tour]')){
      const active=control.dataset.tour===tour.id;control.classList.toggle('is-active',active);control.setAttribute('aria-pressed',String(active));
    }
    document.getElementById('atlas-tour-id').textContent=tour.id;
    document.getElementById('atlas-tour-capacity').textContent=tour.capacity+' PLACES';
    document.getElementById('atlas-tour-name').textContent=tour.name;
    document.getElementById('atlas-tour-desc').textContent=tour.description;
    document.getElementById('atlas-tour-price').textContent='PKR '+tour.price.toLocaleString('en-PK');
    const detail=scene.querySelector('.atlas-detail');detail.classList.remove('is-changing');void detail.offsetWidth;detail.classList.add('is-changing');
  }
  function renderCollection(category){
    const records=tours.filter(tour=>tour.category===category);
    const config=maps[category];
    if(!config||!records.length)return;
    const categoryIndex=buttons.findIndex(button=>button.dataset.category===category)+1;
    document.getElementById('collection-title').textContent=category.toUpperCase();
    document.getElementById('collection-count').textContent=records.length+' EXPERIENCES';
    document.getElementById('atlas-map-count').textContent=String(categoryIndex).padStart(2,'0')+' / 03';
    document.getElementById('atlas-coordinate').textContent=category.toUpperCase()+' / COLLECTION '+String(categoryIndex).padStart(2,'0');
    for(const button of buttons){const active=button.dataset.category===category;button.classList.toggle('is-active',active);button.setAttribute('aria-pressed',String(active));}
    route.setAttribute('d',config.path);length=route.getTotalLength();distance=0;
    const start=route.getPointAtLength(0);traveler.setAttribute('cx',start.x);traveler.setAttribute('cy',start.y);
    list.replaceChildren();nodes.replaceChildren();
    records.forEach((tour,i)=>{
      const label=String(i+1).padStart(2,'0');
      const item=document.createElement('li'), button=document.createElement('button');
      button.type='button';button.className='atlas-tour-button';button.dataset.tour=tour.id;
      for(const content of [label,tour.name,'↗']){const span=document.createElement('span');span.textContent=content;button.append(span);}
      button.addEventListener('click',()=>selectTour(tour));item.append(button);list.append(item);
      const point=config.points[i];if(!point)return;
      const marker=document.createElement('button');marker.type='button';marker.className='atlas-node';marker.dataset.tour=tour.id;marker.setAttribute('aria-label',tour.name);marker.style.left=(point[0]/600*100)+'%';marker.style.top=(point[1]/380*100)+'%';const number=document.createElement('span');number.textContent=label;marker.append(number);marker.addEventListener('click',()=>selectTour(tour));nodes.append(marker);
    });
    selectTour(records[0]);
  }
  for(const button of buttons)button.addEventListener('click',()=>renderCollection(button.dataset.category));
  renderCollection('Astronomy');
  function tick(now){
    frame=0;if(!visible||document.hidden||motion.matches){last=0;return;}
    const rect=scene.getBoundingClientRect();const relative=Math.max(-1,Math.min(1,(innerHeight/2-rect.top-rect.height/2)/(innerHeight/2+rect.height/2)));
    const dt=last?Math.min(50,now-last):16;last=now;const ease=1-Math.exp(-dt/130);
    x+=(pointerX-x)*ease;y+=(relative*25+pointerY*7-y)*ease;
    scene.style.setProperty('--land-x',(x*10).toFixed(2)+'px');scene.style.setProperty('--land-y',y.toFixed(2)+'px');scene.style.setProperty('--chart-x',(x*-5).toFixed(2)+'px');scene.style.setProperty('--chart-y',(-y*.22).toFixed(2)+'px');
    distance=(distance+dt*.024)%(length*2);const position=route.getPointAtLength(distance<=length?distance:2*length-distance);traveler.setAttribute('cx',position.x);traveler.setAttribute('cy',position.y);
    frame=requestAnimationFrame(tick);
  }
  function playback(){if(frame)cancelAnimationFrame(frame);frame=0;last=0;if(visible&&!document.hidden&&!motion.matches)frame=requestAnimationFrame(tick);else if(motion.matches)for(const prop of ['--land-x','--land-y','--chart-x','--chart-y'])scene.style.setProperty(prop,'0px');}
  scene.addEventListener('pointermove',event=>{if(event.pointerType!=='mouse')return;const r=scene.getBoundingClientRect();pointerX=Math.max(-1,Math.min(1,(event.clientX-r.left)/r.width*2-1));pointerY=Math.max(-1,Math.min(1,(event.clientY-r.top)/r.height*2-1));},{passive:true});
  scene.addEventListener('pointerleave',()=>{pointerX=pointerY=0;});
  if('IntersectionObserver'in window){const reveal=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('in-view');reveal.unobserve(entry.target);}},{threshold:.05});document.body.classList.add('destination-ready');document.querySelectorAll('[data-reveal]').forEach(element=>reveal.observe(element));new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;playback();}).observe(scene);}
  document.addEventListener('visibilitychange',playback);motion.addEventListener('change',playback);playback();
})();
