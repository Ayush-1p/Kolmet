const page=document.body.dataset.page
// Official CRIS listings. Leave the user's journey and personal information in Kolmet.
function showMetroApp(element,device=navigator){
 const android=/Android/i.test(device.userAgent)
 const apple=/iPhone|iPad|iPod/i.test(device.userAgent)||
  (device.platform==='MacIntel'&&device.maxTouchPoints>1)
 const caption=document.createElement('div')
 const title=document.createElement('strong')
 title.textContent='Aamar Kolkata Metro'
 const description=document.createElement('p')
 description.textContent=pick('Official app for QR tickets and smart card top-ups.','কিউআর টিকিট ও স্মার্ট কার্ড রিচার্জের অফিসিয়াল অ্যাপ।','क्यूआर टिकट और स्मार्ट कार्ड रिचार्ज के लिए आधिकारिक ऐप।')
 caption.append(title,description)
 const links=document.createElement('div')
 links.className='metro-stores'
 function storeLink(label,url){
  const a=document.createElement('a')
  a.href=url
  a.target='_blank'
  a.rel='noopener noreferrer'
  a.textContent=label
  a.setAttribute('aria-label','Aamar Kolkata Metro · '+label)
  links.append(a)
 }
 if(!apple)storeLink('Google Play','https://play.google.com/store/apps/details?id=org.cris.kmmts')
 if(!android)storeLink('App Store','https://apps.apple.com/in/app/aamar-kolkata-metro/id6469577611')
 element.replaceChildren(caption,links)
}
document.querySelectorAll('[data-metro-app]').forEach(node=>showMetroApp(node))
const panel=document.createElement('div')
panel.id='tools'
panel.innerHTML='<select id="language" aria-label="'+tr('Language')+'"><option value="en">English</option><option value="bn">বাংলা</option><option value="hi">हिन्दी</option></select><button id="install">'+tr('Install')+'</button>'
document.querySelector((page==='plan'||page==='times'||page==='train')?'.navigation':'header').append(panel)
const language=panel.querySelector('select')
language.value=uiLang
language.onchange=()=>{
 try{localStorage.setItem('kolmet.language',language.value)
 if(page==='plan')window.keepJourney()
 location.reload()}catch{language.value=uiLang;alert('Allow browser storage to change language.')}
}
const tabs=document.createElement('div')
tabs.id='tabs';tabs.setAttribute('role','navigation')
const links=[['index','Home','M3 10L12 3L21 10V21H15V14H9V21H3Z'],['plan','Plan','M5 5H16Q22 5 20 10Q19 12 16 12H8Q3 12 4 16Q4 19 8 19H19M3 3H6V6H3ZM18 18H21V21H18Z'],['plan#map','Map','M3 5L9 3L15 5L21 3V19L15 21L9 19L3 21ZM9 3V19M15 5V21'],['times',pick('Times','সময়','समय'),'M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20M12 6v6l4 2'],['train','3D train','M3 7L12 2L21 7V17L12 22L3 17ZM3 7L12 12L21 7M12 12V22']]
tabs.innerHTML=links.map(([key,name,path])=>'<a data-key="'+key+'" href="'+key.replace(/^([^#]+)/,'$1.html')+'"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="'+path+'"/></svg>'+tr(name)+'</a>').join('')
document.body.append(tabs)
function active(key){for(let el of tabs.children)el.setAttribute('aria-current',el.dataset.key===key?'page':'false')}
active(page)
if(page==='plan'){
 window.kolmetTab=active
 for(const el of tabs.children)if(el.dataset.key.startsWith('plan'))el.onclick=e=>{e.preventDefault();window.plannerView(el.dataset.key.includes('#'))}
}
let installEvent=null
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e})
const hint=document.createElement('dialog')
hint.id='installHelp'
document.body.append(hint)
document.getElementById('install').onclick=async()=>{
 if(installEvent){let e=installEvent;installEvent=null;await e.prompt();return}
 const file=location.protocol==='file:'
 const message=file?pick('This local file is a preview. Open Kolmet over HTTPS or localhost to enable installation and offline caching.','এটি স্থানীয় ফাইলের প্রিভিউ। ইনস্টল ও অফলাইন ব্যবহারের জন্য HTTPS বা localhost থেকে কলমেট খুলুন।','यह स्थानीय फ़ाइल का पूर्वावलोकन है। इंस्टॉल और ऑफलाइन उपयोग के लिए HTTPS या localhost पर कोलमेट खोलें।'):pick('In Chrome or Edge, open the browser menu and choose Install app or Add to Home screen. On iPhone, use Safari → Share → Add to Home Screen. If unavailable, check whether Kolmet is already installed.','Chrome বা Edge মেনু থেকে Install app বা Add to Home screen বাছুন। iPhone-এ Safari → Share → Add to Home Screen। বিকল্প না পেলে আগে ইনস্টল করা আছে কি না দেখুন।','Chrome या Edge के मेन्यू से Install app या Add to Home screen चुनें। iPhone पर Safari → Share → Add to Home Screen चुनें। विकल्प न मिले तो जाँचें कि ऐप पहले से इंस्टॉल है या नहीं।')
 hint.innerHTML='<h2>'+tr('Install')+' · KOLMET</h2><p>'+message+'</p><form method="dialog"><button>OK</button></form>'
 hint.showModal()
}
if('serviceWorker' in navigator&&location.protocol!=='file:'&&isSecureContext)navigator.serviceWorker.register('./sw.js').catch(()=>document.body.dataset.offline='unavailable')
if(page==='index'&&uiLang!=='en'){
 document.title='Kolmet · '+tr(page==='plan'?'Plan a journey':page==='train'?'3D train':'KOLKATA METRO')
 translateTree(document.body)
 new MutationObserver(records=>{for(let rec of records){
 if(rec.type==='attributes')translateTree(rec.target)
 else for(let node of rec.addedNodes)translateTree(node)
 }}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-label','title']})
}

// Only intentionally activated timetable links can leave the current view.
// A touch that starts on another element or becomes a swipe is not a tap.
;(()=>{
 const actions='a[href^="times"],a.timesLink,button.showStops,button.compareNow'
 let press=null
 document.addEventListener('pointerdown',e=>{
  if(!e.isPrimary){if(press)press.moved=true;return}
  press=e.pointerType==='touch'||e.pointerType==='pen'
   ?{id:e.pointerId,x:e.clientX,y:e.clientY,control:e.target.closest(actions),moved:false}
   :null
 },{capture:true,passive:true})
 function recordMove(e){
  if(press?.id===e.pointerId&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>12)press.moved=true
 }
 document.addEventListener('pointermove',recordMove,{capture:true,passive:true})
 document.addEventListener('pointerup',recordMove,{capture:true,passive:true})
 document.addEventListener('pointercancel',e=>{if(press?.id===e.pointerId)press.moved=true},{capture:true,passive:true})
 document.addEventListener('click',e=>{
  const action=e.target.closest(actions)
  if(!action)return
  if(e.detail&&press&&(press.moved||press.control!==action)){
   e.preventDefault()
   e.stopImmediatePropagation()
  }
  press=null
 },true)
 if(page==='times'){
  for(const current of document.querySelectorAll('#primary [aria-current="page"],#tabs [aria-current="page"]')){
   current.addEventListener('click',e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey)e.preventDefault()})
  }
 }
})()