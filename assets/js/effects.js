const {animate,springValue,inView,stagger}=Motion
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const desktop=matchMedia('(hover:hover) and (pointer:fine) and (min-width:761px)')
const labels={'OpenSpot':['Computer vision','Dashboard','Full stack'],'Tampa City Ballet':['UI/UX','Wireframes','Web design'],'When Fans Get Too Attached':['Python','Simulation','Research'],'Personal Website':['Web design','Development','Interaction']}
const float=document.createElement('div')
float.className='tags floating'
float.setAttribute('aria-hidden','true')
document.body.append(float)
const sx=springValue(0,{stiffness:550,damping:42}),sy=springValue(0,{stiffness:550,damping:42})
function paint(){float.style.transform='translate3d('+sx.get()+'px,'+sy.get()+'px,0)'}
sx.on('change',paint);sy.on('change',paint)
let active
function hide(){document.body.classList.remove('tracking');float.style.visibility='hidden';active=null}
function track(e){
 if(!active)return
 const x=Math.max(12,Math.min(innerWidth-float.offsetWidth-14,e.clientX+13))
 const y=Math.max(10,Math.min(innerHeight-float.offsetHeight-12,e.clientY+14))
 const method=float.style.visibility!=='visible'||reduce.matches?'jump':'set'
 sx[method](x);sy[method](y);paint()
 float.style.visibility='visible'
}
function wire(b){
 const n=b.dataset.name,p=work[n],tags=labels[n]||[p.type,p.tools.split(',')[0]]
 const html=[n,...tags].map(t=>'<span>'+t+'</span>').join('')
 b.setAttribute('aria-label',[n,...tags].join(', '))
 if(labels[n])b.insertAdjacentHTML('beforeend','<span class="tags">'+html+'</span>')
 if(labels[n])b.insertAdjacentHTML('beforeend','<span class="caption">'+n+'<small>'+({'OpenSpot':'Full-stack engineering · Computer vision','Tampa City Ballet':'Product design · UX research','When Fans Get Too Attached':'Research & development · Simulation','Personal Website':'Web design · Creative development'})[n]+'</small></span>')
 b.onpointerenter=e=>{
 if(!desktop.matches||modal.open||e.pointerType==='touch')return
 document.body.classList.add('tracking');active=b;float.innerHTML=html;track(e)
 if(!reduce.matches){
 animate(Array.from(float.children),{opacity:[0,1],y:[9,0],scale:[.93,1]},{duration:.23,delay:stagger(.035)})
 animate(b.firstElementChild,{scale:1.022},{type:'spring',stiffness:210,damping:24})
 }
 }
 b.onpointermove=e=>{if(active===b)track(e);else b.onpointerenter(e)}
 b.onpointerleave=()=>{if(active===b)hide();if(!reduce.matches)animate(b.firstElementChild,{scale:1},{duration:.26})}
}
document.querySelectorAll('[data-name]').forEach(wire)
window.addEventListener('scroll',hide,{passive:true})
window.addEventListener('blur',hide)
window.addEventListener('resize',hide)
new MutationObserver(()=>{
 const items=$('#gallery').children
 Array.from(items).forEach(wire)
 if(!reduce.matches)animate(Array.from(items),{opacity:[0,1],y:[12,0]},{duration:.32,delay:stagger(.035)})
}).observe($('#gallery'),{childList:true})
modal.addEventListener('beforetoggle',e=>{
 hide()
 if(e.newState==='open'&&!reduce.matches)animate(modal,{opacity:[0,1],y:[26,0],scale:[.97,1]},{duration:.32,ease:[.2,.8,.2,1]})
})
if(!reduce.matches){
 animate('header > *',{opacity:[0,1],y:[12,0]},{duration:.44,delay:stagger(.055)})
 inView('.featured button, #experience, footer',el=>{animate(el,{opacity:[0,1],y:[25,0]},{duration:.58,ease:[.22,1,.36,1]})})
}
