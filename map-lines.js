// Companion to the schematic. Use the same service-day and stop data as Train times.
window.createLineGuide=function({map,stationDialog,plan}){

    const $=id=>document.getElementById(id),host=$('atlas'),p=pick
    const {allRuns,now,time,weekday}=window.KolmetSchedule
    const icon=k=>'<svg class="ic" aria-hidden="true"><use href="#ic-'+k+'"/></svg>'
    const title=l=>tr(l)+p(' Line',' লাইন',' लाइन')
    const dot=l=>'<i class="dot" style="--c:'+colors[l]+'"></i>'
    const min=n=>n+p(' min',' মিনিট',' मिनट')
    const count=n=>n+p(' stations',' স্টেশন',' स्टेशन')
    const km=(l,a,b)=>(distance(l,a,b)/1000).toFixed(1)+p(' km',' কিমি',' किमी')
    const direction=()=>toward===lines[line][0]?[...lines[line]].reverse():lines[line].slice()
    const timesText=p('Train times','ট্রেনের সময়','ट्रेन का समय')
    const atlasTitle=p('Explore lines','লাইন ঘুরে দেখুন','लाइनें देखें')
    const close=p('Close','বন্ধ করুন','बंद करें')
    const reverse=p('Reverse direction','দিক বদলান','दिशा बदलें')
    const full=p('Full network','সব লাইন','सभी लाइनें')
    const chooseTrain=p('Choose a train','ট্রেন বাছুন','ट्रेन चुनें')
    const currentDate=p('Travel day','যাত্রার দিন','यात्रा का दिन')
    const loadingDay=new Intl.DateTimeFormat(uiLang+'-IN',{day:'numeric',month:'short',weekday:'short',timeZone:'UTC'})
    const opt=(id,s)=>'<option value="'+id+'">'+s+'</option>'
    const control=(id,label,ic)=>'<button class="circle" id="'+id+'" title="'+label+'" aria-label="'+label+'">'+icon(ic)+'</button>'
    const sheetClose=control('atlasClose',close,'close')
    const q=new URLSearchParams(location.search)
    let day=now().day,line='',toward='',trains=[],chosen=null,shown=false,today=day
    const sheet=$('mapPanel')
    function setVisible(value){
     shown=value;host.classList.toggle('reveal',shown);sheet.setAttribute('aria-expanded',shown)
     $('map').classList.toggle('sheetOpen',shown)
     if(shown){host.scrollTop=0;host.querySelector('#atlasClose')?.focus({preventScroll:true})}
    }
    sheet.onclick=()=>setVisible(!shown)
    function tie(){
     $('atlasClose').onclick=()=>{setVisible(false);sheet.focus()}
     host.querySelectorAll('[data-see]').forEach(btn=>btn.onclick=()=>{setVisible(false);stationDialog(btn.dataset.see)})
     host.querySelectorAll('[data-line-card]').forEach(btn=>btn.onclick=()=>choose(btn.dataset.lineCard))
     host.scrollTop=0
    }
    function sync(){
     if(!document.body.classList.contains('showMap'))return
     const url=new URL(location.href)
     for(const key of ['line','toward','day','dep','origin'])url.searchParams.delete(key)
     if(line){
      url.searchParams.set('line',line);url.searchParams.set('toward',toward)
      url.searchParams.set('day',day)
      if(chosen){url.searchParams.set('dep',time(chosen.start));url.searchParams.set('origin',chosen.from)}
     }
     url.hash='map'
     try{history.replaceState(null,'',url)}catch{}
    }
    function overview(useRoute=false){
     line='';chosen=null;trains=[]
     sheet.innerHTML=icon('rail')+atlasTitle
     let html='<div class="row"><h1>'+atlasTitle+'</h1>'+sheetClose+'</div><p class="atlasSubtitle">'+
      p('5 lines · 55 stations · Select a line for times','৫ লাইন · ৫৫ স্টেশন · সময়ের জন্য লাইন বাছুন','5 लाइनें · 55 स्टेशन · समय के लिए लाइन चुनें')+'</p>'
     html+='<div class="atlasCards">'
     for(const l of Object.keys(lines)){
      const list=lines[l],a=list[0],b=list.at(-1)
      html+='<button data-line-card="'+l+'" style="--c:'+colors[l]+'"><span class="row"><strong>'+icon('rail')+title(l)+'</strong><small>'+count(list.length)+'</small></span><span class="row"><span>'+tr(a)+' → '+tr(b)+'</span>'+icon('right')+'</span></button>'
     }
     host.innerHTML=html+'</div><div class="xfer"><h3>'+p('Interchanges','লাইন বদল','इंटरचेंज')+'</h3>'+
      ['Esplanade','Noapara'].map(s=>'<button data-see="'+s+'">'+Object.keys(lines).filter(l=>lines[l].includes(s)).map(dot).join('')+tr(s)+'</button>').join('')+'</div>'+
      '<button class="pill" id="atlasRoute">'+icon('route')+p('Journey planner','যাত্রার পরিকল্পনা','यात्रा की योजना')+'</button>'
     $('atlasRoute').onclick=plan
     tie();sync()
    }
    function choose(l,opts={}){
     if(!Object.hasOwn(lines,l)){map.mode(false);return}
     line=l
     toward=opts.toward===lines[l][0]?lines[l][0]:lines[l].at(-1)
     day=+opts.day>=today&&+opts.day<today+7?+opts.day:today
     if(!Number.isInteger(day))day=today
     render(opts)
    }
    function render(opts={}){
     const list=direction(),first=list[0]
     trains=allRuns(line,toward,day)
     const clock=now()
     const wanted=trains.find(r=>r.from===opts.origin&&time(r.start)===opts.dep)
     chosen=wanted||trains.find(r=>day!==clock.day||r.start>=clock.minute+(Number.isInteger(r.start)?0:clock.second/60))||trains.at(-1)||null
     const origin=chosen?.from||first
     const nextDay=[1,2,3,4,5,6].map(n=>day+n).find(d=>d<today+7&&allRuns(line,toward,d).length)
     const stations=chosen?chosen.stops.map(p=>p.station):list
     const when=new URLSearchParams({line,station:origin,toward,day})
     if(chosen){when.set('at',time(chosen.start).slice(0,5));when.set('dep',time(chosen.start));when.set('origin',chosen.from)}
     const days=Array.from({length:7},(_,i)=>opt(today+i,(i?'':p('Today · ','আজ · ','आज · '))+loadingDay.format((today+i)*86400000))).join('')
     const runs=trains.map((r,i)=>opt(i,time(r.start)+' · '+(r.id||time(r.end))+(r.from!==first?' · '+tr(r.from):''))).join('')
     sheet.innerHTML=dot(line)+tr(line)+' · '+p('Stops','স্টেশন','स्टेशन')
     host.style.setProperty('--c',colors[line])
     host.innerHTML='<div class="row"><button id="allLines">'+icon('right')+full+'</button>'+sheetClose+'</div>'+
      '<div class="row lineName"><h1>'+dot(line)+title(line)+'</h1>'+control('flipLine',reverse,'swapArrows')+'</div>'+
      '<p class="atlasDir">'+tr(first)+' → '+tr(toward)+'</p>'+
      '<div class="railInputs"><select id="atlasDay" aria-label="'+currentDate+'">'+days+'</select>'+
      '<select id="atlasTrain" aria-label="'+chooseTrain+'" '+(trains.length?'':'disabled')+'>'+(runs||opt('','—'))+'</select></div>'+
      '<div class="row atlasStats"><span>'+count(stations.length)+' · '+km(line,origin,toward)+'</span>'+(chosen?'<b>'+min(chosen.end-chosen.start)+'</b>':'')+'</div>'+
      '<a class="pill atlasBoard" href="times.html?'+when+'">'+icon('time')+timesText+icon('right')+'</a>'+
      '<p class="atlasNote">'+(chosen?((chosen.provisional?p('Provisional · ','অস্থায়ী · ','अस्थायी · '):'')+
       p('IST · ≈ estimated · Minutes between stops','IST · ≈ আনুমানিক · দুই স্টেশনের মাঝে সময়','IST · ≈ अनुमानित · स्टेशनों के बीच का समय')):
       window.KolmetTimes[line].closed?.includes(weekday(day))?p('No regular trains on this day','এই দিন নিয়মিত ট্রেন নেই','इस दिन नियमित ट्रेनें नहीं हैं'):p('First and last trains only','শুধু প্রথম ও শেষ ট্রেন','सिर्फ पहली और आखिरी ट्रेन'))+'</p>'+
      (!chosen&&nextDay?'<button class="atlasNext" id="atlasNext">'+p('Next service','পরের পরিষেবা','अगली सेवा')+' · '+loadingDay.format(nextDay*86400000)+icon('right')+'</button>':'')+
      '<div class="atlasStops">'+stations.map((s,i)=>{
       const stop=chosen?.stops[i],prev=chosen?.stops[i-1]
       const elapsed=prev?min(stop.at-prev.at):''
       const other=Object.keys(lines).filter(l=>l!==line&&lines[l].includes(s))
       return '<button data-see="'+s+'"><i></i><span>'+tr(s)+other.map(dot).join('')+'</span>'+
        (stop?'<b>'+(stop.estimated?'≈ ':'')+time(stop.at)+'</b>':'')+
        (prev?'<small>'+elapsed+'</small>':'')+'</button>'
      }).join('')+'</div>'
     if($('atlasNext'))$('atlasNext').onclick=()=>{day=nextDay;render()}
     $('allLines').onclick=()=>map.mode(false)
     $('atlasDay').value=day
     $('atlasDay').onchange=e=>{day=+e.target.value;render();$('atlasDay').focus({preventScroll:true})}
     $('atlasTrain').value=trains.indexOf(chosen)
     $('atlasTrain').onchange=e=>{
      const r=trains[+e.target.value];render({dep:time(r.start),origin:r.from});$('atlasTrain').focus({preventScroll:true})
     }
     $('flipLine').onclick=()=>{toward=first;render();$('flipLine').focus({preventScroll:true})}
     map.showLine(line,stations,chosen,loadingDay.format(day*86400000))
     tie();sync()
    }
    function open(initial){
     if(initial&&Object.hasOwn(lines,q.get('line')))choose(q.get('line'),Object.fromEntries(q))
     else map.mode(false)
    }
    function clear(){setVisible(false);line='';map.mode(true,false)}
    function rollover(){
     const d=now().day
     if(d===today)return
     today=d
     if(day<today||day>today+6)day=today
     if(line&&document.body.classList.contains('showMap'))render()
    }
    setInterval(rollover,30000)
    document.addEventListener('visibilitychange',rollover)
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&shown)setVisible(false)})
    return {overview,open,clear,choose,hide:()=>setVisible(false)}
   }
   