// Timetables use local service days (Sunday = 0) and minutes after midnight IST.
window.KolmetSchedule=(()=>{
    'use strict'
    const dayMs=86400000
    const pad=v=>String(v).padStart(2,'0')
    const time=m=>pad(Math.floor(m/60))+':'+pad(Math.floor(m)%60)+(Number.isInteger(m)?'':':'+pad(Math.round((m%1)*60)))
    const minutes=s=>Number(s.slice(0,2))*60+Number(s.slice(3,5))+(s.length>5?Number(s.slice(6))/60:0)
    const weekday=day=>new Date(day*dayMs).getUTCDay()
    function now(ms=Date.now()){
     const ist=ms+330*60000
     return {day:Math.floor(ist/dayMs),minute:Math.floor((ist%dayMs)/60000),second:Math.floor(ist/1000)%60}
    }
    function windowFor(line,day){
     const data=window.KolmetTimes[line],dow=weekday(day)
     const services=data.services.filter(r=>r.days.includes(dow))
     if(!services.length)return {closed:data.closed?.includes(dow)||false}
     return {first:Math.min(...services.map(r=>minutes(r.first))),last:Math.max(...services.map(r=>minutes(r.last)))}
    }
    // Estimate only between known time points. Weight each interval by the same
    // distance and station allowance used by the journey planner.
    function trace(line,day,service,index){
     const start=service.times[index],list=lines[line].slice()
     if(list.at(-1)!==service.to)list.reverse()
     list.splice(0,list.indexOf(service.from))
     const anchors=window.KolmetWaypoints?.[line]?.[service.from]?.[weekday(day)]?.[start]||{}
     const stops=list.map(s=>({station:s,at:null,estimated:true}))
     const stamp=(i,at)=>Object.assign(stops[i],{at,estimated:false})
     stamp(0,minutes(start))
     const end=list.length-1
     if(service.arrivals?.[index])stamp(end,minutes(service.arrivals[index]))
     const weight=(a,b)=>distance(line,list[a],list[b])/650+(b-a)*0.5
     if(stops[end].at===null)stops[end].at=stops[0].at+Math.round(weight(0,end))
     let left=0
     for(let i=1;i<=end;i++){
      if(i!==end){
       const mark=anchors[list[i]]
       if(!mark)continue
       const at=minutes(mark)
       if(at<=stops[left].at||at>=stops[end].at)continue
       stamp(i,at)
      }
      const duration=stops[i].at-stops[left].at
      for(let j=left+1;j<i;j++)stops[j].at=Math.round(stops[left].at+duration*weight(left,j)/weight(left,i))
      left=i
     }
     return stops
    }
    // Include short workings only at stations they actually serve.
    const cache=new Map()
    function allRuns(line,toward,day){
     const dow=weekday(day),key=[line,toward,dow].join('/')
     if(cache.has(key))return cache.get(key)
     const result=[]
     for(const service of window.KolmetTimes[line].services){
      if(!service.days.includes(dow)||service.to!==toward)continue
      service.times.forEach((dep,i)=>{
       const stops=trace(line,day,service,i)
       const id=service.ids?.[i]??(line==='Purple'?(service.from==='Joka'?'JM-'+(2*i+1):'MJ-'+(2*i+2)):
        window.KolmetTrainIds?.[line]?.[service.from]?.[dow]?.[dep])
       result.push({stops,id,from:service.from,to:service.to,start:stops[0].at,end:stops.at(-1).at,provisional:!!service.trialWindow})
      })
     }
     result.sort((a,b)=>a.start-b.start)
     cache.set(key,result)
     return result
    }
    function board(line,station,toward,day){
     const data=window.KolmetTimes[line],dow=weekday(day)
     const service=data.services.find(s=>s.days.includes(dow)&&s.to===toward)
     if(!service)return {closed:data.closed?.includes(dow)||false,runs:[]}
     if(!service.times.length)return {service,runs:[],first:minutes(service.first),last:minutes(service.last),boundsOnly:true}
     const runs=[]
     for(const train of allRuns(line,toward,day)){
      const point=train.stops.find(s=>s.station===station)
      if(point&&point.station!==toward)runs.push({...train,at:point.at,estimated:point.estimated})
     }
     runs.sort((a,b)=>a.at-b.at)
     if(!runs.length)return {runs}
     return {service,runs,first:runs[0].at,last:runs.at(-1).at,estimated:runs.some(r=>r.estimated),provisional:!!service.trialWindow}
    }
    return {now,time,pad,minutes,weekday,windowFor,board,allRuns}
   })()