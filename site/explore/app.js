const $=id=>document.getElementById(id);
const V=$('viewport'), W=$('world'), N=$('nodes'), M=$('map'), L=$('list'), F=$('focus'), R=$('ring');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const d=await fetch('data.json').then(r=>{if(!r.ok)throw Error('Sample data could not load');return r.json()});
const original=d.nodes;
const data=original.slice(), chars=original.filter(n=>n.type==='character');
const stress=new URLSearchParams(location.search).get('stress')==='400';
if(stress){
  const outfits=original.filter(n=>n.type==='outfit');
  for(let i=0;data.length<400;i++){
    const n=outfits[i%outfits.length];
    data.push({...n,id:'stress-'+i,name:n.name+' · test '+i,x:-1800+i%18*215,y:1270+Math.floor(i/18)*300});
  }
  document.querySelector('.hint').textContent='Synthetic stress test · 400 nodes';
}
const byId=new Map(data.map(n=>[n.id,n]));
const characterFor=n=>byId.get(n.character);
for(const c of chars) $('character').add(new Option(c.name,c.id));
for(const c of [...new Set(original.map(n=>n.category))].sort()) $('category').add(new Option(c,c));
for(const t of ['character','outfit','pose','portrait']) $('type').add(new Option(t[0].toUpperCase()+t.slice(1),t));

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const state={q:'',character:'',category:'',type:'',mode:'canvas',selected:null};
const nodes=new Map(), pointers=new Map();
let camera, stack=[], saved=null, filtered=data, raf=0, motion=0, drag=null, lastPinch=null, suppressed=0;
let frameTimes=[], collect=false, lastFrame=0, needsLocate=false;
function announce(s){$('live').textContent=s}
function element(tag,cls,text){
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  if(text)el.textContent=text;
  return el;
}

// Art direction for the 19 illustrated looks and portraits. Coordinates describe
// the centre of a print, relative to the opening look. The canon is read-only.
const prints={
  'liam-portrait':[-720,-33,184,234,'silk'],
  'ethnic-robe':[-720,277,184,261,'pink'],
  uniform:[-720,-338,184,234,'sky'],
  'vadim-portrait':[-513,-361,174,220,'sky'],
  'chinese-set':[-513,-66,174,253,'pink'],
  'suit-professional':[-513,237,174,236,'gray'],
  'menswear-1':[-280,-247,190,261,'oat'],
  'dasha-portrait':[-280,63,190,238,'silk'],
  'wufu-jiaoling':[-280,370,190,257,'oat'],
  mecha:[0,-386,218,270,'plum'],
  dress:[0,0,248,348,'iris'],
  'menswear-2':[0,451,218,287,'sky'],
  'katrina-portrait':[280,-289,190,245,'pink'],
  qipao:[280,37,190,284,'violet'],
  'masha-portrait':[280,362,190,244,'oat'],
  'daily-casual':[513,-357,174,231,'iris'],
  'evening-gown':[513,-45,174,270,'silk'],
  festival:[513,265,174,240,'wine'],
  sleepwear:[720,-13,184,270,'sky']
};
const colors={
  iris:['#d6c8ef','#8876ab'],oat:['#f4ebd9','#baa492'],pink:['#ffe9eb','#b47f8c'],
  sky:['#e7edf5','#8d9caf'],silk:['#f4eced','#b0a6bd'],plum:['#b79ec9','#5e496f'],
  gray:['#dedede','#797885'],violet:['#a090b7','#392947'],wine:['#ae8391','#643d50']
};
const poses=original.filter(n=>n.type==='pose');
const demos=original.filter(n=>n.type==='outfit'&&!n.asset);
function layout(n){
  if(prints[n.id])return prints[n.id];
  if(n.type==='character'){
    const height=n.height*2.2;
    return [(chars.indexOf(n)-2)*300,-640-height/2,178,height];
  }
  if(n.type==='pose')return [(poses.indexOf(n)-3.5)*218,809,165,204];
  if(demos.includes(n)){
    const [x,y]=[[-512,536],[720,-327],[720,291]][demos.indexOf(n)];
    return [x,y,168,202];
  }
  return [n.x,n.y,166,223];
}
const boxes=new Map(data.map(n=>{
  const [x,y,w,h,tone]=layout(n);
  return [n.id,{x,y,w,h,tone}];
}));
const hasFilter=()=>Boolean(state.q||state.type||state.category||state.character);
const kind=n=>n.type[0].toUpperCase()+n.type.slice(1);
const title=n=>n.type==='portrait'?characterFor(n).name:n.name;
function description(n){
  if(n.type==='character')return [n.height+' cm',n.age+' yr','EU '+n.shoe];
  if(n.type==='portrait')return ['Portrait C'];
  if(!n.asset)return [n.type==='pose'?'Pose concept':'Design sample',characterFor(n)?.name].filter(Boolean);
  return [characterFor(n).name,n.category];
}
function thumb(n,detail=false){
  const t=element('div','thumb '+n.type);
  const palette=colors[boxes.get(n.id).tone];
  if(palette){
    t.style.setProperty('--light',palette[0]);
    t.style.setProperty('--dark',palette[1]);
  }
  if(n.asset){
    const im=new Image();
    im.alt='';im.draggable=false;im.decoding='async';
    if(!detail)im.loading='lazy';
    im.src=(detail||n.id==='dress')&&n.detail?n.detail:n.asset;
    t.append(im);
  }else{
    const p=element('div','placeholder',n.name);
    p.append(element('small','',n.type==='pose'?'Pose concept':'Design sample'));t.append(p);
  }
  return t;
}
function caption(n,detail=false){
  const c=element('div','caption'),s=element('small');
  const text=title(n),info=description(n);
  if(!detail&&n.type==='character')info.length=1;
  info.forEach((item,i)=>{if(i)s.append(element('i'));s.append(item)});
  c.append(element(detail?'h1':'strong',text.length>14?'long':'',text),s);
  return c;
}
function mkNode(n){
  const {w,h}=boxes.get(n.id);
  const b=element('button','node '+n.type+(n.id==='dress'?' cover':''));
  b.dataset.id=n.id;
  b.setAttribute('aria-label',[title(n),kind(n),...description(n)].join(', '));
  b.style.width=w+'px';b.style.height=h+'px';
  b.append(thumb(n),caption(n));
  b.onclick=e=>{if(!e.detail||performance.now()>=suppressed)openFocus(n.id,b)};
  return b;
}

