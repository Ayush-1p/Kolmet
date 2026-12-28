'use strict'
// Model coordinates are metres above the rail. The leading cab is at z = 0.
window.buildCoachParts=function({box,quad,cylinder}){
 const steel='#71808b',edge='#98a7ae',alloy='#515f6b',graphite='#293541',
  casting='#384552',rubber='#141d27',recess='#0a121c',amber='#cf852c'
 const sides=[-1,1]
 // Inset plates on a vertical face and on the roof, respectively.
 function plate(x,y,z,h,d,c){
  quad([[x,y,z],[x,y+h,z],[x,y+h,z+d],[x,y,z+d]],c)
 }
 function top(x,y,z,w,d,c){
  quad([[x,y,z],[x+w,y,z],[x+w,y,z+d],[x,y,z+d]],c)
 }
 function mirrored(s,x,y,z,w,h,d,c){
  box(s>0?x:-x-w,y,z,w,h,d,c)
 }
 // The ends of each strut terminate inside its mounting blocks.
 function strut(x,y0,z0,y1,z1,width,height,c){
  const a=x-width/2,b=x+width/2,h=height/2
  const ring=(y,z)=>[[a,y-h,z],[a,y+h,z],[b,y+h,z],[b,y-h,z]]
  const u=ring(y0,z0),v=ring(y1,z1)
  for(let i=0;i<4;i++){
   const j=(i+1)%4
   quad([u[i],u[j],v[j],v[i]],c)
  }
 }

 // The box sections carry the equipment cabinets and bogie centre pivots.
 for(const side of sides){
  mirrored(side,1.322,.673,.39,.14,.127,17.22,graphite)
  plate(side*1.465,.753,.42,.018,17.16,alloy)
  for(const z of [.21,16.93]){
   mirrored(side,.75,.365,z,.48,.397,.86,casting)
   plate(side*1.234,.425,z+.095,.273,.66,graphite)
   for(let i=0;i<4;i++)plate(side*1.237,.469+i*.054,z+.16,.019,.54,alloy)
  }
 }

 for(const center of [3,15]){
  box(-1.035,.432,center-.225,2.07,.19,.45,graphite)
  box(-.615,.228,center-.36,1.23,.27,.72,casting)
  for(const half of sides){
   const axle=center+half*1.05
   box(-1.065,.343,axle-.062,2.13,.124,.124,alloy)
   cylinder(0,.425,center+half*.635,'x',.212,1.13,graphite,10)
   for(const side of sides){
    cylinder(side*.74,.405,axle,'x',.405,.145,steel,21,true)
    // Bearing housing, inspection cap and the primary spring above each axle.
    mirrored(side,.911,.29,axle-.136,.196,.23,.272,casting)
    cylinder(side*1.131,.405,axle,'x',.092,.058,alloy,8)
    for(const e of sides){
     plate(side*1.163,.395,axle+e*.055-.01,.022,.02,edge)
     plate(side*1.163,.394+e*.054,axle-.01,.02,.02,edge)
    }
    mirrored(side,.922,.512,axle-.092,.179,.167,.184,rubber)
    for(let i=0;i<4;i++)plate(side*1.105,.528+i*.038,axle-.088,.013,.176,alloy)
    mirrored(side,.893,.678,axle-.155,.222,.039,.31,casting)
    mirrored(side,.894,.292,axle+half*.309-.07,.128,.232,.14,graphite)
    // Folded side frames carry the traction links and dampers.
    strut(side*1.005,.491,center+half*.25,.415,axle,.148,.12,casting)
    strut(side*1.016,.603,center+half*.31,.686,axle,.13,.076,alloy)
    strut(side*1.109,.368,center+half*.88,.592,center+half*.475,.064,.058,steel)
    strut(side*1.109,.368,center+half*.88,.493,center+half*.655,.083,.079,graphite)
    plate(side*1.155,.408,center+half*.775-.018,.057,.036,amber)
   }
  }
  for(const side of sides){
   // Secondary suspension. The wider top and bottom flanges seat the air bag.
   mirrored(side,.87,.438,center-.287,.26,.083,.574,casting)
   mirrored(side,.872,.522,center-.196,.239,.214,.392,rubber)
   mirrored(side,.86,.717,center-.242,.294,.073,.484,alloy)
   for(let j=0;j<3;j++)plate(side*1.114,.554+j*.056,center-.197,.017,.394,casting)
   mirrored(side,1.122,.243,center-.237,.082,.193,.474,graphite)
   plate(side*1.208,.292,center-.162,.058,.324,alloy)
   plate(side*1.21,.292,center-.155,.058,.086,amber)
  }
 }

 // Battery, converter and compressor cases. Leave a clear bay for the air tanks.
 const cabinets=[
  [4.71,1.43,.286,1.19,true],[6.235,1.94,.219,1.268,false],
  [9.819,1.64,.277,1.216,true],[11.557,1.72,.243,1.247,false]
 ]
 for(const [start,depth,y,w,louvres] of cabinets){
  box(-w,y,start,2*w,.733-y,depth,graphite)
  for(const side of sides){
   const x=side*(w+.003)
   for(let j=0;j<2;j++){
    const z=start+depth*j/2+.034,span=depth/2-.068
    plate(x,y+.035,z,.638-y,span,casting)
    plate(x+side*.002,y+.04,z,.012,span,alloy)
    plate(x+side*.002,.564,z+.048,.064,.135,recess)
    plate(x+side*.004,.604,z+.059,.016,.113,steel)
    plate(x+side*.002,.57,z+span-.124,.052,.068,j?steel:amber)
    for(const offset of [.108,.272])plate(x+side*.004,y+offset,z+span-.023,.049,.04,alloy)
    if(louvres){
     plate(x+side*.003,y+.084,z+.064,.163,span-.138,rubber)
     for(let k=0;k<5;k++)plate(x+side*.005,y+.096+k*.031,z+.064,.011,span-.138,alloy)
    }
   }
  }
 }
 for(const side of sides){
  cylinder(side*.926,.474,9,'z',.18,1.398,alloy,12)
  for(const z of [8.53,9.47])cylinder(side*.926,.474,z,'z',.192,.063,graphite,10)
  mirrored(side,1.116,.619,8.153,.079,.059,1.69,steel)
 }

 // Roof refrigeration packs. Axial fans, grille slots and louvers sit on the
 // surfaces of chamfered housings, so the roof remains legible at steep angles.
 function fan(cx,z){
  function ring(r,i){
   const a=i*Math.PI/8
   return [cx+r*Math.cos(a),3.954,z+r*Math.sin(a)]
  }
  top(cx-.405,3.951,z-.405,.81,.81,graphite)
  for(let i=0;i<16;i++){
   quad([ring(.09,i),ring(.387,i),ring(.387,i+1),ring(.09,i+1)],recess)
   quad([ring(.387,i),ring(.402,i),ring(.402,i+1),ring(.387,i+1)],edge)
  }
  for(let i=0;i<16;i+=2){
   const blade=[ring(.084,i),ring(.342,i+.4),ring(.357,i+1.15),ring(.102,i+1.31)]
   for(const point of blade)point[1]+= .004
   quad(blade,alloy)
  }
  top(cx-.081,3.961,z-.081,.162,.162,steel)
  for(let i=-3;i<=3;i++){
   const d=Math.sqrt(.382**2-(i*.1)**2)
   top(cx-d,3.964,z+i*.1-.009,2*d,.018,casting)
  }
 }
 for(const z of [2.1,11.6]){
  box(-.91,3.705,z,1.82,.095,4.3,graphite)
  box(-1.035,3.781,z+.035,2.07,.117,4.23,alloy)
  const corners=(x,y,d)=>[[-x,y,z+d],[x,y,z+d],[x,y,z+4.3-d],[-x,y,z+4.3-d]]
  const lower=corners(1.035,3.898,.035),upper=corners(.965,3.946,.13)
  for(let i=0;i<4;i++)quad([lower[i],lower[(i+1)%4],upper[(i+1)%4],upper[i]],steel)
  quad(upper,'#82919b')
  for(const side of sides){
   fan(side*.476,z+1.09)
   for(const d of [.26,2.13]){
    plate(side*1.038,3.797,z+d,.081,1.746,graphite)
    for(let i=0;i<15;i++)plate(side*1.041,3.798,z+d+.031+i*.115,.079,.021,steel)
   }
   const x=side*.454-.393
   top(x,3.948,z+1.723,.786,1.854,graphite)
   for(let j=0;j<17;j++)top(x,3.954,z+1.758+j*.108,.786,.046,steel)
   top(x,3.948,z+3.734,.786,.256,edge)
   top(x+.033,3.951,z+3.756,.72,.21,steel)
  }
 }
 box(-.302,3.74,6.26,.604,.074,5.48,alloy)
 for(const x of [-.226,0,.226])box(x-.023,3.814,6.438,.046,.024,5.12,steel)
 for(const z of [6.81,8.2,9.8,11.19])box(-.333,3.8,z,.666,.05,.051,edge)
}