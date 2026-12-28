(()=>{
    'use strict'
    registerStations(graph)
    const $=id=>document.getElementById(id)
    const icon=k=>'<svg class="ic" aria-hidden="true"><use href="#ic-'+k+'"/></svg>'
    const msg={
     planner:['Journey planner','যাত্রার পরিকল্পনা','यात्रा की योजना'],
     network:['Metro map','মেট্রোর মানচিত্র','मेट्रो नक्शा'],
     times:['Train times','ট্রেনের সময়','ट्रेन का समय'],
     trains:['Train list','ট্রেনের তালিকা','ट्रेन सूची'],
     quick:['By hour','ঘণ্টা অনুযায়ী','घंटे के अनुसार'],
     upcoming:['Jump to next','পরের ট্রেন','अगली ट्रेन'],
     runId:['Train','ট্রেন','ट्रेन'],
     leave:['Departs','ছাড়ে','प्रस्थान'],
     reach:['Arrives','পৌঁছায়','आगमन'],
     ride:['Ride','যাত্রা','यात्रा'],
     trial:['Provisional','অস্থায়ী','अस्थायी'],
     mapLink:['View on map','মানচিত্রে দেখুন','नक्शे पर देखें'],
     checkTimes:['Compare trains','ট্রেনের সময় দেখুন','ट्रेनें देखें'],
     station:['From station','যেখান থেকে','कहाँ से'],
     towards:['Towards','অভিমুখ','की ओर'],
     date:['Travel day','যাত্রার দিন','यात्रा का दिन'],
     choose:['Select a line','লাইন বাছুন','लाइन चुनें'],
     today:['Today’s timetable','আজকের সময়সূচি','आज की समय सारणी'],
     range:['First and last terminal departures across both directions, in IST.','দুই দিক মিলিয়ে প্রান্তিক স্টেশন থেকে প্রথম ও শেষ ট্রেনের সময় (IST)।','दोनों दिशाओं को मिलाकर शुरुआती स्टेशन से पहली और आखिरी रवानगी (IST)।'],
     status:['Service updates','পরিষেবার খবর','सेवा की जानकारी'],
     noLive:['Live locations, delays and cancellations are unavailable here. Check Metro Railway for changes.','এখানে ট্রেনের বর্তমান অবস্থান, দেরি বা বাতিলের সরাসরি খবর নেই। পরিবর্তনের জন্য মেট্রো রেলওয়ের খবর দেখুন।','यहाँ ट्रेन की लाइव स्थिति, देरी या रद्द होने की जानकारी उपलब्ध नहीं है। बदलाव के लिए मेट्रो रेलवे की सूचना देखें।'],
     notices:['Metro Railway notices','মেট্রো রেলওয়ের বিজ্ঞপ্তি','मेट्रो रेलवे की सूचनाएँ'],
     social:['Official updates on X','X-এ সরকারি খবর','X पर आधिकारिक खबरें'],
     all:['Timetable','সময়সূচি','समय सारणी'],
     running:['Running status','ট্রেনের অবস্থান','ट्रेन की स्थिति'],
     notRunning:['No trains scheduled in this direction right now.','এই মুহূর্তে এই দিকে কোনও ট্রেনের সময় নেই।','इस समय इस दिशा में कोई ट्रेन निर्धारित नहीं है।'],
     toStop:['Next stop','পরের স্টেশন','अगला स्टेशन'],
     counts:['scheduled','নির্ধারিত','निर्धारित'],
     listed:['Full-route departures only','শুধু পুরো রুটের ট্রেন','सिर्फ पूरे मार्ग की ट्रेनें'],
     hour:['All hours','সব সময়','सभी घंटे'],
     hourLabel:['Filter departures by hour','ঘণ্টা অনুযায়ী সময় দেখুন','घंटे के अनुसार प्रस्थान देखें'],
     sched:['Scheduled','সময়সূচি অনুযায়ী','निर्धारित'],
     estimate:['Estimated','আনুমানিক','अनुमानित'],
     first:['First','প্রথম','पहली'],
     last:['Last','শেষ','आखिरी'],
     none:['No regular service','নিয়মিত পরিষেবা নেই','नियमित सेवा नहीं है'],
     missing:['Timetable unavailable','সময়সূচি পাওয়া যায়নি','समय सारणी उपलब्ध नहीं है'],
     next:['Next departure','পরের ট্রেন','अगली ट्रेन'],
     after:['Next travel day','পরের যাত্রার দিন','अगला यात्रा दिन'],
     past:['No more listed departures today','আজ তালিকায় আর ট্রেন নেই','आज सूची में और ट्रेनें नहीं हैं'],
     bounds:['First and last trains only','শুধু প্রথম ও শেষ ট্রেন','सिर्फ पहली और आखिरी ट्रेन'],
     limited:['Individual departures are unavailable. Times shown are from the starting terminal.','প্রতিটি ট্রেনের সময় পাওয়া যায়নি। দেখানো সময়টি প্রথম স্টেশন থেকে ছাড়ার সময়।','हर ट्रेन का समय उपलब्ध नहीं है। समय शुरुआती स्टेशन से प्रस्थान के हैं।'],
     use:['Use this boarding time','এই সময়ে যাত্রা শুরু করুন','इस समय यात्रा शुरू करें'],
     back:['Back to journey','যাত্রায় ফিরুন','यात्रा पर वापस जाएँ'],
     check:['Use Stops to see the full route.','পুরো পথ দেখতে স্টেশন চাপুন।','पूरा मार्ग देखने के लिए स्टेशन चुनें।'],
     stopList:['Stops','স্টেশন','स्टेशन'],
     preview:['Select a time to compare arrivals.','পৌঁছনোর সময় দেখতে ট্রেন বাছুন।','पहुँचने का समय देखने के लिए ट्रेन चुनें।'],
     selected:['Selected departure','বাছাই করা ট্রেন','चुनी हुई ट्रेन'],
     latest:['Show next','পরের ট্রেন','अगली ट्रेन'],
     earlier:['Earlier departure','আগের ট্রেন','पहले की ट्रेन'],
     approx:['Intermediate times are estimated from distances and the timetable.','মাঝের স্টেশনের সময় দূরত্ব ও সময়সূচি থেকে অনুমান করা হয়েছে।','बीच के स्टेशनों का समय दूरी और समय सारणी से अनुमानित है।'],
     sources:['Timetable sources','সময়সূচির উৎস','समय सारणी के स्रोत'],
     special:['Holiday and special services can differ.','ছুটি ও বিশেষ পরিষেবার সময় বদলাতে পারে।','छुट्टियों और विशेष सेवाओं में समय बदल सकता है।'],
     close:['Close','বন্ধ করুন','बंद करें'],
     now:['Due now','এখনই','अभी'],
     stops:['Train details','ট্রেনের বিবরণ','ट्रेन का विवरण'],
     planned:['Timetable progress','সময়সূচি অনুযায়ী অগ্রগতি','समय सारणी के अनुसार स्थिति'],
     noGPS:['Estimated from the timetable. No live tracking.','সময়সূচি অনুযায়ী অনুমান। সরাসরি ট্র্যাকিং নেই।','समय सारणी पर आधारित अनुमान। लाइव ट्रैकिंग नहीं है।'],
     end:['Scheduled arrival passed','নির্ধারিত সময় পেরিয়েছে','आगमन का निर्धारित समय बीत चुका है'],
     adjust:['On board? Mark your stop','ট্রেনে আছেন? স্টেশন বাছুন','ट्रेन में हैं? अपना स्टेशन चुनें'],
     marked:['Your check-in','আপনার তথ্য','आपका चेक-इन'],
     exit:['Get off','নামুন','उतरें'],
     transfer:['Change trains','ট্রেন বদলান','ट्रेन बदलें'],
     connect:['Next train after a 7 min transfer','বদলের জন্য ৭ মিনিট ধরে পরের ট্রেন','बदलने के लिए 7 मिनट के बाद अगली ट्रेन'],
     nextLeg:['Check connecting trains','পরের লাইনের ট্রেন দেখুন','अगली लाइन की ट्रेन देखें'],
     personal:['Your estimate','আপনার অনুমান','आपका अनुमान'],
     difference:['vs timetable','সময়সূচির তুলনায়','समय सारणी की तुलना में'],
     reset:['Reset','মুছুন','रीसेट करें'],
     based:['Upcoming times use your check-in on this device only.','পরের সময়গুলি এই ডিভাইসে আপনার দেওয়া তথ্যের ভিত্তিতে।','आगे के अनुमान इसी डिवाइस पर आपके चेक-इन पर आधारित हैं।'],
    }
    const t=k=>msg[k]?pick(...msg[k]):tr(k)
    document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t))
    if(uiLang!=='en')document.title=t('times')+' · Kolmet'
    const lang=$('language'),wrap=document.createElement('label')
    wrap.className='lang-control';wrap.innerHTML=icon('globe')+pick('English','বাংলা','हिन्दी')+icon('down')
    lang.before(wrap);wrap.append(lang)
    $('install').innerHTML=icon('download')+'<span>'+pick('Install app','ইনস্টল','इंस्टॉल')+'</span>'
    $('install').setAttribute('aria-label',tr('Install'))
    $('dismiss').setAttribute('aria-label',t('close'))
    $('hour').setAttribute('aria-label',t('hourLabel'))
    $('lineTabs').setAttribute('aria-label',t('choose'))
    
    const {time,pad,minutes,now,board,windowFor}=window.KolmetSchedule
    const params=new URLSearchParams(location.search),lineNames=Object.keys(lines)
    const validTime=v=>/^(?:[01]\d|2[0-3]):[0-5]\d(?::(?:00|30))?$/.test(v)
    let clock=now(),day=clock.day
    if(/^\d+$/.test(params.get('day'))&&+params.get('day')>=day&&+params.get('day')<day+7)day=+params.get('day')
    let line=lineNames.includes(params.get('line'))?params.get('line'):'Blue'
    let station=lines[line].includes(params.get('station'))?params.get('station'):lines[line][0]
    let toward=params.get('toward'),exitAt=params.get('exit'),asTable=params.get('view')!=='grid'
    const min=n=>n+pick(' min',' মিনিট',' मिनट')
    const currentMinute=()=>clock.minute+(clock.second>=30 ? .5 : 0)
    const isPast=m=>m<clock.minute||(m%1!==0&&m<clock.minute+clock.second/60)
    const eta=r=>r.stops.find(p=>p.station===exitAt)
    const showPoint=p=>(p.estimated?'≈ ':'')+time(p.at)
    const mapUrl=r=>'plan.html?'+new URLSearchParams({line,toward,day,origin:r.from,dep:time(r.start)})+'#map'
    let data,openRun,marked,picked=-1,hourPick=-1,selectedHour=validTime(params.get('at'))?String(Math.floor(minutes(params.get('at'))/60)):''
    const from=params.get('from'),to=params.get('to')
    const trip=itinerary(from,to)
    const linked=trip?.legs.length>0
    const original=new URLSearchParams()
    if(linked){
     original.set('from',from);original.set('to',to)
     if(validTime(params.get('board')))original.set('board',params.get('board'))
     if(/^(?:[1-9]|10)$/.test(params.get('riders')))original.set('riders',params.get('riders'))
     document.querySelector('#primary [data-t="planner"]').href='plan.html?'+original
     document.querySelector('#tabs [data-key="plan"]').href='plan.html?'+original
    }
    const dayText=n=>new Intl.DateTimeFormat(uiLang+'-IN',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short'}).format(n*86400000)
    const weekdays=n=>(n===clock.day?pick('Today','আজ','आज')+' · ':n===clock.day+1?pick('Tomorrow','আগামীকাল','कल')+' · ':'')+dayText(n)
    const label=l=>tr(l)+pick(' Line',' লাইন',' लाइन')
    const dot=l=>'<span class="dot" style="--c:'+colors[l]+'"></span>'
    const opt=(v,str)=>'<option value="'+v+'">'+str+'</option>'
    const formatWait=d=>d<=0?t('now'):pick('In '+d+' min',d+' মিনিট পরে',d+' मिनट में')
    const flag=est=>'<span class="tag">'+(data.provisional?t('trial')+(est?' · ':''):'')+(est?t('estimate'):data.provisional?'':t('sched'))+'</span>'
    function sync(){
     const q=new URLSearchParams(original)
     q.set('line',line);q.set('station',station);q.set('toward',toward)
     if(exitAt!==toward)q.set('exit',exitAt)
     if(!asTable)q.set('view','grid')
     const selected=data.runs[picked]
     if(selected){q.set('dep',time(selected.start));q.set('origin',selected.from)}
     if(day!==clock.day)q.set('day',day)
     if(selectedHour!=='')q.set('at',pad(+selectedHour)+':00')
     try{history.replaceState(null,'','?'+q)}catch{}
    }
    function setFilters(){
     const list=lines[line],directions=[list.at(-1),list[0]].filter(s=>s!==station)
     if(!directions.includes(toward))toward=directions[0]
     document.documentElement.style.setProperty('--route',colors[line])
     for(const el of $('lineTabs').children)el.setAttribute('aria-pressed',el.dataset.line===line)
     $('station').innerHTML=list.map(s=>opt(s,tr(s))).join('')
     $('station').value=station
     $('toward').innerHTML=directions.map(s=>opt(s,tr(s))).join('')
     $('toward').value=toward
     const order=list.at(-1)===toward?list:[...list].reverse()
     const exits=order.slice(order.indexOf(station)+1)
     if(!exits.includes(exitAt))exitAt=trip?.legs.find(l=>l.s===station&&l.dir===toward)?.t||toward
     $('exitAt').innerHTML=exits.map(s=>opt(s,tr(s))).join('')
     $('exitAt').value=exitAt
     $('date').innerHTML=Array.from({length:7},(_,i)=>opt(clock.day+i,weekdays(clock.day+i))).join('')
     $('date').value=day
     $('journey').href='plan.html?'+(linked?original:new URLSearchParams({from:station,to:exitAt}))
     $('journey').innerHTML=icon('route')+t(linked?'back':'planner')+icon('right')
    }
    function renderWindows(){
     $('windows').innerHTML=lineNames.map(l=>{
      const w=windowFor(l,clock.day)
      return '<div class="hoursLine">'+dot(l)+label(l)+'<span>'+(w.first!=null?time(w.first)+' – '+time(w.last):t(w.closed?'none':'missing'))+'</span></div>'
     }).join('')
    }
    function selectLine(e){
     const chosen=e.target.closest('[data-line]')?.dataset.line
     if(!chosen||chosen===line)return
     line=chosen;station=lines[line][0];toward=lines[line].at(-1);exitAt=''
     refresh()
    }
    $('lineTabs').innerHTML=lineNames.map(l=>'<button data-line="'+l+'">'+dot(l)+tr(l)+'</button>').join('')
    $('lineTabs').onclick=selectLine
    $('station').onchange=e=>{station=e.target.value;exitAt='';refresh()}
    $('exitAt').onchange=e=>{exitAt=e.target.value;refresh(true)}
    $('toward').onchange=e=>{toward=e.target.value;refresh()}
    $('date').onchange=e=>{day=Number(e.target.value);refresh()}
    $('hour').onchange=e=>{selectedHour=e.target.value;hourPick=-1;renderGrid();$('grid').scrollTop=0;sync()}
    $('tableMode').onclick=()=>{asTable=true;renderGrid();sync()}
    $('gridMode').onclick=()=>{asTable=false;renderGrid();sync()}
    $('jump').onclick=()=>{
     selectedHour='';$('hour').value='';renderGrid();sync()
     const next=$('grid').querySelector('.current')
     next?.scrollIntoView({block:'center'});(next?.querySelector('button')||next)?.focus({preventScroll:true})
    }
    
    function renderReference(){
     const info=window.KolmetTimes[line]
     $('references').innerHTML='<p>'+pick(...info.notes)+' '+t('special')+'</p><details><summary>'+icon('down')+t('sources')+' · '+new Intl.DateTimeFormat(uiLang+'-IN',{dateStyle:'medium',timeZone:'UTC'}).format(new Date(info.verified))+'</summary>'+
     info.sources.map(({url,title})=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+title+' ↗</a>').join('')+'</details>'
    }
    // Opening details is always an explicit action. A time chip only selects a comparison.
    function stopButton(index,small=false){
     const train=data.runs[index],name=t('stopList')+' · '+(train.id?train.id+' · ':'')+time(train.at)
     return '<button type="button" class="showStops'+(small?' compactStops':'')+'" data-index="'+index+'" aria-label="'+name+'" aria-haspopup="dialog">'+(small?icon('route'):t('stopList')+icon('right'))+'</button>'
    }
    function renderBoard(){
     const {service,runs,estimated,boundsOnly,first,last}=data
     const today=day===clock.day
     let result=''
     if(!service){
      result='<h2>'+t(data.closed?'none':'missing')+'</h2>'
     }else{
      const upcoming=nextIndex(),i=data.runs[picked]?picked:upcoming
      const heading='<div class="row boardHead"><span>'+icon('rail')+tr(boundsOnly?service.from:station)+' → '+tr(boundsOnly?toward:exitAt)+'</span>'+flag(runs[i]?.estimated??estimated)+'</div>'
      const limits='<div class="limits"><span>'+t('first')+'<b>'+time(first)+'</b></span><span>'+t('last')+'<b>'+time(last)+'</b></span></div>'
      result=heading+'<div class="mainTime">'
      if(boundsOnly)result+='<h2>'+t('bounds')+'</h2>'+limits+'</div><p>'+t('limited')+'</p>'
      else if(i<0)result+='<h2>'+t('past')+'</h2>'+limits+'</div>'
      else{
       const next=runs[i],end=eta(next)
       const caption=picked>=0?t('selected'):today?t('next'):t('first')+' · '+dayText(day)
       const wait=today?(isPast(next.at)?t('earlier'):formatWait(next.at-(Number.isInteger(next.at)?clock.minute:currentMinute()))):''
       result+='<div><div class="caption">'+caption+(next.id?' · '+next.id:'')+'</div>'+
        '<div class="major">'+time(next.at)+(wait?'<span>'+wait+'</span>':'')+'</div></div>'+limits+'</div>'
       result+='<div class="arrivalLine"><span>'+t('reach')+' <b>'+showPoint(end)+'</b> · '+min(end.at-next.at)+'</span>'+
        (picked>=0?'<button class="resetPick">'+(today&&upcoming>=0?t('latest'):t('reset'))+'</button>':'')+'</div>'
       const firstChoice=upcoming>=0?upcoming:Math.max(0,runs.length-5)
       const choices=runs.slice(firstChoice,firstChoice+5)
       if(choices.length>1)result+='<div class="following" role="group" aria-label="'+t('preview')+'">'+choices.map((r,j)=>
        '<button type="button" class="'+(Number.isInteger(r.at)?'':'longTime')+'" data-pick="'+(firstChoice+j)+'" aria-pressed="'+(firstChoice+j===i)+'">'+time(r.at)+'</button>').join('')+'</div>'
       result+='<div class="boardActions">'+stopButton(i)+'<a href="'+mapUrl(next)+'">'+icon('mapIcon')+t('mapLink')+'</a></div>'
      }
      if(!boundsOnly&&(estimated||eta(runs[0]).estimated))result+='<p>'+t('approx')+'</p>'
      if(!boundsOnly&&line==='Blue')result+='<p class="coverage">'+t('listed')+'</p>'
      if(!boundsOnly)result+='<button class="compareNow">'+t('checkTimes')+' ('+runs.length+')'+icon('down')+'</button>'
     }
     if(!service||(!boundsOnly&&today&&last<clock.minute)){
      for(let d=clock.day+1;d<clock.day+7;d++)if(d>day&&windowFor(line,d).first!=null){
       result+='<button class="dayJump" data-day="'+d+'">'+t('after')+' · '+dayText(d)+icon('right')+'</button>'
       break
      }
     }
     $('departures').innerHTML=result
    }
    const nextIndex=()=>data.runs.findIndex(r=>day!==clock.day||!isPast(r.at))
    // An inferred position is shown only if the timetable contains both endpoints.
    function renderRunning(){
     const section=$('inTransit')
     section.hidden=day!==clock.day||!data.runs.length
     if(section.hidden){section.open=false;return}
     const rows=[]
     data.runs.forEach(({stops,id},i)=>{
      const first=stops[0],last=stops.at(-1),m=currentMinute()
      if(m<first.at||m>=last.at||first.estimated||last.estimated)return
      const next=stops.find(p=>p.at>m)
      const pct=100*(m-first.at)/(last.at-first.at)
      rows.push('<div class="tripProgress"><span class="runOrigin">'+
       (id?'<b>'+id+'</b> · ':'')+(first.station!==data.service.from?tr(first.station)+' · ':'')+time(first.at)+' → '+time(last.at)+'</span>'+
       '<span class="runNext">'+t('toStop')+' · <b>'+tr(next.station)+'</b></span>'+
       '<span class="runETA">'+showPoint(next)+'</span>'+stopButton(i)+
       '<span class="track" aria-hidden="true"><i style="width:'+pct+'%"></i></span></div>')
     })
     $('count').textContent=rows.length+' '+t('counts')
     $('progressHint').textContent=tr(station)+' → '+tr(toward)+' · '+t('noGPS')+(rows.length?'':' '+t('notRunning'))
     $('trainList').innerHTML=rows.reverse().join('')
    }
    function renderGrid(){
     const i=nextIndex()
     $('grid').classList.toggle('trainTable',asTable)
     $('tableMode').setAttribute('aria-pressed',asTable)
     $('gridMode').setAttribute('aria-pressed',!asTable)
     $('jump').hidden=i<0||day!==clock.day
     let html=asTable?'<div class="trainHead"><span>'+t('runId')+'</span><span>'+t('leave')+'</span><span>'+t('reach')+'</span><span>'+t('ride')+'</span><span>'+t('stopList')+'</span></div>':''
     $('tableHint').textContent=(data.provisional?t('trial')+' · ':'')+tr(station)+' → '+tr(exitAt)+' · '+(data.estimated||eta(data.runs[0]).estimated?'≈ '+t('estimate')+' · ':'')+t(asTable?'check':'preview')
     const groups=new Map()
     data.runs.forEach((r,j)=>{
      const hour=Math.floor(r.at/60)
      if(selectedHour!==''&&+selectedHour!==hour)return
      const state=day===clock.day&&isPast(r.at)?'elapsed':i===j?'current':''
      if(asTable){
       const end=eta(r)
       html+='<div class="trainRow '+state+(picked===j?' chosenRow':'')+'"><span>'+(r.id||icon('rail'))+'</span><span>'+showPoint(r)+'</span><span>'+showPoint(end)+'</span><span>'+min(end.at-r.at)+'</span>'+stopButton(j,true)+'</div>'
      }else{
       if(!groups.has(hour))groups.set(hour,[])
       groups.get(hour).push(j)
      }
     })
     for(const [hour,indices] of groups){
      html+='<div class="hourRow"><span>'+pad(hour)+'</span><div>'+indices.map(j=>{
       const r=data.runs[j],state=day===clock.day&&isPast(r.at)?'elapsed':i===j?'current':''
       return '<button data-hour-pick="'+j+'" aria-pressed="'+(j===hourPick)+'" class="'+state+'">'+showPoint(r)+'</button>'
      }).join('')+'</div></div>'
      if(indices.includes(hourPick)){
       const r=data.runs[hourPick]
       html+='<div class="hourSummary"><div><b>'+(r.id?r.id+' · ':'')+showPoint(r)+' → '+showPoint(eta(r))+'</b><br>'+min(eta(r).at-r.at)+'</div>'+stopButton(hourPick)+'</div>'
      }
     }
     $('grid').innerHTML=html
    }
    function refresh(keep=false){
     if(!keep)selectedHour=''
     picked=-1;hourPick=-1
     setFilters()
     data=board(line,station,toward,day)
     if(initial){
      picked=data.runs.findIndex(r=>time(r.start)===params.get('dep')&&r.from===params.get('origin'))
      initial=false
     }
     renderBoard()
     renderRunning()
     renderReference()
     $('timetable').hidden=!data.runs.length
     $('exitAt').disabled=!!data.boundsOnly
     $('exitField').style.opacity=data.boundsOnly?'.5':''
     if(data.runs.length){
      const hours=Array.from(new Set(data.runs.map(r=>Math.floor(r.at/60))))
      if(!hours.includes(+selectedHour))selectedHour=''
      $('hour').innerHTML=opt('',t('hour'))+hours.map(h=>opt(h,pad(h)+':00 – '+pad(h)+':59')).join('')
      $('hour').value=selectedHour
      renderGrid()
     }
     sync()
    }
    function openTrain(i){
     openRun=data.runs[i];marked=null
     const {stops,at,estimated,id}=openRun
     const firstLeg=legIndex()===0&&trip.legs[0].t===exitAt
     const q=firstLeg?new URLSearchParams(original):new URLSearchParams({from:station,to:exitAt})
     q.set('board',time(at))
     $('runTitle').textContent=(id||t('stops'))+' · '+(estimated?'≈ ':'')+time(at)
     const canBoard=day===clock.day&&!isPast(at)&&(!linked||firstLeg)
     $('runInfo').innerHTML='<div class="routeName">'+dot(line)+label(line)+' · '+dayText(day)+' · IST</div>'+
     '<p>'+tr(stops[0].station)+' → '+tr(toward)+' · '+min(openRun.end-openRun.start)+'</p>'+
     '<a class="viewRun" href="'+mapUrl(openRun)+'">'+icon('mapIcon')+t('mapLink')+'</a>'+
     (openRun.provisional?'<p>'+t('trial')+' · '+pick(...window.KolmetTimes.Orange.notes)+'</p>':'')+
     (canBoard?'<a class="use" href="plan.html?'+q+'">'+t('use')+(estimated?' ≈ ':' ')+time(at)+icon('right')+'</a>':'')+
     '<p>'+t('noGPS')+'<br>≈ '+t('approx')+'</p>'
     renderProgress()
     $('run').showModal()
     $('run').scrollTop=0
    }
    function legIndex(){
     return linked?trip.legs.findIndex(leg=>leg.s===station&&leg.l===line&&leg.dir===toward):-1
    }
    function legSummary(list,shift,index){
     if(index<0||trip.legs[index].t!==exitAt){
      const end=eta(openRun)
      if(marked&&list.indexOf(end)<marked.index)return ''
      return '<div class="legTime">'+t('exit')+' · <strong>'+tr(exitAt)+'</strong> '+(end.estimated||marked?'≈ ':'')+time(end.at+shift)+' · '+min(end.at-openRun.at)+'</div>'
     }
     const leg=trip.legs[index],next=trip.legs[index+1]
     const target=list.findIndex(p=>p.station===leg.t)
     if(target<0||marked&&target<marked.index)return ''
     const arrival=list[target].at+shift
     const exitTime=(marked||list[target].estimated?'≈ ':'')+time(arrival%1440)+(arrival>=1440?' (+1)':'')
     let html='<div class="legTime"><div>'+t(next?'transfer':'exit')+' · <strong>'+tr(leg.t)+'</strong> '+exitTime+'</div>'
     if(next&&arrival+7<1440){
      const nextBoard=board(next.l,next.s,next.dir,day)
      const connection=nextBoard.runs.find(r=>r.at>=arrival+7)
      const q=new URLSearchParams(original)
      if(index===0&&!marked)q.set('board',time(openRun.at))
      q.set('line',next.l);q.set('station',next.s);q.set('toward',next.dir)
      q.set('day',day);q.set('at',time(connection?.at??arrival+7).slice(0,5))
      if(connection)html+='<p>'+t('connect')+' · '+(connection.estimated?'≈ ':'')+time(connection.at)+'</p>'
      html+='<a href="times.html?'+q+'">'+dot(next.l)+t('nextLeg')+icon('right')+'</a>'
     }
     return html+'</div>'
    }
    function renderProgress(){
     const list=openRun.stops,shift=marked?marked.at-list[marked.index].at:0
     const today=day===clock.day
     const next=today?list.findIndex((s,i)=>(!marked||i>=marked.index)&&!isPast(s.at+shift)):-1
     const last=list.at(-1).at+shift
     const leg=legIndex()
     let status=legSummary(list,shift,leg)
     if(today){
      let pos=''
      if(next<0)pos=t('end')
      else{
       const p=list[next],wait=p.at+shift-(Number.isInteger(p.at+shift)?clock.minute:currentMinute())
       if(wait<=0)pos=tr(p.station)+' · '+t('now')
       else pos=(next?tr(list[next-1].station)+' → ':'')+tr(p.station)+' · '+formatWait(wait)
      }
      status+='<div class="progress"><strong>'+t(marked?'personal':'planned')+'</strong><div>'+pos+'</div>'
      if(marked)status+='<p>'+t('marked')+' · '+tr(list[marked.index].station)+' '+time(marked.at)+' · '+(shift>0?'+':'')+shift+pick(' min ',' মিনিট ',' मिनट ')+t('difference')+' <button id="reset">'+t('reset')+'</button></p><p>'+t('based')+'</p>'
      if(marked||clock.minute>=list[0].at-15&&clock.minute<=last+45){
       status+='<select id="checkIn" aria-label="'+t('adjust')+'">'+opt('',t('adjust'))+list.map((s,i)=>opt(i,tr(s.station))).join('')+'</select>'
      }
      status+='</div>'
     }
     $('runStatus').innerHTML=status
     if(marked)$('runInfo').querySelector('.use')?.setAttribute('hidden','')
     else $('runInfo').querySelector('.use')?.removeAttribute('hidden')
     $('stops').innerHTML=list.map((p,j)=>{
      if(marked&&j<marked.index)return ''
      const changed=marked&&j>=marked.index,observed=marked&&j===marked.index
      const eta=p.at+(changed?shift:0)
      const gap=j>0&&(!marked||j>marked.index)?'<small>'+min(p.at-list[j-1].at)+'</small>':''
      return '<div class="call'+(p.station===station?' origin':'')+(j===next?' near':'')+'"><i></i><span>'+tr(p.station)+(observed?' · '+t('marked'):p.station===exitAt?' · '+t('exit'):'')+'</span><b>'+
       (!observed&&(p.estimated||changed)?'≈ ':'')+time(eta%1440)+(eta>=1440?' (+1)':'')+'</b>'+gap+'</div>'
     }).join('')
     if($('checkIn'))$('checkIn').onchange=e=>{
      if(e.target.value==='')return
      marked={index:Number(e.target.value),at:clock.minute}
      renderProgress()
     }
     if($('reset'))$('reset').onclick=()=>{marked=null;renderProgress()}
    }
    // Keep the selected train and scroll position stable while previewing alternatives.
    function restoreFocus(host,selector){
     const target=host.querySelector(selector)
     target?.focus({preventScroll:true})
    }
    function onTime(e){
     const el=e.target.closest('button')
     if(!el||!e.currentTarget.contains(el))return
     if(el.matches('button.showStops[data-index]')){openTrain(+el.dataset.index);return}
     if(el.matches('.compareNow')){
      $('timetable').scrollIntoView({block:'start'})
      $('tableMode').focus({preventScroll:true})
      return
     }
     if(el.dataset.pick!=null||el.matches('.resetPick')){
      const index=Number(el.dataset.pick)
      picked=index===nextIndex()||!Number.isInteger(index)?-1:index
      renderBoard();renderGrid();sync()
      restoreFocus($('departures'),'[data-pick="'+(picked<0?nextIndex():picked)+'"]')
      return
     }
     if(el.dataset.hourPick!=null){
      const n=Number(el.dataset.hourPick)
      hourPick=hourPick===n?-1:n
      renderGrid();restoreFocus($('grid'),'[data-hour-pick="'+n+'"]')
      return
     }
     if(el.dataset.day){day=+el.dataset.day;refresh()}
    }
    $('trainList').onclick=$('departures').onclick=$('grid').onclick=onTime
    $('dismiss').onclick=()=>$('run').close()
    $('run').onclick=e=>{
     if(e.target!==$('run'))return
     const r=$('run').getBoundingClientRect()
     if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('run').close()
    }
    $('run').onclose=()=>{if(!$('run').open){openRun=null;marked=null}}
    function tick(){
     const prev=clock
     clock=now()
     $('now').textContent=time(clock.minute)+':'+pad(clock.second)
     if(clock.day!==prev.day){
      if($('run').open)$('run').close()
      if(day<=prev.day||day<clock.day||day>clock.day+6)day=clock.day
      renderWindows();refresh()
     }else if((clock.minute!==prev.minute||line==='Green'&&((clock.second>=30&&prev.second<30)||(clock.second>30&&prev.second<=30)))&&day===clock.day){
      const focused=document.activeElement
      const key=['data-index','data-pick','data-hour-pick'].find(k=>focused.hasAttribute(k))
      const host=focused.closest('#departures,#grid,#trainList')
      renderBoard()
      renderRunning()
      if(data.runs.length)renderGrid()
      if(host&&key)restoreFocus(host,'['+key+'="'+focused.getAttribute(key)+'"]')
      if(openRun&&$('run').open){
       if(isPast(openRun.at))$('runInfo').querySelector('.use')?.remove()
       if(focused.id!=='checkIn')renderProgress()
       else focused.onblur=()=>{if(openRun&&$('run').open)renderProgress()}
      }
     }
    }
    let initial=true
    renderWindows()
    refresh(true)
    tick()
    setInterval(tick,1000)
    document.addEventListener('visibilitychange',tick)
    window.addEventListener('pageshow',tick)
    })()