function home(){
  stop();
  const w=V.clientWidth,h=V.clientHeight;
  const z=clamp(Math.min(w/1440,h/900),Math.min(.77,w/440,h/600),2);
  camera={x:w/2,y:h*.459,z};
  state.selected=null;
  schedule();
}
function bounds(items){
  const all=items.map(n=>boxes.get(n.id));
  return {
    left:Math.min(...all.map(b=>b.x-b.w/2))-14,right:Math.max(...all.map(b=>b.x+b.w/2))+14,
    top:Math.min(...all.map(b=>b.y-b.h/2))-14,bottom:Math.max(...all.map(b=>b.y+b.h/2))+56
  };
}
const field=bounds(original);
const spanX=field.right-field.left+52,spanY=field.bottom-field.top+40;
let extent=bounds(data);
function fit(){
  if(!filtered.length)return;
  stop();
  const {left,right,top,bottom}=extent,w=V.clientWidth,h=V.clientHeight;
  const z=Math.min((w-36)/(right-left),Math.max(150,h-175)/(bottom-top),1);
  camera={z,x:w/2-(left+right)/2*z,y:h/2-(top+bottom)/2*z};
  schedule();announce('Fit all matching references');
}
function moveTo(n){
  stop();
  const b=boxes.get(n.id),w=V.clientWidth,h=V.clientHeight;
  const z=Math.min(1.05,(w-48)/b.w,Math.max(130,h-195)/b.h);
  camera={z,x:w*.5-b.x*z,y:h*.46-b.y*z};
  schedule();
}
function schedule(){if(!raf)raf=requestAnimationFrame(render)}
function stop(){if(motion){cancelAnimationFrame(motion);motion=0}}
function zoomAt(f,x,y){
  const z=clamp(camera.z*f,Math.min(camera.z,.18),2.7),ratio=z/camera.z;
  camera.x=x-(x-camera.x)*ratio;camera.y=y-(y-camera.y)*ratio;camera.z=z;
  schedule();
}
function pan(x,y){camera.x+=x;camera.y+=y;schedule()}

