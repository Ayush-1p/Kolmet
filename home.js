(()=>{
    'use strict'
    const one=selector=>document.querySelector(selector)
    const all=selector=>[...document.querySelectorAll(selector)]
    const stations=window.KolmetStations
    const ids=new Map(stations.map(s=>[s.name,s.lines]))
    registerStations(ids)
    const colors={Blue:'#5ca7ff',Green:'#43d8a1',Yellow:'#ffda55',Purple:'#bb8fff',Orange:'#ff9953'}
    const names=Object.keys(colors)
    const words={
     guideLabel:['Route guide','যাত্রাপথ','मार्गदर्शिका'],
     guideTitle:['Kolkata Metro routes and interchanges','কলকাতা মেট্রোর রুট ও লাইন বদল','कोलकाता मेट्रो के रूट और इंटरचेंज'],
     guideIntro:['Choose a journey to see its stations, estimated fare and travel time in Kolmet’s route planner.','স্টেশনের তালিকা, আনুমানিক ভাড়া ও সময় জানতে একটি যাত্রাপথ বেছে নিন।','स्टेशन, अनुमानित किराया और यात्रा का समय देखने के लिए एक रूट चुनें।'],
     railTrip:['Howrah to Sealdah','হাওড়া থেকে শিয়ালদহ','हावड़ा से सियालदह'],
     railDirections:['For Howrah railway station, use Howrah Metro, one stop from Howrah Maidan. Take the Green Line towards Salt Lake Sector V. Sealdah is the third stop, after Mahakaran and Esplanade.','হাওড়া রেলস্টেশনের জন্য হাওড়া মেট্রো ব্যবহার করুন। হাওড়া ময়দান থেকে এটি এক স্টেশন দূরে। সবুজ লাইনে সল্টলেক সেক্টর ফাইভের দিকে যান। মহাকরণ ও এসপ্ল্যানেডের পর তৃতীয় স্টেশন শিয়ালদহ।','हावड़ा रेलवे स्टेशन के लिए हावड़ा मेट्रो स्टेशन चुनें। यह हावड़ा मैदान से एक स्टेशन दूर है। हरी लाइन पर सॉल्ट लेक सेक्टर V की ओर जाएँ। महाकरण और एस्प्लेनेड के बाद तीसरा स्टेशन सियालदह है।'],
     airportTrip:['Kolkata Airport to Park Street','কলকাতা বিমানবন্দর থেকে পার্ক স্ট্রিট','कोलकाता एयरपोर्ट से पार्क स्ट्रीट'],
     airportDirections:['Start at Jai Hind Biman Bandar on the Yellow Line. Change at Noapara to a southbound Blue Line train. Park Street is the stop after Esplanade.','হলুদ লাইনের জয় হিন্দ বিমান বন্দর থেকে রওনা দিন। নোয়াপাড়ায় নীল লাইনের দক্ষিণমুখী ট্রেনে উঠুন। এসপ্ল্যানেডের পরের স্টেশন পার্ক স্ট্রিট।','पीली लाइन पर जय हिंद विमान बंदर से चलें। नोआपाड़ा में नीली लाइन की दक्षिण की ओर जाने वाली ट्रेन लें। एस्प्लेनेड के बाद अगला स्टेशन पार्क स्ट्रीट है।'],
     riverTrip:['Dakshineswar to Howrah Maidan','দক্ষিণেশ্বর থেকে হাওড়া ময়দান','दक्षिणेश्वर से हावड़ा मैदान'],
     riverDirections:['Take the Blue Line to Esplanade, then follow signs for the Green Line towards Howrah Maidan. Stay on the train past Howrah and get off at the last stop.','নীল লাইনে এসপ্ল্যানেড যান। সেখানে সবুজ লাইনের হাওড়া ময়দানগামী ট্রেনে উঠুন। হাওড়া পেরিয়ে শেষ স্টেশনে নামুন।','नीली लाइन से एस्प्लेनेड जाएँ। वहाँ हरी लाइन की हावड़ा मैदान जाने वाली ट्रेन लें। हावड़ा के बाद आखिरी स्टेशन पर उतरें।'],
     guideMap:['Kolkata Metro map','কলকাতা মেট্রোর মানচিত্র','कोलकाता मेट्रो का नक्शा'],
     guideTimes:['Train times and schedules','ট্রেনের সময়সূচি','ट्रेन की समय सारणी'],
     planner:['Journey planner','যাত্রার পরিকল্পনা','यात्रा की योजना'],
     network:['Metro map','মেট্রোর মানচিত্র','मेट्रो नक्शा'],
     times:['Train times','ট্রেনের সময়','ट्रेन का समय'],
     lines:['Lines','লাইন','लाइनें'],
     city:['Kolkata, India','কলকাতা, ভারত','कोलकाता, भारत'],
     orbit:['Explore in 3D','৩ডি ট্রেন দেখুন','3D ट्रेन देखें'],
     plan:['Plan your journey','যাত্রার পরিকল্পনা','यात्रा की योजना'],
     find:['Find route','পথ খুঁজুন','रास्ता खोजें'],
     scroll:['Explore the lines','লাইনগুলি দেখুন','लाइनें देखें'],
     numbers:['5 lines · 55 stations','৫টি লাইন · ৫৫টি স্টেশন','5 लाइनें · 55 स्टेशन'],
     explore:['Explore the network','মেট্রো নেটওয়ার্ক দেখুন','मेट्रो नेटवर्क देखें'],
     fullMap:['Open full map','পুরো মানচিত্র দেখুন','पूरा नक्शा खोलें'],
     viewLine:['View on map','মানচিত্রে দেখুন','नक्शे पर देखें'],
     schematic:['Schematic · Not to scale','রেখাচিত্র · প্রকৃত দূরত্ব নয়','रेखाचित्र · वास्तविक दूरी नहीं'],
     route:['Plan this route','এই পথে যাত্রা করুন','यह मार्ग चुनें'],
     disclaimer:['Independent metro guide · December 2026 network','স্বতন্ত্র মেট্রো গাইড · ডিসেম্বর ২০২৬','स्वतंत्र मेट्रो गाइड · दिसंबर 2026'],
     guide:['Kolmet is an independent guide to Kolkata Metro. Journeys use a December 2026 network snapshot. Fares and travel times are estimates. Check Metro Railway for changes before travelling.','কলমেট কলকাতা মেট্রোর একটি স্বতন্ত্র গাইড। যাত্রার তথ্য ডিসেম্বর ২০২৬ অনুযায়ী। ভাড়া ও সময় আনুমানিক। যাত্রার আগে মেট্রো রেলওয়ের বিজ্ঞপ্তি দেখুন।','कोलमेट कोलकाता मेट्रो की एक स्वतंत्र गाइड है। नेटवर्क दिसंबर 2026 का है। किराया और समय अनुमानित हैं। यात्रा से पहले मेट्रो रेलवे की सूचनाएँ देखें।'],
     art:['The river scene uses AI-generated artwork. The 3D coach is a reconstruction. Neither shows live train positions.','নদীর দৃশ্যটি এআই দিয়ে তৈরি। ৩ডি কামরাটি একটি মডেল। এগুলি ট্রেনের বর্তমান অবস্থান দেখায় না।','नदी का दृश्य एआई से बना है। 3D कोच एक मॉडल है। दोनों ट्रेन की लाइव स्थिति नहीं दिखाते।']
    }
    all('[data-msg]').forEach(el=>el.textContent=pick(...words[el.dataset.msg]))
    one('h1').innerHTML=pick('Kolkata Metro<br>Made <em>Easy.</em>','কলকাতা মেট্রো<br><em>সহজেই</em>','कोलकाता मेट्रो<br><em>आसान सफ़र</em>')
    const clock=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit',hour12:true})
    function showTime(){one('#clock').textContent=clock.format(new Date())+' IST'}
    showTime();setInterval(showTime,15000)
    const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
    addEventListener('DOMContentLoaded',()=>{
     const select=one('#language'),label=document.createElement('label')
     label.className='lang-control'
     label.innerHTML=icon('globe')+pick('English','বাংলা','हिन्दी')+icon('down')
     select.before(label);label.append(select)
     const install=one('#install')
     install.setAttribute('aria-label',tr('Install'))
     install.innerHTML=icon('download')+pick('Install app','ইনস্টল','इंस्टॉल')
    })
    
    // Keep the same IDs for all three languages and the full planner.
    const pair=['Dakshineswar','Howrah Maidan']
    try{
     const last=JSON.parse(sessionStorage.getItem('kolmet.homeRoute'))
     if(last?.length===2&&last.every(s=>ids.has(s))&&last[0]!==last[1])pair.splice(0,2,...last)
    }catch{}
    const fields=[one('#start'),one('#end')]
    function routeLinks(){
     const path='plan.html?'+new URLSearchParams({from:pair[0],to:pair[1]})
     all('#primary a[data-msg=planner],#tabs a[data-key="plan"]').forEach(a=>a.href=path)
     all('#primary a[data-msg=network],#tabs a[data-key="plan#map"],.section-top a').forEach(a=>a.href=path+'#map')
    }
    addEventListener('DOMContentLoaded',routeLinks)
    function reflect(){
     routeLinks()
     fields.forEach((field,i)=>{
      field.querySelector('strong').textContent=tr(pair[i])
      field.title=tr(pair[i])
      one(i?'input[name=to]':'input[name=from]').value=pair[i]
     })
     try{sessionStorage.setItem('kolmet.homeRoute',JSON.stringify(pair))}catch{}
    }
    reflect()
    one('#switch').onclick=()=>{pair.reverse();reflect()}
    const chooser=one('#chooser'),query=one('#query'),matches=one('#matches')
    const aliases={
     'Jai Hind Biman Bandar':'airport CCU বিমানবন্দর এয়ারপোর্ট हवाई अड्डा एयरपोर्ट',
     'Shobhabazar Sutanuti':'sovabazar','Majerhat':'majherhat','Beleghata':'beliaghata',
     'Salt Lake Sector V':'sector 5 sector five সেক্টর ফাইভ सेक्टर पाँच',
     'Mahanayak Uttam Kumar':'tollygunge টালিগঞ্জ टॉलीगंज',
     'Kavi Subhash':'new garia নিউ গড়িয়া न्यू गरिया',
     'Hemanta Mukhopadhyay':'ruby রুবি रूबी',
     'Esplanade':'dharmatala dharmatolla ধর্মতলা धर्मतला','Mahatma Gandhi Road':'mg road'
    }
    const normalize=s=>s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}\p{M}]/gu,'')
    const catalog=stations.map(s=>({...s,keys:[...stationTerms.get(s.name),aliases[s.name]||''].map(normalize)}))
    const dot=l=>'<i class="dot" style="--line:'+colors[l]+'"></i>'
    let fieldIndex=0,filter=''
    function results(){
     const q=normalize(query.value)
     matches.replaceChildren()
     const found=catalog.filter(s=>(!filter||s.lines.includes(filter))&&s.keys.some(k=>k.includes(q)))
     const rank=s=>s.keys.includes(q)?0:s.keys.some(k=>k.startsWith(q))?1:2
     found.sort((x,y)=>(q?rank(x)-rank(y):0)||tr(x.name).localeCompare(tr(y.name),uiLang))
     for(const s of found){
      const item=document.createElement('button')
      item.innerHTML=s.lines.map(dot).join('')+'<span>'+tr(s.name)+'</span><small>'+s.lines.map(tr).join(' / ')+'</small>'
      item.onclick=()=>{
       if(s.name===pair[1-fieldIndex])pair.reverse()
       else pair[fieldIndex]=s.name
       reflect();chooser.close()
      }
      matches.append(item)
     }
     if(!found.length)matches.textContent=tr('No stations found. Try another name.')
     matches.scrollTop=0
    }
    for(const l of ['',...names]){
     const btn=document.createElement('button')
     btn.innerHTML=l?dot(l)+tr(l):pick('All','সব','सभी')
     btn.onclick=()=>{filter=l;all('#filters button').forEach(b=>b.setAttribute('aria-pressed',b===btn));results()}
     one('#filters').append(btn)
    }
    fields.forEach((field,i)=>field.onclick=()=>{
     fieldIndex=i;one('#chooseTitle').textContent=tr(i?'Destination':'Starting station')
     query.value='';one('#filters button').click();chooser.showModal();query.focus()
    })
    query.oninput=results
    chooser.addEventListener('keydown',e=>{
     if(e.isComposing)return
     if(e.target===query&&e.key==='Enter'){e.preventDefault();matches.querySelector('button')?.click()}
     if(['ArrowDown','ArrowUp'].includes(e.key)){
      const items=[query,...all('#matches button')],current=items.indexOf(e.target)
      if(current<0)return
      e.preventDefault()
      items[(current+items.length+(e.key==='ArrowDown'?1:-1))%items.length].focus()
     }
    })
    one('#about').onclick=()=>one('#info').showModal()
    all('[aria-label=Close]').forEach(b=>b.setAttribute('aria-label',pick('Close','বন্ধ করুন','बंद करें')))
    all('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close())
    all('dialog').forEach(d=>d.addEventListener('click',e=>{
     if(e.target!==d)return
     const r=d.getBoundingClientRect()
     if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)d.close()
    }))
    
    // Line overview. Keep corridor order separate from station search order.
    const endpoints={
     Blue:['Dakshineswar','Shahid Khudiram'],Green:['Howrah Maidan','Salt Lake Sector V'],
     Yellow:['Noapara','Jai Hind Biman Bandar'],Orange:['Kavi Subhash','Beleghata'],Purple:['Joka','Majerhat']
    }
    const routes={
     Blue:'M190 40L247 97V276L344 373H414',
     Green:'M55 212H322L383 151H563',
     Yellow:'M247 97H348L404 41H519',
     Purple:'M86 369V324L136 274H170',
     Orange:'M478 373V305L534 249V206'
    }
    const markers={
     Blue:[[190,40,0,-14,'middle'],[414,373,0,24,'middle']],
     Green:[[55,212,-30,-16,'start'],[563,151,25,-16,'end']],
     Purple:[[86,369,0,25,'middle'],[170,274,0,-15,'middle']],
     Orange:[[478,373,15,5,'start'],[534,206,0,-16,'middle']],
     Yellow:[null,[519,41,70,-16,'end']]
    }
    const lineTitle=l=>tr(l)+pick(' Line',' লাইন',' लाइन')
    const svg=one('#network')
    const label=(x,y,text,anchor)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'">'+tr(text)+'</text>'
    const point=(x,y,color,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+color+'" stroke-width="4" fill="#0b1a27"/>'
    // The shared search catalogue follows the graph, so splice in the Green interchange.
    function corridor(l){
     const stops=stations.filter(s=>s.lines.includes(l)).map(s=>s.name)
     if(l==='Green')stops.splice(3,0,stops.shift())
     return l==='Purple'?stops.reverse():stops
    }
    const count=l=>corridor(l).length
    let selectedLine
    one('#showStops').onclick=()=>{
     const l=selectedLine,stops=corridor(l),container=one('#stopList')
     one('#lineTitle').textContent=lineTitle(l)
     container.replaceChildren()
     container.style.setProperty('--line',colors[l])
     for(const s of stops){
      const row=document.createElement('details')
      const cross=ids.get(s).filter(n=>n!==l)
      row.innerHTML='<summary><span>'+tr(s)+'</span>'+cross.map(n=>'<small style="color:'+colors[n]+'">'+lineTitle(n)+'</small>').join('')+icon('down')+'</summary>'
      for(let i=0;i<2;i++){
       const btn=document.createElement('button')
       btn.textContent=tr(i?'End here':'Start here')
       btn.onclick=()=>{
        if(s===pair[1-i])pair.reverse()
        else pair[i]=s
        reflect();one('#stops').close();fields[i].focus({preventScroll:true})
        scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
       }
       row.append(btn)
      }
      container.append(row)
     }
     one('#stops').showModal();container.scrollTop=0
    }
    function displayLine(l){
     all('#list button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.line===l))
     all('#network g').forEach(g=>g.setAttribute('opacity',g.dataset.line===l?1:.4))
     const [from,to]=endpoints[l]
     selectedLine=l
     one('.detail strong').textContent=lineTitle(l)
     one('.detail strong').style.color=colors[l]
     const num=count(l)
     one('#showStops').innerHTML=pick('View '+num+' stations',num+'টি স্টেশন দেখুন',num+' स्टेशन देखें')+icon('right')
     one('#lineJourney').href='plan.html?'+new URLSearchParams({from,to})
     one('#lineMap').href='plan.html?line='+l+'#map'
     one('#lineTimes').href='times.html?line='+l
     one('.line-shortcuts').style.setProperty('--line',colors[l])
    }
    for(const l of names){
     const btn=document.createElement('button')
     btn.className='line-btn';btn.style.setProperty('--line',colors[l]);btn.dataset.line=l
     btn.innerHTML=dot(l)+'<span><b>'+lineTitle(l)+'</b>'+endpoints[l].map(tr).join(' → ')+'</span>'+icon('right')
     btn.onclick=()=>displayLine(l)
     one('#list').append(btn)
     svg.insertAdjacentHTML('beforeend','<g data-line="'+l+'"><path d="'+routes[l]+'" stroke="'+colors[l]+'" stroke-width="8"/><path d="'+routes[l]+'" stroke="transparent" stroke-width="24"/></g>')
     const g=svg.lastElementChild,path=g.firstElementChild
     for(let i=0;i<count(l);i++){
      // Keep transfer dots exactly on the two junctions, even with schematic spacing.
      const length=path.getTotalLength()
      const noapara=57*Math.SQRT2,esplanade=noapara+115
      let d=length*i/(count(l)-1)
      if(l==='Blue')d=i<=2?noapara*i/2:i<=11?noapara+115*(i-2)/9:esplanade+(length-esplanade)*(i-11)/13
      if(l==='Green')d=i<=3?192*i/3:192+(length-192)*(i-3)/8
      const pt=path.getPointAtLength(d)
      g.insertAdjacentHTML('beforeend','<circle cx="'+pt.x+'" cy="'+pt.y+'" r="2.2" fill="#081623"/>')
     }
     g.onclick=()=>displayLine(l)
    }
    for(const l of names)markers[l].forEach((m,i)=>{
     if(!m)return
     const [x,y,dx,dy,anchor]=m
     svg.insertAdjacentHTML('beforeend',point(x,y,colors[l],6)+label(x+dx,y+dy,endpoints[l][i],anchor))
    })
    svg.insertAdjacentHTML('beforeend',point(247,97,'white',7)+label(265,82,'Noapara','start')+point(247,212,'white',7)+label(232,197,'Esplanade','end'))
    displayLine('Blue')
    // Cab and carriages share one vanishing point, with separate inverse-depth slopes.
    const world=one('#world'),scene=one('#backdrop'),faces=[]
    function surface(points,k){
     const img=new Image();img.src='monsoon.png';img.alt='';img.fetchPriority='high'
     img.style.clipPath='polygon('+points.split(' ').map(pair=>pair.split(',').join('px ')+'px').join(',')+')'
     world.append(img);faces.push({img,k,b:1-k*1080})
    }
    surface('1076,209 1118,218 1234,270 1413,364 1520,411 1610,438 1672,455 1672,535 1413,610 1300,662 1150,738 1050,790 1020,784 1030,701 1076,659',-.00123)
    surface('575,624 579,502 597,344 616,257 628,235 660,217 686,202 778,176 902,161 970,166 1035,178 1084,211 1084,669 1050,696 1027,766 1000,775 928,774 926,750 881,753 854,778 747,781 732,753 687,765 621,760 608,750 597,688 576,670',.00021)
    const media=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:700px),(max-aspect-ratio:4/5)')
    const hero=one('.hero'),approach=one('#approach')
    let drag=0,start=0,initial=0,moving=false,layout
    function draw(){
     const {distance,scale,offsetX,offsetY,small}=layout
     const p=media.matches?0:Math.max(0,Math.min(1,scrollY/distance))
     hero.style.setProperty("--headline-scale",small?1:1-p*.09)
     const t=p*(small?.085:.106),x=1890*t-drag,y=445*t
     world.style.transform='translate('+offsetX+'px,'+offsetY+'px) scale('+scale+')'
     for(const {img,k,b} of faces){
      img.style.transform='matrix3d('+[1-x*k,-y*k,0,-t*k,0,1,0,0,0,0,1,0,-x*b,-y*b,0,1-t*b].join(',')+')'
     }
    }
    function schedule(){if(!moving){moving=true;requestAnimationFrame(()=>{moving=false;draw()})}}
    hero.addEventListener('pointerdown',e=>{
     if(e.target.closest('a,button,header,form,select,input,dialog')||e.clientY<0||media.matches)return
     start=e.clientX;initial=drag;hero.setPointerCapture(e.pointerId)
    })
    hero.addEventListener('pointermove',e=>{
     if(hero.hasPointerCapture(e.pointerId)){drag=Math.max(-55,Math.min(55,initial+e.clientX-start));schedule()}
    })
    const sky=one('#drops'),ctx=sky.getContext('2d'),weather=one('#weather')
    let rainOn=!media.matches,frame,drops=[],last=0,visible=true
    try{rainOn=rainOn&&localStorage.getItem('kolmet.weather')!=='off'}catch{}
    function resize(){
     const w=scene.clientWidth,h=scene.clientHeight,small=mobile.matches
     const target=hero.clientWidth*(small?.57:.72)-scene.offsetLeft
     const scale=Math.max((w-target)/745,small?h/941:Math.min(h/941,hero.clientWidth*.00067))
     const offsetX=target-813*scale
     const offsetY=small?Math.min(0,(h-941*scale)*.45):Math.min(h*.14,h*.53-554*scale)
     layout={scale,offsetX,offsetY,small,distance:Math.max(1,approach.offsetHeight-hero.offsetHeight)}
     sky.width=sky.clientWidth;sky.height=sky.clientHeight
     drops=Array.from({length:Math.min(450,Math.round(sky.width*.24))},()=>[Math.random()*sky.width,Math.random()*sky.height,.35+Math.random()*.8])
     draw()
    }
    function rain(now){
     frame=requestAnimationFrame(rain)
     if(now-last<28)return
     const dt=Math.min(44,now-last);last=now
     ctx.clearRect(0,0,sky.width,sky.height)
     ctx.strokeStyle='#c5e4ff36';ctx.lineWidth=.75;ctx.beginPath()
     for(const d of drops){
      const speed=d[2];d[1]+=dt*speed;d[0]-=dt*speed*.23
      if(d[1]>sky.height){d[1]=-20;d[0]=Math.random()*sky.width}
      if(d[0]<0)d[0]+=sky.width
      ctx.moveTo(d[0],d[1]);ctx.lineTo(d[0]-3*speed,d[1]+13*speed)
     }
     ctx.stroke()
    }
    function sync(){
     cancelAnimationFrame(frame)
     weather.setAttribute('aria-pressed',rainOn)
     weather.querySelector('span').textContent=rainOn?pick('Rain on','বৃষ্টি চালু','बारिश चालू'):pick('Rain off','বৃষ্টি বন্ধ','बारिश बंद')
     if(rainOn&&visible&&!document.hidden)frame=requestAnimationFrame(rain)
     else ctx.clearRect(0,0,sky.width,sky.height)
    }
    weather.onclick=()=>{rainOn=!rainOn;sync();try{localStorage.setItem('kolmet.weather',rainOn?'on':'off')}catch{}}
    new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()}).observe(hero)
    media.onchange=()=>{rainOn=!media.matches;sync();resize()}
    document.addEventListener('visibilitychange',sync)
    addEventListener('resize',resize);addEventListener('scroll',schedule,{passive:true})
    resize();sync()
    })()
    
    