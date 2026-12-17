const $=s=>document.querySelector(s)
for(const name of ['Python','FastAPI','Playwright','Selenium','Postman','JMeter','Git']){
 const icon=name==='JMeter'?'apachejmeter':name.toLowerCase()
 $('#logos').innerHTML+='<div><img src="assets/'+icon+'.svg" alt="">'+name+'</div>'
}
const projects=[
 ['QA / E-commerce','EduShop','193 manual test cases, 200 REST API test cases, and 36 documented defects.',null],
 ['AI agent / Gemini','WhatsApp Translation Assistant','A Gemini agent that translates Arabic and English text, voice notes, and attachments in WhatsApp. Built with Python and FastAPI.','agent-translate'],
 ['Python / Windows','H SPACE','A bilingual desktop app for managing vehicles, driver history, office records, and backups.','Limousine-Management-System'],
 ['Python / OpenCV','People Counter','A computer vision project that counts people in video footage.','my-first-project']]
for(const [tag,title,summary,repo] of projects){
 const card=document.createElement(repo?'a':'button')
 card.innerHTML='<i>'+(repo?'\u2197':'+')+'</i><small>'+tag+'</small><h3>'+title+'</h3><p>'+summary+'</p>'
 if(repo)card.href='https://github.com/Adhamqaneer/'+repo
 else card.onclick=()=>{
 $('dialog small').textContent='EduShop / QA case study'
 $('dialog h2').textContent='Testing under load'
 $('dialog p').textContent='I automated login, registration, search, and cart scenarios using Selenium WebDriver, C#, MSTest, and test data from Excel. I then simulated up to 300 concurrent users in JMeter, tracked p95 response times and error rates, and documented a defect that let shoppers order more stock than was available.'
 $('dialog').showModal()
 }
 $('#cards').append(card)
}
function menu(open){
 $('#links').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
 $('#menu').textContent=open?'\xd7':'\u2630'
}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'))
$('header').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)})
function highlight(){
 let current='home'
 for(const section of document.querySelectorAll('section[id]'))if(section.getBoundingClientRect().top<=150)current=section.id
 if(innerHeight+scrollY>=document.body.scrollHeight-2)current='contact'
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current))
}
addEventListener('scroll',highlight);highlight()
function clearTouch(){
 $('.timeline .touched')?.classList.remove('touched')
}
document.addEventListener('pointerdown',clearTouch)
document.addEventListener('keydown',clearTouch)
document.addEventListener('pointerup',event=>{
 if(event.pointerType==='touch') event.target.closest('.timeline > li')?.classList.add('touched')
})