// Wrap only when the join is outside the viewport. A given reference has
// one DOM node, including at the seam. Fit, filters and stress use finite bounds.
function axis(size,offset,min,max,period,padding){
  const z=camera.z,center=(size/2-offset)/z;
  const wrap=!hasFilter()&&!stress&&size/z+padding<period;
  const target=wrap?center-period*Math.round((center-(min+max)/2)/period):clamp(center,min,max);
  return {wrap,offset:target===center?offset:size/2-target*z,project:value=>wrap?value+Math.round((target-value)/period)*period:value};
}
function render(){
  raf=0;
  if(collect){
    const now=performance.now();
    if(lastFrame)frameTimes.push(now-lastFrame);
    lastFrame=now;
  }
  const w=V.clientWidth,h=V.clientHeight,z=camera.z;
  if(!w||!h)return;
  const ax=axis(w,camera.x,extent.left,extent.right,spanX,265);
  const ay=axis(h,camera.y,extent.top,extent.bottom,spanY,445);
  camera.x=ax.offset;camera.y=ay.offset;
  W.style.transform='translate3d('+camera.x+'px,'+camera.y+'px,0) scale('+z+')';
  const visible=new Set();
  let closest=null,distance=Infinity;
  for(const n of filtered){
    const b=boxes.get(n.id),x=ax.project(b.x),y=ay.project(b.y);
    const sx=camera.x+x*z,sy=camera.y+y*z;
    if(Math.abs(sx-w/2)>(w+b.w*z)/2+150||Math.abs(sy-h/2)>(h+b.h*z)/2+150)continue;
    visible.add(n.id);
    let item=nodes.get(n.id);
    if(!item){item=mkNode(n);N.append(item);nodes.set(n.id,item)}
    item.style.left=x+'px';item.style.top=y+'px';
    const onScreen=sx>=0&&sx<=w&&sy>60&&sy<h-50;
    item.tabIndex=onScreen?0:-1;
    const dx=Math.abs(sx-w/2)/w,dy=Math.abs(sy-h*.46)/h;
    item.classList.toggle('far',z>.55&&dx>.455);
    item.classList.toggle('near-edge',z>.55&&dx>.31&&dx<=.455);
    const dist=Math.hypot(dx*w,dy*h);
    if(onScreen&&dist<distance){distance=dist;closest=n.id}
  }
  for(const [id,item] of nodes){
    if(!visible.has(id)){item.remove();nodes.delete(id)}
    else item.classList.toggle('current',id===closest);
  }
  if(!saved)state.selected=closest;
  V.classList.toggle('overview',z<.55);
  V.classList.toggle('detail',z>=1.2);
  $('zoom').value=Math.round(z*100)+'%';
  $('level').textContent=filtered.length+' samples';
  if(!$('mini').hidden)drawMap(ax.wrap,ay.wrap);
  V.dataset.camera=JSON.stringify(camera);V.dataset.rendered=String(nodes.size);
}
function drawMap(wrapX,wrapY){
  const ctx=M.getContext('2d'),{width:w,height:h}=M,{left,right,top,bottom}=extent;
  const sx=x=>(x-left)/(right-left)*w,sy=y=>(y-top)/(bottom-top)*h;
  ctx.clearRect(0,0,w,h);
  for(const n of filtered){
    const b=boxes.get(n.id);
    ctx.fillStyle=n.type==='character'?'#e2bc80':n.asset?'#b9a1e2':'#70627c';
    ctx.fillRect(sx(b.x)-2,sy(b.y)-2,4,4);
  }
  const {x,y,z}=camera;
  ctx.strokeStyle='#f4eefc';
  for(const dx of wrapX?[-spanX,0,spanX]:[0]){
    for(const dy of wrapY?[-spanY,0,spanY]:[0]){
      ctx.strokeRect(sx(-x/z+dx),sy(-y/z+dy),V.clientWidth*w/z/(right-left),V.clientHeight*h/z/(bottom-top));
    }
  }
}
M.onclick=e=>{
  const b=M.getBoundingClientRect(),{left,right,top,bottom}=extent;
  stop();
  camera.x=V.clientWidth/2-(left+(e.clientX-b.left)/b.width*(right-left))*camera.z;
  camera.y=V.clientHeight/2-(top+(e.clientY-b.top)/b.height*(bottom-top))*camera.z;
  schedule();
};
function toggleMap(open){
  $('mini').hidden=!open;$('locator').setAttribute('aria-expanded',open);
  if(open)schedule();
}
$('locator').onclick=()=>toggleMap($('mini').hidden);
$('fit').onclick=()=>{fit();toggleMap(false);V.focus({preventScroll:true})};

