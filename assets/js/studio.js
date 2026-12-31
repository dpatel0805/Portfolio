const notes=[
 ['How I work','Tampa City Ballet','I start with the next decision','Before drawing a layout, I try to finish one task on the existing site. For Tampa City Ballet, I wanted to know what I’d get as a member. That question gave me a way to judge every element competing for attention on the page.','In the wireframe, I put “Why Become a Member” first and gave Membership a permanent place in the navigation. I use a wireframe to see whether the words and their order make sense before I work on the visual details.'],
 ['Design engineering','OpenSpot','What happens when the data changes?','A parking dashboard is easy to draw with a single number. It gets interesting when a car leaves the garage. What changes on screen, and how does a student know which garage to choose?','With OpenSpot, I worked on connecting the interface to live counts. Showing open spaces next to capacity made it possible to compare garages of different sizes. I enjoy following a change in the data all the way to what someone sees.'],
 ['Creative coding','Vector Mandala','Drawing with a rule','In Illustrator, I build an image one shape at a time. With code, I can draw a shape once and decide how it should repeat.','For Vector Mandala, I used JavaScript and HTML5 Canvas to position shapes around a center. A small change in the angle changes the whole composition. I like working this way because I can see the effect of a mathematical decision immediately.']
]
for(let i=0;i<8;i++)$('#flower').insertAdjacentHTML('beforeend','<ellipse cx="32" cy="19" rx="7" ry="14" transform="rotate('+45*i+' 32 32)"/>')
document.querySelectorAll('.notes button').forEach((b,i)=>{
 const [title,project,heading,lead,body]=notes[i]
 const icon=b.querySelector('svg')
 function play(){
 if(reduce.matches)return
 const ease=[.2,.75,.3,1]
 if(i===0)Array.from(icon.children).forEach((el,j)=>animate(el,{x:[0,[14,-14,0][j],0],rotate:[0,90,180]},{duration:1.15,ease}))
 if(i===1)Array.from(icon.children).forEach((el,j)=>animate(el,{y:[0,-10,0]},{duration:.68,delay:.1*j,ease}))
 if(i===2)animate(icon,{rotate:[0,90],scale:[1,1.18,1]},{duration:1,ease})
 }
 b.onpointerenter=play
 b.onfocus=play
 b.onpointerdown=()=>{if(!reduce.matches)animate(b,{scale:[1,.955,1]},{duration:.32})}
 inView(b,()=>{play()})
 b.onclick=()=>{
 $('article').innerHTML='<h2 id="project">'+title+'</h2><h3>'+heading+'</h3><p>'+lead+'</p><p>'+body+'</p><button class="noteLink">View '+project+'</button>'
 $('.noteLink').onclick=()=>{
 modal.close()
 if(!document.querySelector('[data-name="'+project+'"]'))tabs[0].click()
 document.querySelector('[data-name="'+project+'"]').click()
 }
 modal.showModal();modal.scrollTop=0
 }
})
if(!reduce.matches){
 inView('#gallery button, .signature, .notes button',el=>{animate(el,{opacity:[0,1],y:[20,0]},{duration:.55,ease:[.25,.8,.3,1]})})
 document.querySelectorAll('details').forEach(el=>el.ontoggle=()=>{if(el.open)animate(el.querySelector('p'),{opacity:[0,1],y:[-6,0]},{duration:.32})})
}
