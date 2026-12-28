const lines={
    Blue:'Dakshineswar|Baranagar|Noapara|Dum Dum|Belgachia|Shyambazar|Shobhabazar Sutanuti|Girish Park|Mahatma Gandhi Road|Central|Chandni Chowk|Esplanade|Park Street|Maidan|Rabindra Sadan|Netaji Bhavan|Jatin Das Park|Kalighat|Rabindra Sarobar|Mahanayak Uttam Kumar|Netaji|Masterda Surya Sen|Gitanjali|Kavi Nazrul|Shahid Khudiram',
    Green:'Howrah Maidan|Howrah|Mahakaran|Esplanade|Sealdah|Phoolbagan|Salt Lake Stadium|Bengal Chemical|City Centre|Central Park|Karunamoyee|Salt Lake Sector V',
    Yellow:'Noapara|Dum Dum Cantonment|Jessore Road|Jai Hind Biman Bandar',
    Purple:'Majerhat|Taratala|Behala Bazar|Behala Chowrasta|Sakherbazar|Thakurpukur|Joka',
    Orange:'Kavi Subhash|Satyajit Ray|Jyotirindra Nandi|Kavi Sukanta|Hemanta Mukhopadhyay|VIP Bazar|Ritwik Ghatak|Barun Sengupta|Beleghata'}
    const colors={Blue:'#55aaff',Green:'#45dcaf',Yellow:'#ffda59',Purple:'#c294ff',Orange:'#ff9857'},graph=new Map()
    for(let l in lines){
     let stops=lines[l]=lines[l].split('|')
     stops.forEach((s,i)=>{
     if(!graph.has(s))graph.set(s,[])
     if(i){graph.get(s).push([stops[i-1],l]);graph.get(stops[i-1]).push([s,l])}
     })
    }
    function route(a,b){
     let q=[[a,[]]],seen=new Set([a])
     for(let [s,path] of q){
     if(s===b)return path
     for(let [t,l] of graph.get(s))if(!seen.has(t)){seen.add(t);q.push([t,path.concat([[s,t,l]])])}
     }
     return null
    }
    const meters={
     Blue:[0,1759,4139,6230,8381,10006,10934,11935,12701,13738,14335,15040,15848,16575,17591,18439,19472,20093,21336,22680,24494,26205,27269,28514,29789],
     Green:[15657,14600,12394,11516,8885,6578,4880,4090,2936,2031,1225,0],
     Yellow:[0,2835,5125,6770],
     Purple:[7751,6501,5466,4131,2678,1456,0],
     Orange:[0,1890,3283,4379,5399,6681,7605,8856,9791]
    }
    function distance(l,s,t){
     const list=lines[l],m=meters[l]
     return Math.abs(m[list.indexOf(s)]-m[list.indexOf(t)])
    }
    // Typical full runs. A selected trip can differ, notably the first Purple trains on Saturday.
    const typicalRun={Green:32,Purple:17,Orange:23}
    function estimatedRide(l,s,t){
     const list=lines[l],weight=(a,b)=>distance(l,a,b)/650+Math.abs(list.indexOf(b)-list.indexOf(a))*.5
     if(!typicalRun[l])return Math.round(weight(s,t))
     const offset=name=>Math.round(typicalRun[l]*weight(list[0],name)/weight(list[0],list.at(-1)))
     return Math.abs(offset(t)-offset(s))
    }
    function estimate(legs){
     let fare=0,minutes=0,total=0
     for(let leg of legs){
     const {s,t,l,n}=leg,d=distance(l,s,t)
     leg.time=Math.max(1,estimatedRide(l,s,t))
     minutes+=leg.time;total+=d
     fare+=d<=2000?5:d<=5000?10:l==='Blue'?(d<=10000?15:d<=20000?20:25):d<=10000?20:30
     }
     const transfer=Math.max(0,legs.length-1)*7
     return {fare,minutes,transfer,total,time:minutes+transfer}
    }
    const notes={
     'Noapara':'Change here for airport services on the Yellow Line.',
     'Esplanade':'Change between the north–south Blue Line and the east–west Green Line.',
     'Kavi Subhash':'Orange Line only in this planner. No Blue Line interchange is assumed.',
     'Shahid Khudiram':'Southern end of Blue Line service in this snapshot.',
     'Jai Hind Biman Bandar':'Airport station. Allow extra time to reach your terminal.',
     'Howrah':'For Howrah railway station. Howrah Maidan is a separate stop.',
     'Howrah Maidan':'Western terminus. For the railway station, use Howrah.',
     'Sealdah':'For Sealdah railway station.',
     'Dum Dum':'Suburban rail connection. For the airport, change at Noapara.',
     'Majerhat':'Suburban rail connection. The Purple Line is separate from the Blue Line.',
     'Salt Lake Sector V':'Eastern terminus. No Orange Line interchange is assumed.'
    }
    
    // A single set of legs drives the directions, map, copy summary and ride guide.
    function itinerary(a,b){
     if(!graph.has(a)||!graph.has(b))return null
     const path=route(a,b)
     if(!path)return null
     const legs=[]
     for(const [s,t,l] of path){
      const list=lines[l]
      if(legs.at(-1)?.l!==l)legs.push({s,l,n:0,stops:[s],dir:list.indexOf(s)<list.indexOf(t)?list.at(-1):list[0]})
      const leg=legs.at(-1)
      leg.t=t;leg.n++;leg.stops.push(t)
     }
     return {path,legs,...estimate(legs)}
    }