function matches(n){
  const q=state.q.toLowerCase();
  return (!state.character||n.character===state.character||n.cluster===state.character)
    &&(!state.type||n.type===state.type)&&(!state.category||n.category===state.category)
    &&(!q||[n.name,n.category,n.type,characterFor(n)?.name,n.status].join(' ').toLowerCase().includes(q));
}
function resultList(){
  const head=element('div','list-head'),grid=element('div','list-grid');
  head.append(element('h2','','Gallery'),element('span','',filtered.length+(filtered.length===1?' sample reference':' sample references')));
  const order=n=>!n.asset?3:n.type==='portrait'?0:n.type==='outfit'?1:2;
  for(const n of filtered.slice().sort((a,b)=>order(a)-order(b))){
    const b=element('button','list-card');
    b.dataset.id=n.id;
    b.append(thumb(n),element('strong','',title(n)),element('small','',description(n).join(' · ')));
    b.onclick=()=>openFocus(n.id,b);
    grid.append(b);
  }
  L.replaceChildren(head,grid);
  L.scrollTop=0;
}
function setMode(mode){
  closePanel();toggleMap(false);stop();
  if(saved)exitFocus(false);
  const gallery=mode==='list';
  const change=mode!==state.mode;
  state.mode=mode;
  $('app').classList.toggle('gallery',gallery);
  L.hidden=!gallery;V.hidden=gallery;$('navigation').hidden=gallery;
  $('mode').setAttribute('aria-pressed',gallery);$('explore').setAttribute('aria-pressed',!gallery);
  if(gallery&&change)resultList();
  if(!gallery){
    if(needsLocate){
      if(!hasFilter())home();
      else if(filtered.length)moveTo(filtered[0]);
      needsLocate=false;
    }
    schedule();
  }
}
$('mode').onclick=()=>setMode('list');
$('explore').onclick=()=>setMode('canvas');
$('home').onclick=()=>{setMode('canvas');clearFilters()};
function closePanel(){
  $('panel').hidden=true;
  for(const id of ['find','filter'])$(id).setAttribute('aria-expanded','false');
}
function openPanel(id){
  const closing=$(id).getAttribute('aria-expanded')==='true';
  closePanel();
  if(closing)return;
  if(saved)exitFocus(false);
  toggleMap(false);stop();
  $('panel').hidden=false;$('options').hidden=id==='find';
  $(id).setAttribute('aria-expanded','true');
  $(id==='find'?'search':'character').focus();
}
$('find').onclick=()=>openPanel('find');
$('filter').onclick=()=>openPanel('filter');
function dismissPanel(){
  const opener=$('options').hidden?'find':'filter';
  closePanel();$(opener).focus();
}
$('close').onclick=dismissPanel;
document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('#panel,.actions'))closePanel();
  if(!e.target.closest('#locator,#mini'))toggleMap(false);
});
function updateFilters(){
  filtered=data.filter(matches);
  V.classList.toggle('filtered',hasFilter());
  extent=bounds(filtered.length?filtered:data);
  $('show').textContent='Show '+filtered.length+(filtered.length===1?' result':' results');
  $('show').disabled=!filtered.length;
  $('summary').hidden=!hasFilter();
  $('summary').textContent=filtered.length+(filtered.length===1?' result':' results')+'  ×';
  $('find').classList.toggle('active',Boolean(state.q));
  $('filter').classList.toggle('active',Boolean(state.character||state.category||state.type));
  document.querySelector('.hint').hidden=hasFilter();
  $('empty').hidden=Boolean(filtered.length);
  if(state.mode==='list'){needsLocate=true;resultList()}
  else if(!hasFilter())home();
  else if(filtered.length)moveTo(filtered[0]);
  else schedule();
  announce(filtered.length+' matching references');
}
const fields=['search','character','category','type'];
for(const id of fields)$(id).addEventListener(id==='search'?'input':'change',()=>{
  state[id==='search'?'q':id]=$(id).value.trim();
  updateFilters();
});
function clearFilters(){
  for(const id of fields)$(id).value=state[id==='search'?'q':id]='';
  updateFilters();
}
$('clear').onclick=clearFilters;
$('clear-empty').onclick=$('summary').onclick=()=>{clearFilters();closePanel()};
function locateResult(){
  if(!filtered.length)return;
  closePanel();
  if(state.mode==='list'){L.querySelector('.list-card')?.focus();return}
  moveTo(filtered[0]);
  requestAnimationFrame(()=>nodes.get(filtered[0].id)?.focus({preventScroll:true}));
}
$('search').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();locateResult()}};
$('show').onclick=()=>{
  closePanel();
  if(state.mode==='list')L.querySelector('.list-card')?.focus();
  else if(filtered.length===1)locateResult();
  else {fit();V.focus({preventScroll:true})}
};

