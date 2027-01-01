const jobs=[
<<<<<<< Updated upstream
=======
<<<<<<< HEAD
['Junior Web Developer & Designer','University of Tampa · Dec 2024 – Dec 2026','I built pages and forms for 15+ departments in the Office of Marketing and Communications. I also reorganized content during site migrations, tested navigation and fixed broken links.'],
['Math & Computer Science Peer Tutor','University of Tampa · Jan 2024 – Dec 2026','I worked with 20+ students each week across five courses, helping them debug programs and reason through algorithms and math problems.'],
['Social Media Manager','Girls Who Code · Aug 2024 – Dec 2026','I designed graphics and scheduled posts across three platforms for 15+ coding workshops and campus events.'],
['Supplemental Instructor','University of Tampa · Jan 2024 – May 2024','I helped students practice math concepts and work through problems step by step.']]
=======
>>>>>>> Stashed changes
{
 title:'Junior Web Developer & Designer',
 organization:'University of Tampa · Office of Marketing and Communications · Dec 2024 – Dec 2026',
 bullets:[
 'Developed and optimized websites for 15+ university departments using HTML5, CSS3, Adobe Creative Cloud, and Adobe Experience Manager (AEM), supporting front-end development, content management, and website performance.',
 'Designed and implemented webpages and Formstack digital forms, improving UI/UX, navigation, and information architecture.',
 'Used Salesforce Experience Cloud to manage and update digital content, maintain consistent branding, and support user-friendly experiences across university web platforms.',
 'Supported website migrations and quality assurance (QA) through content restructuring, functional testing, broken-link audits, and troubleshooting.',
 'Contributed to digital marketing and communications by managing branded web content, developing promotional pages, and maintaining consistent messaging across university websites.'
 ],
 skills:'HTML5 · CSS3 · Adobe Experience Manager (AEM) · Salesforce Experience Cloud · Formstack · UI/UX · QA · Digital Marketing'
},
{
 title:'Math & Computer Science Peer Tutor',
 organization:'UTampa Center for Mathematics · University of Tampa · Jan 2024 – Dec 2026',
 bullets:[
 'Provided individual and group tutoring in mathematics and computer science courses.',
 'Simplified complex concepts and supported students in developing confidence, problem-solving abilities, and academic success.'
 ],
 skills:'Problem Solving · Debugging · Technical Communication · Analytical Thinking'
},
{
 title:'Social Media Manager',
 organization:'Girls Who Code · Aug 2024 – Dec 2026',
 bullets:[
 'Created and managed social media content and marketing campaigns to promote events and increase student engagement.',
 'Collaborated on outreach initiatives and analyzed engagement metrics to strengthen content strategy and community growth.'
 ],
 skills:'Content Strategy · Graphic Design · Digital Marketing · Community Engagement'
},
{
 title:'Supplemental Instructor',
 organization:'UTampa College of Social Sciences, Mathematics & Education · Jan 2024 – May 2024',
 bullets:[
 'Assisted the professor during College Algebra classes and supported students through personalized guidance and test corrections.',
 'Reinforced key mathematical concepts to help students strengthen their understanding and academic performance.'
 ],
 skills:'Mathematics · Instruction · Problem Solving · Mentorship · Communication'
}]
<<<<<<< Updated upstream
=======
>>>>>>> 61940ad631ddb5ad698efe3e941bf2bbd1056cd8
>>>>>>> Stashed changes
const $=s=>document.querySelector(s)
$('#jobs').innerHTML=jobs.map(({title,organization,bullets,skills})=>'<details><summary>'+title+'<small>'+organization+'</small></summary><ul style="margin: 14px 0 0; padding-left: 1.3rem; color: #696967; line-height: 1.6;">'+bullets.map(item=>'<li style="margin-bottom: .7rem;">'+item+'</li>').join('')+'</ul><p><strong>Skills</strong> · '+skills+'</p></details>').join('')
const collection=[
['Self Portrait',1,'Vector illustration','Illustrator','SelfPortrait2.webp'],
['Stranger Things',1,'Photo composite','Photoshop','StrangerThings3.webp'],
['The Wave',2,'Frame-by-frame animation','Fresco','frame6.webp'],
['Northern Lights',3,'Generative landscape','HTML5 Canvas'],
['SHE',2,'Animated short','Fresco','frame18.webp'],
['Sanskrit',3,'Interactive type','HTML5 Canvas'],
['Brain vs Heart',3,'Character animation','JavaScript'],
['Vector Mandala',3,'Generative drawing','HTML5 Canvas'],
['Heart',2,'Pixel animation','Photoshop','GIFHeart.gif'],
['Catch some Butterflies',3,'Browser game','JavaScript'],
['Typography',3,'Type study','HTML5 & CSS','type']
]
const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)')
const posterObserver=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting&&!motionPreference.matches) target.play().catch(()=>{})
 else target.pause()
}),{threshold:0.15})
function preparePosters(){
 document.querySelectorAll('video.poster-video').forEach(video=>{
  if(video.dataset.observed)return
  video.dataset.observed='true'
  posterObserver.observe(video)
 })
}
motionPreference.addEventListener('change',()=>document.querySelectorAll('video.poster-video').forEach(video=>{
 if(motionPreference.matches)video.pause()
 else if(video.getBoundingClientRect().bottom>0&&video.getBoundingClientRect().top<innerHeight)video.play().catch(()=>{})
}))
function gallery(filter){
 document.querySelectorAll('#gallery video.poster-video').forEach(video=>posterObserver.unobserve(video))
 const list=collection.filter(row=>!filter||row[1]===filter)
 $('#gallery').innerHTML=list.map(([name,group,kind,tool,file],i)=>{
 const src=file||work[name].video+'.webp'
 const video=work[name].video
 const art=src==='type'?'<span class="letter">A<i>a</i></span>':video
   ? '<video class="poster-video" autoplay muted loop playsinline preload="metadata" poster="assets/images/'+src+'" aria-hidden="true"><source src="assets/videos/'+video+'.mp4" type="video/mp4"></video>'
   : '<img loading="lazy" alt="" src="assets/images/'+src+'">'
 const wide=(!filter&&[2,7,10].includes(i))||(filter===2&&i===0)
 return '<button class="'+(wide?'wide':'')+'" data-name="'+name+'"><span class="art">'+art+'</span><span class="caption">'+name+'<small>'+kind+' · '+tool+'</small></span></button>'
 }).join('')
 preparePosters()
}
gallery(0)
const tabs=[...document.querySelectorAll('.filters button')]
tabs.forEach((b,i)=>b.onclick=()=>{tabs.forEach(t=>t.setAttribute('aria-pressed',t===b));gallery(i)})
const modal=$('dialog')
document.addEventListener('click',e=>{
const name=e.target.closest('[data-name]')?.dataset.name
if(!name)return
const p=work[name]
let media=p.video?'<video controls playsinline preload="metadata" poster="assets/images/'+p.video+'.webp" src="assets/videos/'+p.video+'.mp4"></video>':p.gif?'<img src="assets/images/GIFHeart.gif" alt="Pixel heart animation">':''
if(p.images)media=p.images.map((file,i)=>'<img alt="'+name+' '+(i===0?'source photograph':i===p.images.length-1?'finished artwork':'scene')+'" src="assets/images/'+file.split('/').pop().replace('.jpg','.webp')+'">').join('')
const links=[...(p.links||[])]
if(p.github)links.push({title:'GitHub',url:p.github})
$('article').innerHTML=studies[name]?caseStudy(name,p,media,links):'<h2 id="project">'+name+'</h2><small>'+p.type+'</small><h3>Overview</h3><p>'+p.overview+'</p>'+media+'<h3>Tools used</h3><p>'+p.tools+'</p><h3>Process</h3><p>'+p.process+'</p><h3>Outcome</h3><p>'+p.outcome+'</p>'+links.map(l=>'<a href="'+l.url+'" target="_blank" rel="noopener">'+l.title+'</a>').join('')
modal.showModal();modal.scrollTop=0
})
modal.onclick=e=>{if(e.target===modal && !modal.matches(':hover'))modal.close()}
modal.onclose=()=>{if(modal.open)return;$('article').innerHTML=''}
