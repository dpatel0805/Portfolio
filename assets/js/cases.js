const studies={
 OpenSpot:{
 type:'Senior capstone · Full-stack development',
 problem:'Students could drive all the way to a campus garage before finding out it was full. We wanted to answer one question before they left home. Which garage still has space?',
 role:'I worked on the web application that turned garage counts into a decision students could make at a glance. I helped connect the dashboard to live occupancy data and displayed available spaces alongside total capacity for each garage.',
 process:'The dashboard puts the number of open spaces first and uses a capacity bar to make garages easy to compare. Our team used YOLOv8 and OpenCV to track cars at the garage entrance. The backend processed entry and exit events, updated the count in Supabase and exposed the latest figures through Flask.',
 images:[['dashboard.jpg','The dashboard puts available spaces and capacity on the same card.'],['system.jpg','How an entry or exit changes the count students see.']],
 demo:'Camera test showing vehicle detection in the garage.',
 outcome:'We demonstrated a working dashboard that reflected occupancy changes from the backend. Reliable entry and exit detection remained the main challenge for a campus rollout.'
 },
 'Tampa City Ballet':{
 type:'UX audit · Website redesign proposal',
 overview:'A website redesign proposal for Tampa City Ballet focused on improving usability, visual hierarchy, navigation, and overall user experience.',
 originalProcess:'Conducted a UX critique of the existing website, identified areas for improvement, and developed redesign concepts through wireframing and visual exploration.',
 problem:'A visitor looking for a show or considering membership had to sort through competing messages. Page layouts changed across the site, and sponsor logos often competed with the main content.',
 role:'I audited the site, mapped the needs of prospective audiences and supporters, and translated my recommendations into a redesign proposal and membership wireframe.',
 process:'I grouped visitor tasks into a consistent navigation bar, giving Shows, Donate and Membership their own entries. On the membership page, I led with why someone might join, then paired the benefits with a photograph of the community.',
 images:[['audit.jpg','My audit identified crowded pages and inconsistent layouts.'],['membership.jpg','Membership wireframe with a shared navigation bar and a clear opening question.']],
 outcome:'I delivered a proposal and a wireframe that show how the same navigation and content hierarchy could work across the site. The live link below opens the original site for comparison.'
 },
 'When Fans Get Too Attached':{
 type:'Computational research · Agent-based modeling',
 overview:'An agent-based simulation that explores how parasocial relationships between fans and online personalities evolve over time.',
 problem:'Fans can see the same public figure every day and develop very different levels of attachment. How might emotional intelligence and repeated interactions shape that difference over time?',
 role:'I built the agent-based model in Python with Mesa and analyzed changes in attachment across simulation runs. I also worked on the interactive view that lets a viewer change the assumptions behind a run.',
 process:'I represented fans as individual agents and made fan characteristics, celebrity traits and environmental influences adjustable. I tracked attachment over time and paired the agent grid with summary statistics so viewers could compare individual behavior with the group.',
 images:[['research-detail.webp','A simulation in progress. The controls define the scenario, and the grid shows individual agents.']],
 demo:'Recorded simulation with adjustable parameters.',
 outcome:'Hien Tran and I presented the research at the University of Tampa’s spring 2026 CSSME symposium. The simulation let us compare how attachment evolved under different assumptions. Its results describe modeled behavior and cannot predict how a specific fan will respond.'
 }
}
function caseStudy(name,p,media,links){
 const s=studies[name]
 const block=(title,text)=>'<h3>'+title+'</h3><p>'+text+'</p>'
 const visuals=s.images.map(([file,caption])=>'<figure><img src="assets/images/'+file+'" alt="'+caption+'"><figcaption>'+caption+'</figcaption></figure>').join('')
 return '<h2 id="project">'+name+'</h2><small>'+s.type+'</small>'+block('Overview',s.overview||p.overview)+block('The problem',s.problem)+block('My contribution',s.role)+block('Tools used',p.tools)+block('Process',s.originalProcess||p.process)+ '<p>'+s.process+'</p>'+visuals+(s.demo?'<figure>'+media+'<figcaption>'+s.demo+'</figcaption></figure>':'')+block('Outcome',p.outcome)+'<p>'+s.outcome+'</p>'+'<div class="sources">'+links.map(l=>'<a href="'+l.url+'" target="_blank" rel="noopener">'+l.title+'</a>').join('')+'</div>'
}
