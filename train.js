;(()=>{
    'use strict'
    const $=id=>document.getElementById(id)
    const all=sel=>[...document.querySelectorAll(sel)]
    const p=pick,icon=id=>'<svg class="ic" aria-hidden="true"><use href="#ic-'+id+'"/></svg>'
    const msg={
     planner:p('Journey planner','যাত্রার পরিকল্পনা','यात्रा की योजना'),
     network:p('Metro map','মেট্রোর মানচিত্র','मेट्रो नक्शा'),
     times:p('Train times','ট্রেনের সময়','ट्रेन का समय'),
     green:p('Green Line','সবুজ লাইন','हरी लाइन'),
     concept:p('Interactive 3D','ইন্টারঅ্যাক্টিভ ৩ডি','इंटरैक्टिव 3D'),
     explore:p('Explore','দেখুন','देखें'),
     previousPoint:p('Previous detail','আগের বিবরণ','पिछली जानकारी'),
     nextPoint:p('Next detail','পরের বিবরণ','अगली जानकारी'),
     choose:p('Select a + to explore a detail','বিবরণ দেখতে + চাপুন','जानकारी के लिए + चुनें'),
     orbit:p('Orbit','ঘোরান','घुमाएँ'),
     roof:p('Roof','ছাদ','छत'),
     views:p('Camera views','ক্যামেরার দৃশ্য','कैमरा दृश्य'),
     rain:p('Rain','বৃষ্টি','बारिश'),night:p('Night lights','রাতের আলো','रात की रोशनी'),
     inspect:p('Explore coach details','কোচের বিবরণ দেখুন','कोच की जानकारी'),
     full:p('Full screen','পূর্ণ পর্দা','पूर्ण स्क्रीन'),exit:p('Exit full screen','পূর্ণ পর্দা বন্ধ করুন','पूर्ण स्क्रीन छोड़ें'),
     zoomIn:p('Zoom in','বড় করুন','ज़ूम इन'),zoomOut:p('Zoom out','ছোট করুন','ज़ूम आउट'),
     reset:tr('Reset'),dismiss:p('Close','বন্ধ করুন','बंद करें'),
     play:p('Start moving','চালান','चलाएँ'),pause:p('Pause','থামান','रोकें'),
     travel:p('Move the coach along the track','ট্রেনটি লাইনে এগিয়ে নিন','ट्रेन को पटरी पर आगे बढ़ाएँ'),
     speed:p('Playback speed','চালানোর গতি','प्लेबैक गति'),
     motion:p('Track position','লাইনে অবস্থান','ट्रैक पर स्थिति'),
     scene:p('Interactive 3D coach. Arrow keys rotate. Plus and minus zoom. Space plays.','৩ডি কোচ। তীরচিহ্ন দিয়ে ঘোরান, প্লাস ও মাইনাস দিয়ে জুম করুন। স্পেস দিয়ে চালান।','3D कोच। तीर से घुमाएँ, प्लस और माइनस से ज़ूम करें। स्पेस से चलाएँ।')
    }
    const points=[
     {at:[0,3.23,-.05],end:true,title:p('Destination display','গন্তব্যের বোর্ড','गंतव्य डिस्प्ले'),text:p('The illuminated sign identifies Howrah Maidan, the western end of the Green Line.','আলোকিত বোর্ডে সবুজ লাইনের পশ্চিম প্রান্ত হাওড়া ময়দানের নাম দেখা যাচ্ছে।','रोशनी वाला बोर्ड हावड़ा मैदान दिखाता है, जो हरी लाइन का पश्चिमी छोर है।')},
     {at:[1.53,2.1,6.71],side:true,title:p('Sliding doors','স্লাইডিং দরজা','स्लाइडिंग दरवाज़े'),text:p('Paired sliding doors leave a wide opening for passengers. The blue band continues across the door panels.','জোড়া দরজা সরে গিয়ে যাত্রীদের জন্য বড় পথ তৈরি করে। নীল ফিতেটি দরজার উপর দিয়েও গেছে।','दोनों तरफ खिसकते दरवाज़े यात्रियों के लिए चौड़ा रास्ता बनाते हैं। नीली पट्टी दरवाज़ों पर भी दिखती है।')},
     {at:[1.12,.44,3.04],side:true,title:p('Bogie and wheelsets','বগি ও চাকা','बोगी और पहिए'),text:p('Two wheelsets sit in each bogie. The suspension between the axles and the coach helps soften track vibrations.','প্রতি বগিতে দুই জোড়া চাকা রয়েছে। অ্যাক্সেল ও কোচের মাঝের সাসপেনশন কম্পন কমায়।','हर बोगी में पहियों की दो जोड़ियाँ हैं। सस्पेंशन पटरी से आने वाले झटके कम करता है।')},
     {at:[0,3.93,12.5],title:p('Roof ventilation','ছাদের বায়ু চলাচল','छत का वेंटिलेशन'),text:p('The housings on the roof represent the cooling and ventilation units that circulate air through the passenger cabin.','ছাদের ইউনিটগুলি কামরায় ঠান্ডা বাতাস সরবরাহ ও বায়ু চলাচলের জন্য।','छत पर लगे यूनिट यात्री डिब्बे की हवा को ठंडा रखते हैं और उसका संचार करते हैं।')},
     {at:[0,.53,-.26],end:true,title:p('Coupler','কাপলার','कपलर'),text:p('This central fitting connects adjoining vehicles and carries pulling and pushing forces between them.','এই যন্ত্র দুটি কোচকে জুড়ে রাখে এবং একটির টান বা ধাক্কা অন্যটিতে পৌঁছে দেয়।','यह हिस्सा डिब्बों को जोड़ता है और उनके बीच खींचने तथा धकेलने का बल पहुँचाता है।')}
    ]
    const label=(el,text)=>{el.title=text;el.setAttribute('aria-label',text)}
    const press=(el,v)=>el.setAttribute('aria-pressed',String(v))
    function control(id,kind,key=id){
     const el=$(id)
     el.innerHTML=icon(kind);label(el,msg[key])
    }
    all('[data-t]').forEach(el=>el.textContent=msg[el.dataset.t]||tr(el.dataset.t))
    all('[data-icon]').forEach(el=>control(el.id,el.dataset.icon))
    $('inspect').insertAdjacentHTML('beforeend','<span>'+msg.explore+'</span>')
    for(const id of ['travel','scene','views','speed'])label($(id),msg[id])
    if(uiLang!=='en')document.title=tr('3D train')+' · Kolmet'
    const language=$('language'),wrap=document.createElement('label')
    wrap.className='lang-control';wrap.innerHTML=icon('globe')+p('English','বাংলা','हिन्दी')+icon('down')
    language.before(wrap);wrap.append(language)
    $('install').innerHTML=icon('download')+'<span>'+p('Install app','ইনস্টল','इंस्टॉल')+'</span>'
    label($('install'),tr('Install'))
    const stage=$('experience'),fx=$('weather'),ctx=fx.getContext('2d'),travel=$('travel')
    const reduced=matchMedia('(prefers-reduced-motion:reduce)')
    const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v))
    const PI=Math.PI
    const mobile=()=>stage.clientWidth/stage.clientHeight<.92
    const home=()=>mobile()?.245:.54
    function instructions(){
     $('gesture').innerHTML=icon('hand')+(inspect?msg.choose:matchMedia('(pointer:coarse)').matches?
      p('Drag to orbit · Pinch to zoom','টেনে ঘোরান · দুই আঙুলে জুম করুন','खींचकर घुमाएँ · दो उँगलियों से ज़ूम करें'):
      p('Drag to orbit · Scroll to move','টেনে ঘোরান · স্ক্রল করে চালান','खींचकर घुमाएँ · स्क्रॉल करके चलाएँ'))
    }
    let renderer,scene,cam,frame=0,last=0,playing=false,rain=false,night=false,inspect=false,activePoint=-1
    instructions()
    let speed=1,view='orbit',lastWidth=0,lastHeight=0,dirty=true
    const pose={yaw:home(),pitch:.086,zoom:1,progress:0,night:0,rain:false,focus:0,px:0,py:0,pz:0}
    const target={...pose}
    const shortest=yaw=>pose.yaw+Math.atan2(Math.sin(yaw-pose.yaw),Math.cos(yaw-pose.yaw))
    let priorView
    const dots=points.map((info,i)=>{
     const el=document.createElement('button');el.className='marker';el.innerHTML=icon('plus')
     label(el,info.title);press(el,false);$('markers').append(el)
     el.onclick=()=>showPoint(activePoint===i?-1:i)
     return el
    })
    function showPoint(i){
     if(i<0&&activePoint<0)return
     if(activePoint<0){
      const {yaw,pitch,zoom}=target
      priorView={yaw,pitch,zoom}
     }
     activePoint=i;$('feature').hidden=i<0
     $('markers').hidden=!inspect||i>=0
     dots.forEach((el,k)=>press(el,k===i))
     if(i<0){
      Object.assign(target,priorView,{focus:0})
      target.yaw=shortest(priorView.yaw)
      zoom(1);return
     }
     const [x,y,z]=points[i].at
     const sign=Math.sin(priorView.yaw)<0?-1:1
     const rear=points[i].end&&Math.cos(priorView.yaw)<0
     const [yaw,pitch,scale]=[[.09,.127,1.45],[1.14,.105,2.65],[1.26,.036,3.95],[1.85,1.04,2.65],[.28,.043,2.1]][i]
     Object.assign(target,{px:sign*x,py:y,pz:rear?18-z:z,focus:1,
      yaw:shortest(sign*(rear?PI-yaw:yaw)),pitch,zoom:scale*(mobile()&&!points[i].end?1.5:1)})
     if(!pose.focus)Object.assign(pose,{px:target.px,py:target.py,pz:target.pz})
     $('pointNumber').textContent=(i+1)+' / '+points.length
     $('featureTitle').textContent=points[i].title
     $('featureCopy').textContent=points[i].text
     zoom(1)
    }
    function placeMarkers(){
     if(!inspect||!cam||activePoint>=0)return
     const [ex,ey,ez]=cam.eyePos,used=[]
     for(const [i,info] of points.entries()){
      const el=dots[i],point=info.at.slice()
      if(info.side&&ex<0)point[0]*=-1
      if(info.end&&ez>9)point[2]=18-point[2]
      const [x,y]=cam.project(point)
      const cramped=used.some(([a,b])=>Math.hypot(x-a,y-b)<42)
      el.hidden=cramped||x<15||x>cam.w-15||y<20||y>cam.h-18||
       (info.end&&ez>-.2&&ez<18.2)||(info.side&&(Math.abs(ex)<1.6||pose.pitch>1.15))||(!info.side&&!info.end&&ey<3.75)
      if(el.hidden)continue
      el.style.transform='translate('+(x-16)+'px,'+(y-16)+'px)'
      used.push([x,y])
     }
    }
    function toggleInspect(){
     inspect=!inspect
     instructions()
     press($('inspect'),inspect);$('markers').hidden=!inspect
     if(!inspect)showPoint(-1)
     else{play(false);placeMarkers()}
    }
    const drops=Array.from({length:280},()=>[Math.random(),Math.random(),Math.random()])
    function lighting(t){
     if(!cam)return
     const {project,w,h,eyePos}=cam
     if(fx.width!==w||fx.height!==h){fx.width=w;fx.height=h}
     ctx.clearRect(0,0,w,h)
     const side=eyePos[2]<0?0:eyePos[2]>18?18:-1
     if(side!==-1){
      ctx.globalCompositeOperation='lighter'
      for(const k of [-1,1]){
       const [x,y,d]=project([k*.97,1.52,side])
       const r=clamp(cam.f*.58/d,12,160)
       const grad=ctx.createRadialGradient(x,y,0,x,y,r)
       grad.addColorStop(0,side?'rgba(255,46,17,.88)':'rgba(255,226,176,.45)')
       grad.addColorStop(.22,side?'rgba(255,43,16,.48)':'rgba(255,175,78,.19)')
       grad.addColorStop(.52,side?'rgba(255,25,6,.14)':'rgba(255,157,72,.063)')
       grad.addColorStop(1,'rgba(253,144,74,0)')
       ctx.globalAlpha=clamp(Math.abs(eyePos[2]-side)/4,0,1)*(.74+.26*pose.night)
       ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,r*2,r*2)
      }
      ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
     }
     if(rain){
      const t0=reduced.matches?0:t/1000
      for(const [a,b,c] of drops){
       const speed=.56+c*.82,len=5+19*c
       const x=((a-t0*.089*speed)%1+1)%1*w,y=(b+t0*speed)%1*(h+50)-25
       ctx.lineWidth=.45+.67*c;ctx.strokeStyle='rgba(204,230,255,'+(.06+.2*c)+')'
       ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-len*.24,y+len);ctx.stroke()
      }
     }
    }
    function motionUI(){
     const v=Math.round(target.progress*1000)
     travel.value=v;travel.style.setProperty('--value',(v/10)+'%')
     const suffix=p('m','মি','मी')
     $('position').value=(target.progress*72).toFixed(1)+' / 72 '+suffix
     travel.setAttribute('aria-valuetext',$('position').value)
    }
    function request(change=true){
     if(change)dirty=true
     if(!frame&&renderer&&!document.hidden)frame=requestAnimationFrame(animate)
    }
    function play(value){
     playing=value
     if(playing&&target.progress>=.999)setProgress(0,true)
     if(playing&&inspect)toggleInspect()
     press($('play'),playing);control('play',playing?'pause':'play',playing?'pause':'play')
     last=0;request()
    }
    function setProgress(v,snap=false){
     target.progress=clamp(v,0,1)
     if(snap||reduced.matches)pose.progress=target.progress
     motionUI();request()
    }
    function animate(t){
     frame=0
     const dt=last?clamp((t-last)*.001,0,.1):.016
     last=t
     if(playing){
      target.progress=clamp(target.progress+dt*speed/16,0,1)
      pose.progress=target.progress;motionUI();dirty=true
      if(target.progress>=1)play(false)
     }
     let moving=false
     for(const key of ['yaw','pitch','zoom','night','progress','focus','px','py','pz']){
      const diff=target[key]-pose[key]
      if(diff===0)continue
      if(reduced.matches||Math.abs(diff)<.00035)pose[key]=target[key]
      else{pose[key]+=diff*(1-Math.exp(-dt*11));moving=true}
      dirty=true
     }
     if(dirty){
      cam=renderer.render(pose);placeMarkers()
      $('sky').style.transform='translate3d('+(-Math.sin(pose.yaw)*3+1-pose.progress*2)+'%,'+(-12*Math.sin(pose.pitch))+'%,0) scale(1.24)'
      if(document.body.dataset.renderer==='canvas')scene.style.filter=night?'brightness(.74) saturate(1.18)':'none'
      dirty=false
     }
     lighting(t)
     if(moving||playing||rain&&!reduced.matches)request(false)
    }
    function setView(name){
     showPoint(-1)
     view=name
     const preset={orbit:[home(),.086],front:[0,.037],side:[PI/2,.041],rear:[PI,.032],roof:[PI/2,1.45]}[name]
     if(preset){
      target.yaw=shortest(preset[0])
      target.pitch=preset[1];target.zoom=1
     }
     all('[data-angle]').forEach(el=>press(el,el.dataset.angle===name))
     request()
    }
    function zoom(factor){
     const maxZoom=activePoint>=0?6:2.15
     target.zoom=clamp(target.zoom*factor,.62,maxZoom)
     $('zoomIn').disabled=target.zoom>=maxZoom
     $('zoomOut').disabled=target.zoom<=.62
     request()
    }
    function reset(){
     play(false);setView('orbit');zoom(1);setProgress(0,true)
     if(inspect)toggleInspect()
    }
    all('[data-angle]').forEach(btn=>btn.onclick=()=>{setView(btn.dataset.angle);zoom(1)})
    $('play').onclick=()=>play(!playing)
    $('speed').onclick=()=>{
     speed=speed===1?2:speed===2?.5:1;$('speed').textContent=speed+'×'
    }
    $('rain').onclick=()=>{rain=!rain;pose.rain=rain;press($('rain'),rain);request()}
    $('night').onclick=()=>{night=!night;target.night=+night;stage.classList.toggle('night',night);press($('night'),night);request()}
    $('inspect').onclick=toggleInspect
    $('dismiss').onclick=()=>showPoint(-1)
    $('previousPoint').onclick=()=>showPoint((activePoint+points.length-1)%points.length)
    $('nextPoint').onclick=()=>showPoint((activePoint+1)%points.length)
    $('zoomIn').onclick=()=>zoom(1.2)
    $('zoomOut').onclick=()=>zoom(1/1.2)
    $('reset').onclick=reset
    travel.oninput=()=>{play(false);setProgress(+travel.value/1000,true)}
    function immersive(on){
     document.body.classList.toggle('immersive',on)
     press($('full'),on);control('full',on?'close':'expand',on?'exit':'full');request()
    }
    $('full').onclick=async()=>{
     if(document.fullscreenElement){await document.exitFullscreen();return}
     if(document.body.classList.contains('immersive')){immersive(false);return}
     try{await stage.requestFullscreen()}catch{immersive(true)}
    }
    document.addEventListener('fullscreenchange',()=>immersive(!!document.fullscreenElement))
    function pointerControls(){
     const fingers=new Map()
     const center=()=>{
      const [a,b=a]=fingers.values()
      return [(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(b[0]-a[0],b[1]-a[1])]
     }
     scene.onpointerdown=e=>{
      if(e.button!==0)return
      fingers.set(e.pointerId,[e.clientX,e.clientY]);scene.setPointerCapture(e.pointerId)
     }
     scene.onpointermove=e=>{
      if(!fingers.has(e.pointerId))return
      const [x,y,d]=center();fingers.set(e.pointerId,[e.clientX,e.clientY])
      const [u,v,length]=center()
      if(d>5&&length>5){zoom(length/d);return}
      if(u===x&&v===y)return
      if(view!=='free'||activePoint>=0)setView('free')
      target.yaw+=(u-x)*5.2/stage.clientWidth
      target.pitch=clamp(target.pitch+(v-y)*2.8/stage.clientHeight,.005,1.5)
      request()
     }
     scene.onpointerup=scene.onlostpointercapture=scene.onpointercancel=e=>fingers.delete(e.pointerId)
     scene.addEventListener('wheel',e=>{
      e.preventDefault()
      if(e.ctrlKey||e.metaKey){zoom(Math.exp(-e.deltaY*.006));return}
      play(false)
      const amount=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?stage.clientHeight:1)
      setProgress(target.progress+amount/(stage.clientHeight*2.7))
     },{passive:false})
     scene.onkeydown=e=>{
      const actions={
       ArrowLeft:()=>{setView('free');target.yaw-=.18},ArrowRight:()=>{setView('free');target.yaw+=.18},
       ArrowDown:()=>{setView('free');target.pitch=Math.max(.005,target.pitch-.13)},
       ArrowUp:()=>{setView('free');target.pitch=Math.min(1.5,target.pitch+.13)},
       ' ':()=>play(!playing),'+':()=>zoom(1.2),'=':()=>zoom(1.2),'-':()=>zoom(1/1.2),Home:reset,
       PageDown:()=>{play(false);setProgress(target.progress+.1)},PageUp:()=>{play(false);setProgress(target.progress-.1)}
      }
      if(Object.hasOwn(actions,e.key)){e.preventDefault();actions[e.key]();request()}
     }
     scene.addEventListener('webglcontextlost',e=>{e.preventDefault();play(false)})
     scene.addEventListener('webglcontextrestored',()=>location.reload())
    }
    document.addEventListener('keydown',e=>{
     if(e.key==='Escape'){
      if(activePoint>=0)showPoint(-1)
      else if(inspect)toggleInspect()
      else if(!document.fullscreenElement)immersive(false)
     }
    })
    document.addEventListener('visibilitychange',()=>{
     if(document.hidden){cancelAnimationFrame(frame);frame=0;play(false)}
     else request()
    })
    new ResizeObserver(()=>{
     const w=stage.clientWidth,h=stage.clientHeight
     if(w!==lastWidth||h!==lastHeight){
      lastWidth=w;lastHeight=h;instructions()
      if(view==='orbit'&&activePoint<0)target.yaw=shortest(home())
      request()
     }
    }).observe(stage)
    motionUI()
    const image=new Image()
    image.onload=()=>{
     renderer=window.makeKolmetRenderer($('scene'),image)
     scene=renderer.canvas;pointerControls()
     cam=renderer.render(pose)
     $('loading').hidden=true
     request()
    }
    image.onerror=()=>{$('loading').textContent=p('Train image unavailable','ছবি পাওয়া যায়নি','चित्र उपलब्ध नहीं है')}
    image.src='monsoon.png'
    })()