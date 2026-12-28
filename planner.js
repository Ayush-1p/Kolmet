(()=>{
    'use strict'
    registerStations(graph)
    const $=id=>document.getElementById(id)
    const all=sel=>Array.from(document.querySelectorAll(sel))
    const icon=k=>'<svg class="ic" aria-hidden="true"><use href="#ic-'+k+'"/></svg>'
    const msg={
     fullTable:['Full timetable','পুরো সময়সূচি','पूरी समय सारणी'],
     noMore:['No more listed trains today','আজ আর কোনও ট্রেন তালিকায় নেই','आज सूची में और ट्रेनें नहीं हैं'],
     noService:['No regular service today','আজ নিয়মিত পরিষেবা নেই','आज नियमित सेवा नहीं है'],
     endsOnly:['First and last at terminal','প্রথম ও শেষ প্রান্তিক ট্রেন','टर्मिनल पर पहली और आखिरी ट्रेन'],
     trialTimes:['Provisional','অস্থায়ী','अस्थायी'],
     times:['Train times','ট্রেনের সময়','ट्रेन का समय'],
     planner:['Journey planner','যাত্রার পরিকল্পনা','यात्रा की योजना'],
     network:['Metro map','মেট্রোর মানচিত্র','मेट्रो नक्शा'],
     full:['Expand map','মানচিত্র বড় করুন','नक्शा बड़ा करें'],
     search:['Find station','স্টেশন খুঁজুন','स्टेशन खोजें'],
     share:['Share journey','যাত্রা শেয়ার করুন','यात्रा साझा करें'],
     guide:['Trip guide','যাত্রার গাইড','यात्रा गाइड'],
     explain:['How fares and times are estimated','ভাড়া ও সময়ের হিসাব','किराये और समय की गणना'],
     backRoute:['Back to directions','যাত্রার বিবরণে ফিরুন','निर्देशों पर लौटें'],
     disclosure:['December 2026 network · Check schedules before travelling.','ডিসেম্বর ২০২৬-এর নেটওয়ার্ক · যাত্রার আগে সময়সূচি দেখুন।','दिसंबर 2026 का नेटवर्क · यात्रा से पहले समय सारणी देखें।'],
     close:['Close','বন্ধ করুন','बंद करें'],
     options:['Journey options','যাত্রার বিকল্প','यात्रा के विकल्प'],
     timeLabel:['Boarding time in Kolkata (optional)','কলকাতায় ট্রেনে ওঠার সময় (ঐচ্ছিক)','कोलकाता में ट्रेन चढ़ने का समय (वैकल्पिक)'],
     clear:['Clear','মুছুন','हटाएँ'],
     wait:['Choose a time to estimate arrival. This does not check train availability.','পৌঁছনোর সময় জানতে ট্রেনে ওঠার সময় দিন। ট্রেনের সময়সূচি যাচাই করা হয় না।','पहुँचने का अनुमान लगाने के लिए समय चुनें। इससे ट्रेन की उपलब्धता की जाँच नहीं होती।'],
     passengers:['Passengers','যাত্রী সংখ্যা','यात्री'],
     minus:['Remove a passenger','যাত্রী কমান','एक यात्री घटाएँ'],
     plus:['Add a passenger','যাত্রী বাড়ান','एक यात्री जोड़ें'],
     apply:['Apply changes','প্রয়োগ করুন','लागू करें'],
     previous:['Previous station','আগের স্টেশন','पिछला स्टेशन'],
     time:['Set boarding time','ওঠার সময় বাছুন','चढ़ने का समय चुनें'],
     stops:['Stops','স্টেশন','स्टेशन'],
     single:['Change','লাইন বদল','बदलाव'],
     singleStop:['Stop','স্টেশন','स्टेशन'],
     group:['Est. total','মোট ভাড়া','कुल अनुमान'],
     change:['Changes','লাইন বদল','बदलाव'],
     fare:['Est. fare','আনুমানিক ভাড়া','अनुमानित किराया'],
     duration:['Est. time','আনুমানিক সময়','अनुमानित समय'],
     arrival:['Est. arrival','সম্ভাব্য আগমন','अनुमानित आगमन'],
     ride:['On train','ট্রেনে','ट्रेन में'],
     transfer:['Transfer','লাইন বদল','बदलाव'],
     distance:['Distance','দূরত্ব','दूरी'],
     total:['Total','মোট','कुल'],
     boarding:['Board','উঠুন','चढ़ें'],
     dismiss:['Done','শেষ','पूरा हुआ'],
     next:['Next station','পরের স্টেশন','अगला स्टेशन'],
     manual:['Advance one stop at a time. No location tracking.','প্রতি স্টেশনে নিজে এগিয়ে যান। অবস্থান ট্র্যাক করা হয় না।','हर स्टेशन पर खुद आगे बढ़ें। लोकेशन ट्रैक नहीं होती।'],
     copyLink:['Copy route link','রুটের লিঙ্ক কপি করুন','मार्ग का लिंक कॉपी करें'],
     send:['Share…','শেয়ার করুন…','साझा करें…'],
     picked:['Choose another station','অন্য স্টেশন বাছুন','दूसरा स्टेशन चुनें'],
     recents:['Recent stations','সাম্প্রতিক স্টেশন','हाल के स्टेशन'],
     nearest:['Nearest interchange','নিকটতম ইন্টারচেঞ্জ','निकटतम इंटरचेंज'],
     expandAll:['Show all stops','সব স্টেশন দেখুন','सभी स्टेशन दिखाएँ'],
     collapse:['Hide stops','মাঝের স্টেশন লুকান','स्टेशन छिपाएँ'],
     directions:['Directions','পথনির্দেশ','यात्रा के चरण'],
     viewMap:['View map','মানচিত্র দেখুন','नक्शा देखें']
    }
    const t=k=>msg[k]?pick(...msg[k]):tr(k)
    const line=l=>tr(l)+pick(' Line',' লাইন',' लाइन')
    const stops=n=>n+pick(n===1?' stop':' stops',' স্টেশন',' स्टेशन')
    const min=n=>n+pick(' min',' মিনিট',' मिनट')
    const riders=n=>n+pick(n===1?' passenger':' passengers',' জন যাত্রী',' यात्री')
    const km=d=>(d/1000).toFixed(1)+pick(' km',' কিমি',' किमी')
    const towards=s=>pick('Towards '+s,tr(s)+' অভিমুখে',tr(s)+' की ओर')
    const dot=l=>'<i class="dot" style="--c:'+colors[l]+'"></i>'
    const linesAt=s=>Object.keys(lines).filter(l=>lines[l].includes(s))
    const dots=s=>linesAt(s).map(dot).join('')
    const badge=l=>'<span class="line" style="--c:'+colors[l]+'">'+icon('rail')+line(l)+'</span>'
    const nameButton=s=>'<button class="stationLink" data-station="'+s+'">'+tr(s)+'</button>'
    function label(node,text){node.title=text;node.setAttribute('aria-label',text)}
    all('[data-t]').forEach(el=>el.textContent=t(el.dataset.t))
    all('[data-label]').forEach(el=>label(el,t(el.dataset.label)))
    all('dialog').forEach(el=>el.addEventListener('click',e=>{
     if(e.target.closest('[data-close]'))el.close()
     if(e.target!==el)return
     const r=el.getBoundingClientRect()
     if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()
    }))
    if(uiLang!=='en')document.title=t('planner')+' · Kolmet'
    
    const params=new URLSearchParams(location.search)
    const incoming=['from','to'].map(k=>params.getAll(k))
    const linked=incoming.every(v=>v.length===1&&graph.has(v[0]))
    let pair=linked?incoming.map(v=>v[0]):['Dakshineswar','Howrah Maidan']
    let board=/^(?:[01]\d|2[0-3]):[0-5]\d(?::(?:00|30))?$/.test(params.get('board'))?params.get('board'):''
    let party=/^(?:[1-9]|10)$/.test(params.get('riders'))?Number(params.get('riders')):1
    try{
     const resume=JSON.parse(sessionStorage.getItem('kolmet.plannerResume'))
     sessionStorage.removeItem('kolmet.plannerResume')
     if(resume?.url===location.href&&resume.pair?.length===2&&resume.pair.every(s=>graph.has(s))){
      pair=resume.pair
      if(/^(?:[01]\d|2[0-3]):[0-5]\d(?::(?:00|30))?$/.test(resume.board))board=resume.board
      if(Number.isInteger(resume.party)&&resume.party>0&&resume.party<=10)party=resume.party
     }
    }catch{}
    let trip,noticeTimer
    label($('mobileMap'),t('viewMap'));label($('lookup'),t('search'))
    const mapView=window.createMetroMap?.($('mapCanvas'),{lines,colors,onStation:stationDialog,onLine:l=>{
     if(!mapOpen)goView(true)
     guide.choose(l)
    },onMode:useRoute=>{if(mapOpen)guide.overview(useRoute)}})
    const guide=window.createLineGuide({map:mapView,stationDialog,plan:()=>goView(false)})
    const valid=p=>Array.isArray(p)&&p.length===2&&p.every(s=>typeof s==='string'&&graph.has(s))&&route(...p)?.length>0
    const same=(a,b)=>a[0]===b[0]&&a[1]===b[1]
    function urlForTrip(){
     const url=new URL(location.href)
     url.hash=''
     const q=new URLSearchParams({from:pair[0],to:pair[1]})
     if(board)q.set('board',board)
     if(party>1)q.set('riders',party)
     url.search=q
     return url
    }
    function syncUrl(){
     const url=urlForTrip();url.hash=location.hash
     try{history.replaceState(null,'',url)}catch{}
     try{sessionStorage.setItem('kolmet.homeRoute',JSON.stringify(pair))}catch{}
    }
    function toast(message){
     clearTimeout(noticeTimer);$('notice').textContent=message
     noticeTimer=setTimeout(()=>$('notice').textContent='',2700)
    }
    function modal(title,html){
     $('modalTitle').textContent=title
     $('modalBody').innerHTML=html
     if(!$('modal').open)$('modal').showModal()
     $('modal').scrollTop=0
    }
    function clock(start,delta){
     const [h,m,seconds]=start.split(':').map(Number),v=h*60+m+delta
     return String(Math.floor(v/60)%24).padStart(2,'0')+':'+String(v%60).padStart(2,'0')+(seconds===30?':30':'')+(v>=1440?' (+1)':'')
    }
    function stat(value,key){return '<div><strong>'+value+'</strong><span>'+t(key)+'</span></div>'}
    function row(key,val){return '<div class="row"><span>'+key+'</span><b>'+val+'</b></div>'}
    
    // Render stop-level directions. All labels use the same canonical station IDs as the map.
    function timeline(){
     const {time,legs,path,total,fare}=trip
     let html='<button class="stats" id="stats" aria-label="'+t('options')+'">'+stat(min(time),'duration')+stat('₹'+fare*party,party>1?'group':'fare')+stat(path.length,path.length===1?'singleStop':'stops')+stat(legs.length-1,legs.length===2?'single':'change')+'</button>'
     if(board)html+='<div class="arrival">'+icon('time')+t('arrival')+' <strong>'+clock(board,time)+'</strong> IST</div>'
     html+='<div class="row subhead"><h2>'+t('directions')+'</h2><span>'+km(total)+'</span></div><div class="timeline">'
     let elapsed=0
     legs.forEach(({s,t:dest,n,l,dir,stops:points,time:duration},i)=>{
      const transfer=i>0
      html+='<article style="--c:'+colors[l]+'"><div class="node'+(transfer?' junction':'')+'">'+nameButton(s)+(transfer?'<span class="change">'+icon('swapArrows')+t('transfer')+' · '+min(7)+'</span>':'')+(board?'<time>'+clock(board,elapsed)+'</time>':'')+'</div>'
      if(transfer)elapsed+=7
      html+='<div class="leg"><div class="row lineInfo">'+badge(l)+'<span>'+towards(dir)+'</span></div>'
      const q=urlForTrip().searchParams
      q.set('line',l);q.set('station',s);q.set('toward',dir)
      if(board)q.set('at',clock(board,elapsed).slice(0,5))
      html+='<button type="button" class="previewTimes" aria-expanded="false" aria-controls="legTimes'+i+'" data-leg="'+i+'" aria-label="'+t('times')+' · '+tr(s)+' → '+tr(dir)+'">'+icon('time')+t('times')+icon('down')+'</button>'
      const intermediate=points.slice(1,-1)
      const caption=stops(n)+' · '+min(duration)
      if(intermediate.length){
        html+='<details><summary>'+caption+icon('down')+'</summary><div class="calling">'+intermediate.map(s=>'<div>'+nameButton(s)+'</div>').join('')+'</div></details>'
      }else html+='<span class="nonstop">'+caption+'</span>'
      html+='<div class="legTimes" id="legTimes'+i+'" hidden><div class="legPreview"></div><a class="timesLink" href="times.html?'+q+'">'+t('fullTable')+icon('right')+'</a></div></div></article>';elapsed+=duration
     })
     return html+'<div class="node final" style="--c:'+colors[legs.at(-1).l]+'">'+nameButton(pair[1])+(board?'<time>'+clock(board,elapsed)+'</time>':'')+'</div></div>'
    }
    // Preview only this leg. Navigation requires a separate, labelled link.
    function showLegPreview(btn){
     const panel=$(btn.getAttribute('aria-controls')),index=+btn.dataset.leg
     const open=panel.hidden
     panel.hidden=!open
     btn.setAttribute('aria-expanded',open)
     if(!open)return
     const {l,s,t:dest,dir}=trip.legs[index]
     const schedule=window.KolmetSchedule,clockNow=schedule.now()
     let threshold=board?schedule.minutes(board):clockNow.minute+clockNow.second/60
     for(const leg of trip.legs.slice(0,index))threshold+=leg.time+7
     const day=clockNow.day+Math.floor(threshold/1440)
     const info=schedule.board(l,s,dir,day)
     const choices=info.runs.filter(r=>r.at>=threshold%1440).slice(0,3)
     const link=panel.querySelector('.timesLink'),url=new URL(link.href)
     url.searchParams.set('day',day)
     link.href=url.href
     const header='<div class="previewHead">'+tr(s)+' → '+tr(dest)+' · '+(day>clockNow.day?pick('Tomorrow','আগামীকাল','कल')+' · ':'')+'IST</div>'
     const note=info.provisional?'<small>'+t('trialTimes')+'</small>':''
     let rows=choices.map(r=>{
      const end=r.stops.find(p=>p.station===dest)
      const display=p=>(p.estimated?'≈ ':'')+schedule.time(p.at)
      return '<div class="previewPair"><b>'+display(r)+'</b>'+icon('right')+'<span>'+display(end)+'</span><small>'+min(end.at-r.at)+'</small></div>'
     }).join('')
     if(!rows)rows=info.boundsOnly?t('endsOnly')+' · '+tr(info.service.from)+' · '+schedule.time(info.first)+' – '+schedule.time(info.last):t(info.closed?'noService':'noMore')
     panel.querySelector('.legPreview').innerHTML=header+note+rows
    }
    function render(track=true){
     trip=itinerary(...pair)
     ;['choose-from','choose-to'].forEach((id,i)=>{
      const s=pair[i],node=$(id).querySelector('strong')
      node.innerHTML=tr(s);node.title=tr(s)
     })
     $('party').querySelector('span').textContent=riders(party)
     $('when').querySelector('span').textContent=board?clock(board,0)+' IST':t('time')
     const ok=!!trip?.path.length
     $('actions').hidden=!ok
     if(ok){
      $('result').innerHTML=timeline();$('stats').onclick=()=>options(false)
      $('result').querySelectorAll('.previewTimes').forEach(btn=>btn.onclick=()=>showLegPreview(btn))
      if(track)remember()
      saveLabel()
     }else{
      const title=trip?'Same station':'No metro-only route'
      const message=trip?'Choose a different destination.':'You’ll need another form of transport between these lines.'
      $('result').innerHTML='<div class="empty">'+icon('route')+'<h2>'+tr(title)+'</h2><p>'+tr(message)+'</p><button class="pill">'+t('picked')+'</button></div>'
      $('result').querySelector('button').onclick=()=>openSearch(1)
     }
     refreshGuide()
     if(track||linked)syncUrl()
     mapView?.update({from:pair[0],to:pair[1],path:trip?.path??null})
    }
    $('swap').onclick=()=>{pair.reverse();render()}
    $('choose-from').onclick=()=>openSearch(0)
    $('choose-to').onclick=()=>openSearch(1)
    $('lookup').onclick=()=>openSearch(2)
    document.addEventListener('click',e=>{
     const s=e.target.closest('.stationLink')?.dataset.station
     if(s)stationDialog(s)
    })
    function choose(index,s){
     pair[index]=s;render();goView(false)
    }
    function stationDialog(s){
     if(!graph.has(s))return
     const routes=linesAt(s),kind=routes.length>1?'Interchange':graph.get(s).length===1?'Terminus':'Through station'
     const closest=routes.flatMap(l=>lines[l].filter(n=>graph.get(n).length>2).map(n=>({n,d:Math.abs(lines[l].indexOf(s)-lines[l].indexOf(n))}))).sort((x,y)=>x.d-y.d)[0]
     let html='<div class="row"><p>'+tr(kind)+'</p><button id="showStation" class="pill">'+icon('target')+t('viewMap')+'</button></div>'
     for(const l of routes){
      const list=lines[l],index=list.indexOf(s)
      html+='<div class="box"><div class="row">'+badge(l)+'<span>'+(index+1)+' / '+list.length+'</span></div>'
      for(const [n,k] of graph.get(s))if(k===l){
        const toward=list.indexOf(n)<index?list[0]:list.at(-1)
        const query=new URLSearchParams({line:l,station:s,toward})
        const schedule=window.KolmetSchedule,clock=schedule.now()
        const times=schedule.board(l,s,toward,clock.day)
        const next=times.runs.find(r=>r.at>=clock.minute&&(!Number.isInteger(r.at)?r.at>=clock.minute+clock.second/60:true))
        const nextLabel=next?(next.provisional?t('trialTimes')+' · ':'')+(next.estimated?'≈ ':'')+schedule.time(next.at)+' IST':times.boundsOnly?t('endsOnly'):t(times.closed?'noService':'noMore')
        html+='<div class="neighbor"><div>'+towards(toward)+'</div><div class="row">'+nameButton(n)+'<span>'+km(distance(l,s,n))+'</span></div><div class="row scheduleRow"><span class="stationTime">'+icon('time')+nextLabel+'</span><a class="stationBoard" href="times.html?'+query+'">'+t('times')+icon('right')+'</a></div></div>'
      }
      html+='</div>'
     }
     html+='<p class="stationDisclaimer">'+pick('Next listed trains in IST · ≈ estimated','পরের ট্রেনের সময় IST · ≈ আনুমানিক','अगली सूचीबद्ध ट्रेनें IST · ≈ अनुमानित')+'</p>'
     if(closest?.d)html+='<p>'+t('nearest')+' · '+nameButton(closest.n)+' ('+stops(closest.d)+')</p>'
     if(notes[s])html+='<p>'+tr(notes[s])+'</p>'
     modal(tr(s),html+'<div class="stationActions"><button class="pill" id="origin">'+tr('Start here')+'</button><button class="primary" id="destination">'+tr('End here')+'</button></div>')
     $('showStation').onclick=()=>{
      $('modal').close()
      if(!mapOpen)goView(true)
      guide.hide()
      requestAnimationFrame(()=>mapView.locate(s))
     }
     ;['origin','destination'].forEach((id,i)=>$(id).onclick=()=>{$('modal').close();choose(i,s)})
    }
    
    // Station search supports English, Bengali and Hindi simultaneously.
    const aliases={'Jai Hind Biman Bandar':'airport ccu dum dum airport বিমানবন্দর এয়ারপোর্ট हवाई अड्डा एयरपोर्ट','Mahanayak Uttam Kumar':'tollygunge টালিগঞ্জ टॉलीगंज','Kavi Subhash':'new garia নিউ গড়িয়া न्यू गरिया','Hemanta Mukhopadhyay':'ruby রুবি रूबी','Salt Lake Sector V':'sector 5 sector five সেক্টর ফাইভ सेक्टर पाँच','Shobhabazar Sutanuti':'sovabazar','Majerhat':'majherhat','Beleghata':'beliaghata','Esplanade':'dharmatala dharmatolla ধর্মতলা धर्मतला','Mahatma Gandhi Road':'mg road'}
    const clean=s=>s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu,'')
    const catalog=[...graph.keys()].map(s=>({s,terms:[...stationTerms.get(s),aliases[s]||''].map(clean)}))
    let target=0,filter=''
    const query=$('query')
    query.placeholder=tr('Station, airport or area')
    function results(){
     const q=clean(query.value),box=$('matches')
     const recentNames=[...new Set(recent.flat())].slice(0,4)
     box.replaceChildren()
     const rank=({s,terms})=>{
      if(!q)return recentNames.includes(s)&&!filter?recentNames.indexOf(s):10
      return terms.includes(q)?0:terms.some(k=>k.startsWith(q))?1:2
     }
     const found=catalog.filter(({s,terms})=>(!filter||lines[filter].includes(s))&&terms.some(k=>k.includes(q)))
     found.sort((a,b)=>rank(a)-rank(b)||tr(a.s).localeCompare(tr(b.s),uiLang))
     for(const {s} of found){
      const item=document.createElement('button')
      item.innerHTML=dots(s)+'<span>'+tr(s)+'</span>'+(recentNames.includes(s)&&!q&&!filter?icon('time'):'')+'<small>'+linesAt(s).map(tr).join(' / ')+'</small>'
      item.onclick=()=>{$('search').close();if(target===2)stationDialog(s);else choose(target,s)}
      box.append(item)
     }
     if(!found.length)box.textContent=tr('No stations found. Try another name.')
     box.scrollTop=0
    }
    for(const l of ['',...Object.keys(lines)]){
     const btn=document.createElement('button')
     btn.innerHTML=l?dot(l)+tr(l):pick('All','সব','सभी')
     btn.onclick=()=>{filter=l;all('#filters button').forEach(b=>b.setAttribute('aria-pressed',btn===b));results()}
     $('filters').append(btn)
    }
    function openSearch(i){
     target=i;$('prompt').textContent=tr(['Starting station','Destination','Station information'][i])
     query.value='';$('filters').firstElementChild.click();$('search').showModal();query.focus()
    }
    query.oninput=results
    $('search').onkeydown=e=>{
     if(e.isComposing)return
     if(e.target===query&&e.key==='Enter'){e.preventDefault();$('matches').firstElementChild?.click()}
     if(!['ArrowUp','ArrowDown'].includes(e.key))return
     const buttons=[query,...all('#matches button')],i=buttons.indexOf(e.target)
     if(i<0)return
     e.preventDefault();buttons[(i+buttons.length+(e.key==='ArrowDown'?1:-1))%buttons.length].focus()
    }
    // Clock input is a user-chosen boarding time, never a scheduled departure.
    let draft
    function breakdown(){
     $('riders').value=draft
     $('minus').disabled=draft<=1;$('plus').disabled=draft>=10
     $('breakdown').innerHTML=trip?.legs.length?
      '<div class="box">'+row(t('fare'),'₹'+trip.fare+' × '+draft+' = ₹'+trip.fare*draft)+row(t('ride'),min(trip.minutes))+
      (trip.transfer?row(t('transfer'),(trip.legs.length-1)+' × '+min(7)):'')+row(t('duration'),min(trip.time))+
      ($('board').value?row(t('arrival'),clock($('board').value,trip.time)+' IST'):'')+'</div>':''
    }
    function options(time){
     draft=party;$('board').value=board;breakdown();$('options').showModal()
     if(time)$('board').focus();else $('plus').focus()
    }
    $('party').onclick=()=>options(false)
    $('when').onclick=()=>options(true)
    $('board').oninput=breakdown
    $('resetTime').onclick=()=>{$('board').value='';breakdown()}
    $('minus').onclick=()=>{draft--;breakdown()}
    $('plus').onclick=()=>{draft++;breakdown()}
    $('tune').onsubmit=e=>{
     e.preventDefault();board=$('board').value;party=draft;$('options').close();render(false);syncUrl()
    }
    $('method').onclick=()=>{
     const first=localText('Standard single ride, per person. Each line is priced separately by distance, then added for changes. Blue uses ₹5, ₹10, ₹15, ₹20 and ₹25 at the 2, 5, 10 and 20 km thresholds. Other lines use ₹5, ₹10, ₹20 and ₹30 at 2, 5 and 10 km. Yellow uses the same bands as an approximation. Integrated fares, discounts and current prices may differ. Confirm at the station.')
     const second=pick('Full journeys typically take 32 minutes on Green, 23 on Orange and 17 on Purple. Estimates use distance and stop counts. Blue and Yellow assume 39 km/h plus 30 seconds per stop. Allow 7 minutes per change. Entry, exit, first wait and delays are excluded. Check Train times for individual runs.','সবুজ, কমলা ও বেগুনি লাইনের পুরো যাত্রায় সাধারণত ৩২, ২৩ ও ১৭ মিনিট লাগে। মাঝের সময় দূরত্ব ও স্টেশন সংখ্যা অনুযায়ী আনুমানিক। নীল ও হলুদ লাইনে ঘণ্টায় ৩৯ কিমি এবং প্রতি স্টেশনে ৩০ সেকেন্ড ধরা হয়েছে। লাইন বদলাতে ৭ মিনিট। প্রবেশ, প্রস্থান, প্রথম ট্রেনের অপেক্ষা ও দেরি বাদ।','हरी, नारंगी और बैंगनी लाइन पर पूरी यात्रा सामान्यतः 32, 23 और 17 मिनट की है। अनुमान दूरी और स्टेशनों पर आधारित हैं। नीली और पीली लाइन पर 39 किमी/घंटा और प्रति स्टेशन 30 सेकंड माने हैं। बदलाव के लिए 7 मिनट शामिल हैं। प्रवेश, निकास, पहली प्रतीक्षा और देरी शामिल नहीं हैं।')
     modal(tr('How estimates work · Sources'),'<p>'+first+'</p><p>'+second+'</p><p>'+t('disclosure')+'</p>'+
     '<a class="source" href="https://mtp.indianrailways.gov.in/offerings/schemes-and-services/preview/115" target="_blank" rel="noopener">'+tr('Official fare matrix ↗')+'</a>'+
     '<a class="source" href="https://mtp.indianrailways.gov.in/uploads/files/1709894160765-DMM%20MRK%202024.pdf#page=176" target="_blank" rel="noopener">'+tr('Station distances ↗')+'</a>'+
     '<a class="source" href="https://mtp.indianrailways.gov.in/ministry/about-us" target="_blank" rel="noopener">'+tr('Network extensions ↗')+'</a>')
    }
    
    // Keep favourites compatible with earlier Kolmet versions.
    const key='kolmet.trips.1'
    let saved=[],recent=[],persistent=true
    try{
     const data=JSON.parse(localStorage.getItem(key)||'{}')
     if(Array.isArray(data.saved))saved=data.saved.filter(valid)
     if(Array.isArray(data.recent))recent=data.recent.filter(valid).slice(0,6)
    }catch{persistent=false}
    function store(){try{localStorage.setItem(key,JSON.stringify({saved,recent}));persistent=true}catch{persistent=false}}
    function remember(){
     recent=[pair.slice(),...recent.filter(p=>!same(p,pair))].slice(0,6);store()
    }
    function saveLabel(){
     const isSaved=saved.some(p=>same(p,pair))
     $('save').setAttribute('aria-pressed',isSaved)
     label($('save'),tr(isSaved?'Remove from saved journeys':'Save this journey'))
    }
    $('save').onclick=()=>{
     const remove=saved.some(p=>same(p,pair))
     saved=remove?saved.filter(p=>!same(p,pair)):[pair.slice(),...saved]
     store();saveLabel();toast(tr(remove?'Removed from saved journeys.':persistent?'Saved in My trips.':'Storage unavailable. Saved for this tab only.'))
    }
    function library(){
     $('storage').textContent=tr(persistent?'Trips stay in this browser. Recent journeys include the last six routes you planned.':'Browser storage unavailable. Trips last only in this tab.')
     for(const [id,list] of [['saved',saved],['recent',recent]]){
      const box=$(id);box.replaceChildren()
      if(!list.length)box.textContent=tr(id==='saved'?'Select ☆ Save trip on a route to keep it here.':'No recent journeys.').replace('☆','')
      for(const p of list){
       const entry=document.createElement('div'),open=document.createElement('button'),stats=itinerary(...p)
       entry.className='row record';open.className='trip'
       open.innerHTML=p.map(tr).join(' → ')+'<small>'+stats.legs.map(l=>dot(l.l)).join('')+min(stats.time)+' · ₹'+stats.fare+' · '+stops(stats.path.length)+'</small>'
       open.onclick=()=>{pair=p.slice();$('library').close();render();goView(false)}
       entry.append(open)
       if(id==='saved'){
        const del=document.createElement('button');del.className='circle';del.innerHTML=icon('close')
        label(del,tr('Remove from saved journeys')+' '+p.map(tr).join(' → '))
        del.onclick=()=>{saved=saved.filter(q=>!same(q,p));store();saveLabel();library()}
        entry.append(del)
       }
       box.append(entry)
      }
     }
     $('clear').hidden=!recent.length
    }
    $('trips').onclick=()=>{library();$('library').showModal()}
    $('clear').onclick=()=>{recent=[];store();library()}
    $('library').onclose=()=>{if(location.hash==='#trips')history.replaceState(null,'','#plan')}
    $('share').onclick=()=>{
     const text=['KOLMET · '+pair.map(tr).join(' → '),t('duration')+' '+min(trip.time)+' · '+t(party>1?'group':'fare')+' ₹'+trip.fare*party+' · '+riders(party),
     board?board+' – '+clock(board,trip.time)+' IST':'',...trip.legs.map(leg=>line(leg.l)+' · '+tr(leg.s)+' → '+tr(leg.t)+' · '+towards(leg.dir)+' ('+stops(leg.n)+')'),tr('One way · First train wait excluded')].filter(Boolean).join('\n')
     const url=/^https?:$/.test(location.protocol)&&!['localhost','127.0.0.1','[::1]'].includes(location.hostname)?urlForTrip().href:''
     modal(t('share'),'<textarea readonly id="summary" rows="8"></textarea><div class="shareRow"><button id="copy" class="primary">'+icon('copyIcon')+tr('Copy journey')+'</button>'+(url?'<button id="copyLink" class="pill">'+t('copyLink')+'</button>':'')+(navigator.share?'<button class="pill" id="send">'+t('send')+'</button>':'')+'</div><p id="copied" role="status"></p>')
     const summary=$('summary');summary.value=text;label(summary,tr('Journey summary'))
     async function copy(value){
      summary.value=value
      try{await navigator.clipboard.writeText(value);$('copied').textContent=tr('Journey copied.')}
      catch{summary.focus();summary.select();$('copied').textContent=tr('Copy the selected text below.')}
     }
     $('copy').onclick=()=>copy(text)
     if(url)$('copyLink').onclick=()=>copy(url)
     if(navigator.share)$('send').onclick=async()=>{try{await navigator.share({title:'Kolmet',text,...(url?{url}:{})})}catch(e){if(e.name!=='AbortError')await copy(text)}}
    }
    
    // Manual guide. Transfers have their own step before the next train.
    let steps=[],step=0
    function refreshGuide(){
     step=0
     try{
      const session=JSON.parse(sessionStorage.getItem('kolmet.inProgress'))
      if(session&&valid(session.pair)&&same(session.pair,pair)&&Number.isInteger(session.step)&&session.step>0&&session.step<trip.path.length+trip.legs.length)step=session.step
     }catch{}
     $('startRide').querySelector('span').textContent=step?pick('Resume guide','গাইড চালিয়ে যান','गाइड जारी रखें'):t('guide')
    }
    function checkpoint(){
     try{sessionStorage.setItem('kolmet.inProgress',JSON.stringify({pair,step}))}catch{}
    }
    $('guide').onclose=refreshGuide
    function showStep(){
     checkpoint()
     const {station,l,dir,change,elapsed,remain,end,transferAt}=steps[step]
     const finished=step===steps.length-1
     const next=steps[step+1]
     const title=finished?tr('Destination'):change?t('transfer'):step===0?t('boarding'):pick('Current stop','বর্তমান স্টেশন','वर्तमान स्टेशन')
     const note=finished?pick('Leave the train here.','এখানে নামুন।','यहाँ उतरें।'):
     transferAt?pick('Get off here to change trains.','লাইন বদলাতে এখানে নামুন।','ट्रेन बदलने के लिए यहाँ उतरें।'):
     towards(dir)
     $('stage').innerHTML='<div class="guideInfo">'+badge(l)+'<label class="jump">'+(step+1)+' / '+steps.length+icon('down')+'<select id="jump"></select></label></div>'+
     '<progress value="'+(step+1)+'" max="'+steps.length+'"></progress><small>'+title+'</small><h3>'+tr(station)+'</h3><p>'+note+'</p>'+
     (finished?'':('<div class="box">'+row(next.change?t('transfer'):t('next'),next.change?line(next.l):tr(next.station))+(remain?row(tr(end),stops(remain)):'')+row(t('duration'),min(trip.time-elapsed))+'</div>'))+
     '<p class="manual">'+t('manual')+'</p>'
     const selector=$('jump')
     label(selector,pick('Go to a stop','স্টেশন বাছুন','स्टेशन पर जाएँ'))
     steps.forEach(({station,change,l},i)=>selector.add(new Option((i+1)+'. '+tr(station)+(change?' · '+t('transfer')+' · '+line(l):''),i)))
     selector.selectedIndex=step
     selector.onchange=()=>{step=selector.selectedIndex;showStep();$('jump').focus()}
     $('previous').disabled=step===0
     $('next').innerHTML=finished?t('dismiss')+icon('check'):(next.change?t('transfer'):t('next'))+icon('right')
    }
    $('startRide').onclick=()=>{
     steps=[];let since=0
     trip.legs.forEach((leg,i)=>{
      if(i)since+=7
      leg.stops.forEach((s,j)=>{
       const progress=estimatedRide(leg.l,leg.s,s)
       steps.push({station:s,l:leg.l,dir:leg.dir,end:leg.t,remain:leg.n-j,elapsed:since+progress,change:i>0&&j===0,transferAt:j===leg.n&&i<trip.legs.length-1})
      })
      since+=leg.time
     })
     showStep();$('guide').showModal()
    }
    $('previous').onclick=()=>{if(step>0){step--;showStep()}}
    $('next').onclick=()=>{if(step===steps.length-1){step=0;checkpoint();$('guide').close()}else{step++;showStep()}}
    
    // Mobile sections share one route and retain map position while switching.
    const screen=matchMedia('(max-width:840px)')
    let mapOpen=location.hash==='#map'
    function goView(show,write=true){
     mapOpen=show
     if(write)history.replaceState(null,'',show?'#map':'#plan')
     document.body.classList.toggle('showMap',show)
     if(!show)expand(false)
     all('#primary a[href^="#"]').forEach(a=>a.setAttribute('aria-current',a.hash===(show?'#map':'#plan')?'page':'false'))
     window.scrollTo(0,0)
     if(window.kolmetTab)window.kolmetTab(show?'plan#map':'plan')
     $('atlas').hidden=!show
     if(show)guide.open(!write)
     else guide.clear()
     requestAnimationFrame(()=>{if(show||!screen.matches)mapView?.resize()})
    }
    function expand(state){
     document.body.classList.toggle('expanded',state)
     $('expandMap').innerHTML=icon(state?'close':'expand')
     label($('expandMap'),t(state?'close':'full'))
     $('expandMap').setAttribute('aria-expanded',state)
     guide.hide()
     for(const el of [document.querySelector('header'),$('plan'),$('atlas'),document.querySelector('footer'),$('tabs')])if(el)el.inert=state
    }
    $('expandMap').onclick=()=>expand(!document.body.classList.contains('expanded'))
    document.addEventListener('keydown',e=>{
     if(e.key==='Escape'&&!document.querySelector('dialog[open]'))expand(false)
    })
    $('mobileMap').onclick=()=>goView(true)
    $('backRoute').onclick=()=>goView(false)
    all('#primary a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();goView(a.hash==='#map')})
    screen.onchange=()=>{expand(false);guide.hide();requestAnimationFrame(()=>mapView.resize())}
    window.plannerView=goView
    window.keepJourney=()=>sessionStorage.setItem('kolmet.plannerResume',JSON.stringify({url:location.href,pair,party,board}))
    render(linked)
    addEventListener('DOMContentLoaded',()=>{
     const language=$('language'),wrap=document.createElement('label')
     wrap.className='lang-control';wrap.innerHTML=icon('globe')+pick('English','বাংলা','हिन्दी')+icon('down')
     language.before(wrap);wrap.append(language)
     const install=$('install');install.innerHTML=icon('download')+'<span>'+pick('Install app','ইনস্টল','इंस्टॉल')+'</span>'
     label(install,tr('Install'))
     goView(mapOpen,false)
    
     if(location.hash==='#trips')$('trips').click()
    })
    })()
    