function relation(a,b){
  if(a.id===b.id)return null;
  if(a.type==='character'&&b.type==='character'&&Math.abs(a.height-b.height)<=5)
    return {reason:'Height difference · '+Math.abs(a.height-b.height)+' cm',score:52};
  if(a.type==='outfit'&&b.type==='outfit'&&a.category===b.category)
    return {reason:'Same category · '+a.category,score:88};
  if(a.character&&a.character===b.character){
    if(b.type==='portrait')return {reason:'Character portrait',score:100};
    if(b.type==='character')return {reason:'Character profile',score:96};
    return {reason:'Same character',score:77};
  }
  if(a.type==='outfit'&&b.type==='pose'&&a.poses?.includes(b.pose)||b.type==='outfit'&&a.type==='pose'&&b.poses?.includes(a.pose))
    return {reason:'Compatible sample pose',score:84};
  if(a.type==='pose'&&b.type==='pose'&&a.category===b.category)return {reason:'Same pose category',score:60};
  return null;
}
function related(n){
  const ranked=original.map(b=>({n:b,r:relation(n,b)})).filter(x=>x.r)
    .sort((a,b)=>Number(Boolean(b.n.asset))-Number(Boolean(a.n.asset))||b.r.score-a.r.score||a.n.id.localeCompare(b.n.id));
  // Show different looks before repeating the same identity as both a portrait and a base sheet.
  if(n.type==='outfit'&&ranked.filter(x=>x.n.type==='outfit'&&x.n.asset).length>=5){
    const looks=ranked.filter(x=>x.n.type!=='character');
    const first=[],rest=[];
    for(const x of looks)(first.some(y=>y.n.category===x.n.category)?rest:first).push(x);
    return first.concat(rest).slice(0,6);
  }
  return ranked.slice(0,6);
}
const slots=[[430,202],[1010,202],[260,434],[1180,434],[430,677],[1010,677]];
function ray(x,y){
  const line=document.createElementNS('http://www.w3.org/2000/svg','line');
  const dot=document.createElementNS('http://www.w3.org/2000/svg','path');
  const dx=x-720,dy=y-434;
  line.setAttribute('x1',720+dx*.27);line.setAttribute('y1',434+dy*.27);
  line.setAttribute('x2',x);line.setAttribute('y2',y);
  dot.setAttribute('d','M0 -6Q1 -1 6 0Q1 1 0 6Q-1 1 -6 0Q-1 -1 0 -6');
  dot.setAttribute('transform','translate('+(720+dx*.57)+' '+(434+dy*.57)+')');
  $('rays').append(line,dot);
}
function focusLayout(from){
  const n=byId.get(stack.at(-1)),rel=related(n);
  state.selected=n.id;
  $('links').style.visibility=rel.length?'visible':'hidden';
  R.replaceChildren();$('rays').replaceChildren();
  const center=element('article','focus-card');
  center.tabIndex=-1;center.dataset.id=n.id;
  center.setAttribute('aria-label',[n.name,...description(n),n.status].join(', '));
  center.append(thumb(n,true),caption(n,true));R.append(center);
  rel.forEach(({n:b,r},i)=>{
    const [x,y]=slots[rel.length<=2?i+2:i];
    const button=element('button','related');
    button.dataset.id=b.id;
    button.style.setProperty('--x',x/1440*100+'%');button.style.setProperty('--y',y/9+'%');
    button.style.setProperty('--delay',(90+i*22)+'ms');
    button.append(thumb(b),element('strong','',title(b)),element('span','reason',r.reason));
    button.onclick=()=>openFocus(b.id,button);
    R.append(button);ray(x,y);
  });
  $('history').replaceChildren();
  stack.forEach((id,i)=>{
    const b=element('button','',byId.get(id).name);
    b.onclick=()=>{stack.length=i+1;focusLayout()};
    $('history').append(b);
  });
  $('history').hidden=$('back').hidden=stack.length===1;
  $('history').scrollLeft=$('history').scrollWidth;
  $('total').textContent=rel.length?rel.length+(rel.length===1?' related reference':' related references'):'No related samples yet';
  F.scrollTop=0;center.focus({preventScroll:true});
  announce(n.name+' · '+$('total').textContent);
  if(!reduce.matches&&from){
    const art=center.firstChild,to=art.getBoundingClientRect();
    const dx=from.left+from.width/2-to.left-to.width/2,dy=from.top+from.height/2-to.top-to.height/2;
    art.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+from.height/to.height+')',opacity:.6},
      {transform:'none',opacity:1}],{duration:360,easing:'cubic-bezier(.22,.75,.25,1)'});
  }
}
function openFocus(id,origin){
  const from=origin.querySelector('.thumb').getBoundingClientRect();
  stop();closePanel();toggleMap(false);
  if(!saved){
    saved={camera:{...camera},mode:state.mode,selection:state.selected,origin};
    V.inert=L.inert=true;
    F.hidden=$('breadcrumbs').hidden=false;$('navigation').hidden=true;
    $('app').classList.add('focusing');
    $('exit').querySelector('span').textContent=state.mode==='list'?'Back to gallery':'Back to canvas';
  }
  stack.push(id);focusLayout(from);
}
function exitFocus(restore=true){
  if(!saved)return;
  const s=saved;
  saved=null;stack=[];
  F.hidden=$('breadcrumbs').hidden=true;V.inert=L.inert=false;
  $('app').classList.remove('focusing');
  $('navigation').hidden=s.mode==='list';
  camera=s.camera;state.selected=s.selection;
  if(restore){
    s.origin.focus({preventScroll:true});
    if(!reduce.matches)(s.mode==='list'?L:V).animate([{opacity:.45},{opacity:1}],{duration:190});
  }
  announce(s.mode==='list'?'Returned to gallery':'Returned to canvas');
}
$('exit').onclick=()=>exitFocus();
$('back').onclick=()=>{if(stack.length>1){stack.pop();focusLayout()}};
const pt=e=>({x:e.clientX,y:e.clientY,t:performance.now()});
function pin(){const [a,b]=[...pointers.values()];return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)}}
V.addEventListener('pointerdown',e=>{if(saved||state.mode!=='canvas'||e.button!==0&&e.pointerType==='mouse')return;stop();pointers.set(e.pointerId,pt(e));if(pointers.size===1)drag={id:e.pointerId,start:pt(e),last:pt(e),vx:0,vy:0,moved:false};if(pointers.size===2){lastPinch=pin();drag=null;V.classList.add('dragging');suppressed=performance.now()+500;for(const id of pointers.keys())try{V.setPointerCapture(id)}catch{}}});
V.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;pointers.set(e.pointerId,pt(e));if(pointers.size===2){let p=pin();if(lastPinch&&lastPinch.d>0){pan(p.x-lastPinch.x,p.y-lastPinch.y);zoomAt(p.d/lastPinch.d,p.x,p.y)}lastPinch=p;suppressed=performance.now()+400;return}
 if(!drag||drag.id!==e.pointerId)return;let p=pt(e), dx=p.x-drag.last.x,dy=p.y-drag.last.y;if(!drag.moved&&Math.hypot(p.x-drag.start.x,p.y-drag.start.y)>6){drag.moved=true;V.classList.add('dragging');try{V.setPointerCapture(e.pointerId)}catch{};dx=p.x-drag.start.x;dy=p.y-drag.start.y}
 if(drag.moved){const dt=Math.max(8,p.t-drag.last.t);drag.vx=.45*drag.vx+.55*dx/dt;drag.vy=.45*drag.vy+.55*dy/dt;pan(dx,dy);suppressed=performance.now()+350;}drag.last=p});
