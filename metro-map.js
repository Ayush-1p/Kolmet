// Kolkata Metro schematic. The network coordinates are diagram positions, not GPS data.
(() => {
    'use strict'
    window.createMetroMap=function(container,{lines,colors,onStation,onLine,onMode}){
     const svgNS='http://www.w3.org/2000/svg'
     const p=(...words)=>typeof pick==='function'?pick(...words):words[0]
     const t=s=>typeof tr==='function'?tr(s):s
     const names=Object.keys(lines)
     const coords={
      Blue:[[239,55],[298,55],[365,122],[365,159],[365,193],[365,224],[365,253],[365,282],[365,311],[365,340],[365,369],[365,400],[365,431],[365,461],[365,491],[365,521],[365,551],[365,581],[365,611],[365,641],[390,666],[420,696],[450,726],[500,726],[565,726]],
      Green:[[48,400],[128,400],[253,400],[365,400],[467,400],[556,400],[616,340],[676,280],[718,238],[778,238],[838,238],[898,238]],
      Yellow:[[365,122],[535,122],[602,55],[818,55]],
      Orange:[[677,726],[725,726],[774,677],[774,623],[774,569],[774,515],[774,461],[774,407],[774,353]],
      Purple:[[222,504],[165,504],[124,545],[83,586],[83,632],[83,678],[83,726]]
     }
     const stops=new Map()
     for(const l of names)lines[l].forEach((name,i)=>{
      if(stops.has(name)){stops.get(name).transfer=true;return}
      const [x,y]=coords[l][i]
      stops.set(name,{name,x,y,baseY:y,line:l,i,terminal:i===0||i===lines[l].length-1})
     })
     const modes=[p('Your route','আপনার পথ','आपका मार्ग'),p('Full network','সব লাইন','सभी लाइनें')]
     const zoomHints=[p('Zoom in','বড় করুন','बड़ा करें'),p('Zoom out','ছোট করুন','छोटा करें'),p('Recenter map','মানচিত্র কেন্দ্রে আনুন','नक्शा केंद्रित करें')]
     const icons=['M5 12h14M12 5v14','M5 12h14','M3 9V5a2 2 0 0 1 2-2h4m6 0h4a2 2 0 0 1 2 2v4m0 6v4a2 2 0 0 1-2 2h-4m-6 0H5a2 2 0 0 1-2-2v-4M9 12h6m-3-3v6']
     container.classList.add('km-map')
     container.innerHTML='<div class="km-scene" tabindex="0"><svg class="km-view" role="group"></svg><div class="km-desk">'+modes.map(s=>'<button type="button">'+s+'</button>').join('')+'</div><div class="km-zoom">'+icons.map((d,i)=>'<button type="button" title="'+zoomHints[i]+'" aria-label="'+zoomHints[i]+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg></button>').join('')+'</div></div><div class="km-legend">'+names.map(l=>'<button type="button" data-focus="'+l+'" aria-pressed="false" style="--color:'+colors[l]+'">'+t(l)+'</button>').join('')+'</div>'
     const desk=container.querySelector('.km-desk'),scene=container.querySelector('.km-scene'),svg=container.querySelector('svg'),[route,network]=desk.children,[plus,minus,reset]=container.querySelector('.km-zoom').children
     svg.setAttribute('aria-label',p('Interactive metro map','মেট্রোর মানচিত্র','मेट्रो नक्शा'))
     scene.setAttribute('aria-label',p('Use arrows to pan and plus or minus to zoom','সরাতে তীরচিহ্ন ও জুম করতে প্লাস বা মাইনাস ব্যবহার করুন','खिसकाने के लिए तीर और ज़ूम के लिए प्लस या माइनस दबाएँ'))
     function add(parent,tag,attrs={}){
      const el=document.createElementNS(svgNS,tag)
      Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));parent.append(el);return el
     }
     let direction=[],focusLine='',serviceDate='',run=null,times=new Map(),stretch=1,slope=0,spotlight='',W=0,H=0,scale=1,fitScale=1,tx=0,ty=0,useRoute=true,from,to,path,selected=new Set(),drawId
     const water=add(svg,'g'),tracks=add(svg,'g'),arrows=add(svg,'g'),nodes=add(svg,'g')
     const legend=container.querySelector('.km-legend')
     legend.onclick=e=>{const l=e.target.closest('button')?.dataset.focus;if(l)onLine?.(l===focusLine?'':l)}
     const aid=document.createElement('div');aid.className='km-aid';scene.append(aid)
     for(const [width,stroke] of [[36,'#244359'],[31,'#163449']]){
      add(water,'path',{d:'M140 -900V5C108 90 267 197 193 349S28 466 26 649S33 1000 -160 1800',stroke,'stroke-width':width,fill:'none'})
     }
     const river=add(water,'text',{x:212,y:268,transform:'rotate(-82 212 268)',class:'km-water','text-anchor':'middle'})
     river.textContent=p('Hooghly','হুগলি','हुगली')
     for(const s of stops.values()){
      const g=add(nodes,'g',{class:'km-stop',tabindex:'0',role:'button','aria-label':t(s.name)})
      add(g,'title').textContent=t(s.name)
      add(g,'circle',{r:13,fill:'transparent'})
      const glow=add(g,'circle'),node=add(g,'circle',{class:'km-node'}),inner=add(g,'circle',{class:'km-core'}),pin=add(g,'text',{class:'km-pin','text-anchor':'middle',y:4}),label=add(g,'text')
      const dot=add(label,'tspan'),stamp=add(label,'tspan',{class:'km-stamp'}),lead=add(g,'path',{stroke:'#97b5cc','stroke-width':1,'pointer-events':'none',opacity:.72})
      dot.textContent=t(s.name)
      Object.assign(s,{g,glow,node,inner,pin,label,stamp,lead})
      g.addEventListener('click',e=>{if(!dragged||!e.detail)onStation(s.name)})
      g.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();onStation(s.name)}}
      g.addEventListener('focus',()=>{if(g.matches(':focus-visible')){let x=s.x*scale+tx,y=s.y*scale+ty;if(x<30||x>W-60||y<60||y>H-30){tx+=W*.5-x;ty+=H*.5-y;draw()}}})
     }
     function rounded(pts){
      const v=i=>stops.get(pts[i]),at=(s,b)=>{const k=Math.min(.43,18/Math.hypot(b.x-s.x,b.y-s.y));return [s.x+(b.x-s.x)*k,s.y+(b.y-s.y)*k]}
      let str='M'+v(0).x+' '+v(0).y
      for(let i=1;i<pts.length-1;i++){
       const s=v(i)
       str+='L'+at(s,v(i-1))+'Q'+s.x+' '+s.y+' '+at(s,v(i+1))
      }
      return str+'L'+v(pts.length-1).x+' '+v(pts.length-1).y
     }
     function track(stations,l,active){
      const d=rounded(stations)
      const stroke=(color,w,alpha)=>add(tracks,'path',{d,stroke:color,'stroke-width':w,opacity:alpha,'stroke-linecap':'round',fill:'none','vector-effect':'non-scaling-stroke'})
      if(active){stroke(colors[l],14,.12);stroke(colors[l],8,.18)}
      stroke('#031020',active?9:8,active?1:.48)
      stroke(colors[l],active?6:4.8,active?1:focusLine?.18:useRoute?.34:.97)
     }
     function redrawTracks(){
      tracks.replaceChildren()
      water.style.display=slope?'none':''
      if(!slope)for(const l of names)track(lines[l],l,false)
      if(focusLine)track(direction,focusLine,true)
      if(useRoute){
       const legs=[]
       for(const [s,t,l] of path||[]){
        if(legs.at(-1)?.l!==l)legs.push({l,pts:[s]})
        legs.at(-1).pts.push(t)
       }
       legs.forEach(({pts,l})=>track(pts,l,true))
      }
     }
     const metrics=document.createElement('canvas').getContext('2d'),widths=new Map()
     // Direction chevrons follow the ordered stations, including reversed journeys.
     function drawArrows(){
      arrows.replaceChildren()
      const links=useRoute?path:focusLine?direction.slice(1).map((v,i)=>[direction[i],v,focusLine]):[]
      links.forEach(([a,b,l],i)=>{
       const u=stops.get(a),v=stops.get(b)
       const dx=v.x-u.x,dy=v.y-u.y
       if(Math.hypot(dx,dy)*scale<33||i%2&&Math.hypot(dx,dy)*scale<60)return
       const x=(v.x+u.x)*scale/2+tx,y=(v.y+u.y)*scale/2+ty
       add(arrows,'path',{d:'M-3 -3.6L1.6 0L-3 3.6',transform:'translate('+x+' '+y+') rotate('+Math.atan2(dy,dx)*180/Math.PI+')',stroke:'#091b2a','stroke-width':2.1,'stroke-linecap':'round','stroke-linejoin':'round'})
      })
     }
     function draw(){
      if(!W||!H)return
      const transform='translate('+tx+' '+ty+') scale('+scale+')'
      tracks.setAttribute('transform',transform);water.setAttribute('transform',transform+' matrix(1 '+(-slope)+' 0 '+stretch+' 0 '+(465*slope)+')');drawArrows()
      const compact=W<460,blocked=[[1,0,desk.offsetWidth+23,desk.offsetHeight+20],[W-54,H-130,W,H],[6,H-34,aid.offsetWidth+30,H]]
      for(const s of stops.values()){
       const x=s.x*scale+tx,y=s.y*scale+ty
       const focus=!!(useRoute&&(s.name===from||s.name===to))
       const active=focusLine?direction.includes(s.name):useRoute&&selected.has(s.name)
       const faint=!!focusLine&&!active
       const roomy=scale*Math.min(1,stretch)>.57
       const r=focus?10:s.transfer?7:s.terminal?5.4:Math.min(5,roomy?4:Math.max(2.6,scale*5))+(active?.55:0)
       const color=colors[active&&focusLine?focusLine:s.line],key=focus?'#ffb05a':s.transfer?'#fff':color
       s.g.setAttribute('transform','translate('+x+' '+y+')')
       s.g.style.display=faint&&slope?'none':''
       s.g.style.opacity=faint?'.19':active||s.transfer||!useRoute?'1':'.55'
       s.node.setAttribute('r',r)
       s.node.setAttribute('stroke',key)
       s.node.setAttribute('stroke-width',s.transfer?2.8:2.3)
       s.node.setAttribute('fill',focus?'#ffb252':s.terminal&&!s.transfer?color:active&&!s.transfer?'#fff':'#091c2c')
       s.inner.setAttribute('r',s.transfer&&!focus?3:0)
       s.inner.setAttribute('fill',s.name==='Esplanade'?colors.Green:colors.Yellow)
       s.pin.textContent=focus?(s.name===from?'A':'B'):''
       const spotlighted=spotlight===s.name
       s.glow.setAttribute('r',spotlighted?19:focus?16:s.transfer?10:s.terminal?8:0)
       s.glow.setAttribute('fill',spotlighted?'#ffad5266':focus?'#ffad523d':'#071b2e')
       s.label.style.display='none';s.label.setAttribute('x',x>W*.5?-88:10);s.label.setAttribute('y',-6)
       const timed=times.get(s.name)
       s.stamp.textContent=timed?'  '+(timed.estimated?'≈ ':'')+window.KolmetSchedule.time(timed.at):''
       s.stamp.style.fill=color
       s.rank=spotlighted?6:focus?5:faint?0:active&&(s.terminal||s.name===direction[0])?4.8:s.transfer?4:active?3.3:s.terminal?3:1
       Object.assign(s,{sx:x,sy:y,r})
       if(x>-6&&x<W+6&&y>-6&&y<H+6&&!faint)blocked.push([x-r-1,y-r-1,x+r+1,y+r+1])
      }
      // Reserve the actual track, so text never has to sit on an adjacent line.
      const avoid=[]
      for(const l of names){
       if(focusLine&&focusLine!==l)continue
       const list=focusLine?direction:lines[l]
       for(let i=1;i<list.length;i++){
        const a=stops.get(list[i-1]),b=stops.get(list[i])
        const dx=b.sx-a.sx,dy=b.sy-a.sy,n=Math.ceil(Math.hypot(dx,dy)/9)
        for(let j=0;j<n;j++){
         const x=a.sx+dx*j/n,y=a.sy+dy*j/n
         if(x>0&&x<W&&y>0&&y<H)avoid.push([x,y])
        }
       }
      }
      for(const s of [...stops.values()].sort((a,b)=>b.rank-a.rank)){
       const {label,sx:x,sy:y,r,rank}=s
       s.lead.setAttribute('d','')
       if(!rank||x<0||x>W||y<0||y>H)continue
       const size=(rank>=5?15:rank>=3?13:12)+(W>940?1:0)-(compact?1:0),h=size+3
       const font=(rank>=3?700:500)+' '+size+'px "Segoe UI","Nirmala UI",sans-serif',key=font+label.textContent
       if(!widths.has(key)){metrics.font=font;widths.set(key,Math.ceil(metrics.measureText(label.textContent).width)+3)}
       const w=widths.get(key),gap=r+6
       let pref=s.line==='Blue'?(s.i>5&&s.i<12?'LR':'RL'):s.line==='Green'?(s.i%2?'DURL':'UDLR'):s.line==='Purple'?'RLDU':s.line==='Orange'?'LRUD':'UDRL'
       if(s.transfer)pref='BACERLUD'
       if(s.line==='Orange'&&s.i>=2)pref='RLEBUD'
       if(s.name==='Dum Dum Cantonment')pref='DULR'
       if(s.name==='Sealdah')pref='DUEB'
       if(s.name==='Howrah'&&compact)pref='UDud'
       if(s.name==='Howrah Maidan'&&compact)pref='DULR'
       if(s.name==='Shahid Khudiram')pref='UDLRAE'
       if(s.name==='Kavi Subhash')pref='DULR'
       if(s.name==='Salt Lake Stadium'||s.name==='Bengal Chemical')pref='LRAE'
       if(s.name==='City Centre')pref='UALB'
       if(s.name==='Karunamoyee')pref='UBDA'
       if(s.name==='Central Park')pref='DEUB'
       if(s.name==='Phoolbagan')pref='REUD'
       if(s.name==='Mahakaran')pref='DULR'
       if(slope)pref=x>W*.5?'LRAEBC':'RLEABC'
       pref+='ABCE'
       label.style.setProperty('--font',size+'px')
       label.setAttribute('class',rank>=5?'endpoint':rank>=3?'primary':'')
       for(const pos of pref+'udtf'){
        const far='udtf'.includes(pos)
        const level='tf'.includes(pos)?2:1
        const left='LAC'.includes(pos)?x-w-gap:'RBE'.includes(pos)?x+gap:Math.min(W-w-4,Math.max(4,x-w/2))
        const top=far?('ut'.includes(pos)?y-h-gap-(h+4)*level:y+gap+(h+4)*level):pos==='U'?y-h-gap:pos==='D'?y+gap:pos==='A'||pos==='B'?y-h-7:pos==='C'||pos==='E'?y+7:y-h/2
        if(left<2||top<1||left+w>W-2||top+h>H-2)continue
        if(blocked.some(([a,b,c,d])=>a<left+w&&c>left&&b<top+h&&d>top))continue
        if(avoid.some(([px,py])=>px>left-2&&px<left+w+2&&py>top-2&&py<top+h+2))continue
        if(!far&&(left>x||left+w<x)&&Math.abs(top-y)>h/2+1){
         const ex=left>x?left-x:left+w-x,ey=top+h/2-y
         const factor=(r+1)/Math.hypot(ex,ey)
         s.lead.setAttribute('d','M'+ex*factor+' '+ey*factor+' L'+ex+' '+ey)
        }
        if(far){
         const sign=top<y?-1:1,extent=(top+(sign<0?h:0)-y)
         if(blocked.some(([a,b,c,d])=>a<x&&c>x&&(sign>0?b<top&&d>y+r+2:d>top+h&&b<y-r-2)))continue
         if(avoid.some(([px,py])=>Math.abs(px-x)<3&&Math.abs(py-y)>r+3&&Math.abs(py-y)<Math.abs(extent)&&Math.sign(py-y)===sign))continue
         s.lead.setAttribute('d','M0 '+sign*(r+2)+' V'+extent)
         blocked.push([x-1,Math.min(y,y+extent),x+1,Math.max(y,y+extent)])
        }
        blocked.push([left-3,top-1,left+w+3,top+h+1])
        label.setAttribute('x',left-x+1);label.setAttribute('y',top-y+size)
        label.style.display='';break
       }
      }
      minus.disabled=scale<=fitScale+.001;plus.disabled=scale>=4
     }
     function fit(){
      W=scene.clientWidth;H=scene.clientHeight;if(!W||!H)return
      useRoute=useRoute&&!!path?.length
      route.disabled=!path?.length
      route.setAttribute('aria-pressed',useRoute);network.setAttribute('aria-pressed',!useRoute&&!focusLine)
      const points=[...stops.values()].filter(s=>focusLine?direction.includes(s.name):!useRoute||selected.has(s.name))
      const tall=H/Math.max(W,1)
      stretch=focusLine&&focusLine==='Green'?Math.min(4.5,1.16+tall*1.55):Math.min(2.05,Math.max(.78,tall*1.2))
      // Spread the east-west line down the long axis of a portrait screen.
      slope=focusLine==='Green'&&tall>1.06?Math.min(2.3,tall*.94):0
      if(slope)stretch=.68
      for(const s of stops.values())s.y=s.baseY*stretch+(465-s.x)*slope
      for(const b of legend.children)b.setAttribute('aria-pressed',b.dataset.focus===focusLine)
      aid.textContent=run?(run.id||t(focusLine))+' · '+serviceDate+' · '+(run.provisional?p('Provisional','অস্থায়ী','अस्थायी'):p('Timetable','সময়সূচি','समय सारणी'))+' · IST':
       focusLine?t(focusLine)+' · '+direction.length+p(' stations',' স্টেশন',' स्टेशन'):
       useRoute?('A → B   ·   '+path.length+p(' stops',' স্টেশন',' स्टेशन')):p('Schematic · Tap a station','নকশা · স্টেশন বাছুন','नक्शा · स्टेशन चुनें')
      aid.style.setProperty('--accent',focusLine?colors[focusLine]:'#b3cadc')
      const xs=points.map(s=>s.x),ys=points.map(s=>s.y)
      const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y
      const marginX=Math.min(W*(W<460?.104:.092),108),top=Math.min(H*.24,82),bottom=Math.min(H*.19,62)
      fitScale=scale=Math.max(.1,Math.min(2.75,(W-marginX*2)/Math.max(1,w),(H-top-bottom)/Math.max(1,h)))
      tx=W*.5-(x+w/2)*scale;ty=(H+top-bottom)/2-(y+h/2)*scale
      redrawTracks();draw()
     }
     function update(data){
      from=data.from;to=data.to;path=data.path;useRoute=!!path?.length;focusLine='';times.clear();run=null;spotlight=''
      selected=new Set([from,to,...(path||[]).flatMap(([a,b])=>[a,b])]);fit()
     }
     function limit(){
      const bounds=focusLine?direction.map(s=>stops.get(s)):[...stops.values()]
      const xs=bounds.map(s=>s.x),ys=bounds.map(s=>s.y)
      tx=Math.min(W-40-Math.min(...xs)*scale,Math.max(40-Math.max(...xs)*scale,tx))
      ty=Math.min(H-38-Math.min(...ys)*scale,Math.max(60-Math.max(...ys)*scale,ty))
      if(!drawId)drawId=requestAnimationFrame(()=>{drawId=0;draw()})
     }
     function zoom(factor,x=W/2,y=H/2){
      const next=Math.min(4,Math.max(fitScale,scale*factor))
      tx=x-(x-tx)*next/scale;ty=y-(y-ty)*next/scale;scale=next;limit()
     }
     plus.onclick=()=>zoom(1.4);minus.onclick=()=>zoom(1/1.4);reset.onclick=()=>{spotlight='';fit()}
     function mode(showRoute,notify=true){
      useRoute=showRoute&&!!path?.length
      focusLine='';run=null;direction=[];times.clear();spotlight='';fit()
      if(notify)onMode?.(useRoute)
     }
     function showLine(line,order,train,serviceDay){
      serviceDate=serviceDay
      useRoute=false;focusLine=line;run=train;direction=order;spotlight=''
      times=new Map((run?.stops||[]).map(p=>[p.station,p]))
      fit()
     }
     function locate(name){
      const s=stops.get(name)
      if(!s)return
      if(focusLine&&!direction.includes(name))mode(false)
      spotlight=name
      scale=Math.max(scale,1.28);tx=W/2-s.x*scale;ty=H/2-s.y*scale;draw()
     }
     route.onclick=()=>mode(true);network.onclick=()=>mode(false)
     svg.ondblclick=e=>{
      if(e.target.closest('.km-stop'))return
      const r=svg.getBoundingClientRect()
      zoom(1.5,e.clientX-r.left,e.clientY-r.top)
     }
     scene.onkeydown=e=>{
      if(e.target.closest('button'))return
      switch(e.key){
       case '+':case '=':zoom(1.4);break
       case '-':zoom(1/1.4);break
       case 'Home':fit();break
       case 'ArrowLeft':tx+=48;break
       case 'ArrowRight':tx-=48;break
       case 'ArrowUp':ty+=48;break
       case 'ArrowDown':ty-=48;break
       default:return
      }
      e.preventDefault();limit()
     }
     svg.addEventListener('wheel',e=>{
      if(!e.ctrlKey&&!e.metaKey)return
      e.preventDefault()
      const rect=scene.getBoundingClientRect()
      zoom(Math.exp(-e.deltaY*.006),e.clientX-rect.left,e.clientY-rect.top)
     },{passive:false})
     const fingers=new Map()
     let dragged=false,start
     const center=()=>{const [a,b=a]=fingers.values();return [(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])]}
     svg.onpointerdown=e=>{
      if(e.button!==0)return
      if(!fingers.size){dragged=false;start=[e.clientX,e.clientY]}
      else dragged=true
      fingers.set(e.pointerId,[e.clientX,e.clientY]);e.target.setPointerCapture(e.pointerId)
     }
     svg.onpointermove=e=>{
      if(!fingers.has(e.pointerId))return
      if(!dragged&&Math.hypot(e.clientX-start[0],e.clientY-start[1])<4)return
      dragged=true;scene.classList.add('is-dragging')
      const [x,y,d]=center()
      fingers.set(e.pointerId,[e.clientX,e.clientY])
      const [nx,ny,nd]=center(),rect=scene.getBoundingClientRect()
      if(d>1&&nd>1)zoom(nd/d,x-rect.left,y-rect.top)
      tx+=nx-x;ty+=ny-y;limit()
     }
     svg.onpointerup=svg.onpointercancel=svg.onlostpointercapture=e=>{
      fingers.delete(e.pointerId);if(!fingers.size)scene.classList.remove('is-dragging')
     }
     const observer=new ResizeObserver(()=>{if(W!==scene.clientWidth||H!==scene.clientHeight)fit()})
     observer.observe(scene);fit()
     return {update,mode,showLine,locate,resize:fit,destroy(){observer.disconnect();cancelAnimationFrame(drawId);container.replaceChildren()}}
    }
    })()
    
    