function release(e,cancel=false){if(!pointers.has(e.pointerId))return; pointers.delete(e.pointerId);lastPinch=null;V.classList.remove('dragging');if(pointers.size){const [id,p]=[...pointers][0];drag={id,start:p,last:p,vx:0,vy:0,moved:true};return}
 if(drag?.moved){suppressed=performance.now()+350;if(!cancel&&!reduce.matches&&performance.now()-drag.last.t<110){let vx=clamp(drag.vx,-2.7,2.7),vy=clamp(drag.vy,-2.7,2.7),last=performance.now();function tick(t){let dt=Math.min(34,t-last);last=t;pan(vx*dt,vy*dt);let decay=Math.exp(-dt/165);vx*=decay;vy*=decay;if(Math.hypot(vx,vy)>.025)motion=requestAnimationFrame(tick);else motion=0}motion=requestAnimationFrame(tick)}}drag=null;}
V.addEventListener('pointerup',e=>release(e));V.addEventListener('pointercancel',e=>release(e,true));V.addEventListener('lostpointercapture',e=>release(e,true));
V.addEventListener('wheel',e=>{e.preventDefault();stop();let scale=e.deltaMode===1?16:e.deltaMode===2?V.clientHeight:1;if(e.ctrlKey||e.metaKey)zoomAt(Math.exp(-e.deltaY*scale*.002),e.clientX,e.clientY);else pan(-e.deltaX*scale,-e.deltaY*scale)},{passive:false});
function zoomCenter(f){stop();zoomAt(f,V.clientWidth/2,V.clientHeight/2)}
$('plus').onclick=()=>zoomCenter(1.25);
$('minus').onclick=()=>zoomCenter(.8);
$('reset').onclick=()=>{if(hasFilter())fit();else home();announce('View reset')};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(!$('panel').hidden)dismissPanel();
    else if(!$('mini').hidden){toggleMap(false);$('locator').focus()}
    else if(saved)exitFocus();
    else if(hasFilter())clearFilters();
    return;
  }
  if(e.ctrlKey||e.metaKey||e.altKey||['INPUT','SELECT'].includes(e.target.tagName))return;
  if(e.key==='/'){e.preventDefault();openPanel('find');return}
  if(saved||state.mode!=='canvas'||!$('panel').hidden)return;
  const delta={ArrowLeft:[80,0],ArrowRight:[-80,0],ArrowUp:[0,80],ArrowDown:[0,-80]}[e.key];
  if(delta){stop();pan(...delta)}
  else if(e.key==='+'||e.key==='=')zoomCenter(1.25);
  else if(e.key==='-')zoomCenter(.8);
  else if(e.key==='0')$('reset').click();
  else return;
  e.preventDefault();
});
let size=[innerWidth,innerHeight];
addEventListener('resize',()=>{
  const dx=(innerWidth-size[0])/2,dy=(innerHeight-size[1])*.459;
  size=[innerWidth,innerHeight];
  if(saved){saved.camera.x+=dx;saved.camera.y+=dy}
  pan(dx,dy);
});
updateFilters();
window.eidomaQA={
  get:()=>({camera:{...camera},selected:state.selected,mode:state.mode,stack:stack.slice(),rendered:nodes.size,matching:filtered.length,semantic:camera.z<.55?'OVERVIEW':camera.z>1.2?'DETAIL':'WARDROBE'}),
  startFrames:()=>{collect=true;frameTimes=[];lastFrame=0},
  stopFrames:()=>{collect=false;return frameTimes.slice()},
  relations:id=>related(byId.get(id)).map(({n,r})=>({id:n.id,reason:r.reason}))
};
