// Project the same coach in WebGL and the software renderer. Dimensions in metres.
// Local +z points from the driving cab to the opposite end, +y is up.
;(()=>{
    'use strict'
    const {sin,cos,PI,min,max,abs,sqrt}=Math
    const clamp=(v,lo,hi)=>min(hi,max(lo,v))
    const colors=new Map()
    function rgb(hex){
     if(!colors.has(hex))colors.set(hex,[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255))
     return colors.get(hex)
    }
    function makeMesh(){
     const coach=[],road=[]
     let target=coach,spin=0
     function quad(points,paint,uv=null){
      const [a,b,c]=points
      const u=b.map((v,i)=>v-a[i]),v=c.map((x,i)=>x-a[i])
      let x=u[1]*v[2]-u[2]*v[1],y=u[2]*v[0]-u[0]*v[2],z=u[0]*v[1]-u[1]*v[0]
      const size=Math.hypot(x,y,z)||1
      x/=size;y/=size;z/=size
      const base=rgb(paint)
      const light=uv?1:.75+.27*abs(y)+.09*abs(z)+.06*x*z
      const color=base.map(t=>min(1,t*light))
      target.push({points,uv,color,normal:[x,y,z],spin})
     }
     function box(x,y,z,w,h,d,color){
      const p=Array.from({length:8},(_,i)=>[x+(i&1?w:0),y+(i&2?h:0),z+(i&4?d:0)])
      for(const ids of [[0,2,3,1],[4,5,7,6],[0,4,6,2],[1,3,7,5],[2,6,7,3],[0,1,5,4]])quad(ids.map(i=>p[i]),color)
     }
     function cylinder(x,y,z,axis,r,len,hex,n=12,wheel=false){
      const point=(a,t,d=r)=>{
       const u=d*cos(a),v=d*sin(a)
       return axis==='x'?[x+t,y+u,z+v]:axis==='y'?[x+u,y+t,z+v]:[x+u,y+v,z+t]
      }
      if(wheel)spin=z
      for(let i=0;i<n;i++){
       const a=i*2*PI/n,b=(i+1)*2*PI/n,h=len/2
       quad([point(a,-h),point(a,h),point(b,h),point(b,-h)],hex)
       for(const s of [-1,1])quad([point(a,s*h),point(b,s*h),point(0,s*h,0)],wheel?'#2f3945':hex)
       if(wheel){
        const t=Math.sign(x)*(h+.002)
        quad([point(a,t),point(b,t),point(b,t,r*.87),point(a,t,r*.87)],'#97a7ae')
        if(i%3===0)quad([point(a,t,r*.78),point(a+.12,t,r*.78),point(a+.12,t,r*.4),point(a,t,r*.4)],'#121a25')
       }
      }
      spin=0
     }
     // Cab radii and perspective-corrected texture landmarks in the supplied hero image.
     // height, half width, setback, left texture coordinate, right texture coordinate.
     const rows=[
      [3.74,.65,.50,779,180,957,168],
      [3.68,.99,.38,702,203,1011,183],
      [3.61,1.17,.28,661,219,1042,190],
      [3.49,1.37,.18,632,233,1068,201],
      [3.32,1.47,.11,618,259,1080,233],
      [3.12,1.51,.07,608,291,1082,268],
      [2.51,1.52,.028,593,389,1080,377],
      [1.83,1.52,0,581,499,1079,500],
      [1.08,1.52,0,575,627,1079,637],
      [.82,1.5,.018,578,667,1076,674],
      [.67,1.36,.082,607,700,1045,699],
      [.29,1.21,.165,618,759,1018,767]
     ]
     function cab(end,row,u){
      const [y,w,back,l,a,r,b]=row
      const k=back+.056*Math.pow(2*u-1,4)
      return [[(end?-1:1)*(2*u-1)*w,y,end?18-k:k],[l+u*(r-l),a+u*(b-a)]]
     }
     function patch(values){
      quad(values.map(v=>v[0]),'#ffffff',values.map(v=>v[1]))
     }
     for(const end of [false,true]){
      for(let i=1;i<rows.length;i++)for(let j=0;j<10;j++){
       const a=j/10,b=(j+1)/10
       patch([cab(end,rows[i-1],a),cab(end,rows[i-1],b),cab(end,rows[i],b),cab(end,rows[i],a)])
      }
      // Under the cab, the skirt turns back toward the first wheelset.
      const depth=d=>end?18-d:d,sign=end?-1:1
      for(const side of [-1,1]){
       const skirt=(i,d)=>{
        const [h,w,setback]=rows[i]
        return [[side*w,h,depth(setback+.056+d)],[1026-12*d,655+(1-h)*150]]
       }
       for(let j=9;j<11;j++)patch([skirt(j,0),skirt(j,.81),skirt(j+1,.81),skirt(j+1,0)])
       box(side*1.038-.15,.39,depth(.39)-.18,.3,.4,.36,'#455361')
      }
      // Recess, drawbar, machined coupling plate and socket.
      box(-.352,.34,depth(.08)-.084,.704,.546,.168,'#13181c')
      box(-.227,.447,depth(-.113)-.133,.454,.348,.266,'#615948')
      box(-.27,.433,depth(-.228)-.031,.54,.399,.062,'#756a60')
      const plate=(x,y,u,v)=>[[x*sign,y,depth(-.264)],[u,v]]
      patch([plate(-.264,.826,733,659),plate(.264,.826,819,660),plate(.264,.44,819,725),plate(-.264,.44,733,724)])
      cylinder(-.115*sign,.622,depth(-.29),'z',.109,.068,'#716958',18)
      cylinder(-.115*sign,.622,depth(-.327),'z',.075,.01,'#12171b',18)
      for(const x of [-.226,.226])for(const y of [.475,.783])
       cylinder(x,y,depth(-.276),'z',.017,.024,'#afa392',6)
      box(-.087,.301,depth(-.124)-.068,.174,.125,.136,'#584a41')
     }
     // Distinct UV regions for cab doors, pairs of passenger doors and saloon glazing.
     // Break up long spans for the software projection on machines without WebGL.
     const panels=[
      [0,1.08,1083,1124],[1.08,2.82,1125,1190],[2.82,5.84,1193,1283],
      [5.84,7.58,1125,1190],[7.58,10.42,1321,1374],
      [10.42,12.16,1125,1190],[12.16,15.18,1193,1283],
      [15.18,16.92,1125,1190],[16.92,18,1124,1083]
     ]
     for(const s of [-1,1]){
      for(const [start,end,ul,ur] of panels){
       const at=(r,t)=>{
        const [h,w,back]=r,k=back+.056
        const z=(start||k)*(1-t)+(end===18?18-k:end)*t
        const u=ul+(ur-ul)*t
        const upper=214+.458*(u-1083),lower=663-.28*(u-1083)
        return [[s*w,h,z],[u,upper+(lower-upper)*(3.6-h)/2.78]]
       }
       for(let i=1;i<10;i++)for(let j=0;j<4;j++){
        const a=j/4,b=(j+1)/4
        const q=[at(rows[i-1],a),at(rows[i-1],b),at(rows[i],b),at(rows[i],a)]
        if(i<3)quad(q.map(v=>v[0]),i===1?'#728595':'#6d8193')
        else patch(q)
       }
      }
      const wall=(z,w,y,h,hex,extra=0)=>{
       const x=s*(1.526+extra)
       quad([[x,y,z],[x,y,z+w],[x,y+h,z+w],[x,y+h,z]],hex)
      }
      wall(.18,17.64,.861,.043,'#192b37')
      wall(.19,17.62,.926,.02,'#a0aeb4')
      for(const z of [1.08,5.84,10.42,15.18]){
       wall(z+.856,.022,.94,2.24,'#111d26')
       wall(z+.887,.01,.94,2.24,'#acb4b6')
       for(const d of [.191,1.687])wall(z+d,.022,.94,2.25,'#16232f')
       box(s>0?1.44:-1.56,.835,z+.1,.12,.076,1.54,'#b7c4c6')
       wall(z+.72,.29,3.02,.05,'#cba45d',.003)
      }
      for(const z of [.8,4.06,8.94,13.72,17.15])wall(z,.012,1,.48,'#505c62')
     }
     box(-.65,3.675,.556,1.3,.066,16.888,'#617584')
     box(-1.45,.695,.17,2.9,.125,17.66,'#202e3c')
     window.buildCoachParts({box,quad,cylinder})
     // Track panels are repeated in eight-metre units in a frame travelling with the coach.
     target=road
     function deck(a,b,y,z,len,hex){
      quad([[a,y,z],[b,y,z],[b,y,z+len],[a,y,z+len]],hex)
     }
     for(let z=-63;z<82;z++){
      deck(-2.68,2.68,-.31,z,1.01,z%2?'#27343e':'#25333f')
      deck(-1.17,1.17,-.18,z,.27,'#53606a')
      deck(-.9,.9,-.171,z+.04,.17,'#3d4e5c')
      for(const s of [-1,1]){
       const x=.74*s
       deck(x-.16,x+.16,-.157,z,.265,'#202b34')
       deck(x-.104,x+.104,-.14,z,1.01,'#141e27')
       const side=(x,y,h,hex)=>quad([[x,y,z],[x,y+h,z],[x,y+h,z+1],[x,y,z+1]],hex)
       side(x,-.14,.12,'#63504a')
       deck(x-.044,x+.044,.006,z,1.01,'#d5e0e8')
       deck(x-.042,x-.012,.007,z,1.01,'#e4be89')
       side(s*2.36,-.36,.37,'#394550')
       deck(s*2.36,s*2.72,.023,z,1.01,'#76848c')
       side(s*2.72,-.98,1,'#34404a')
       if(z%2===0)deck(s*1.61,s*1.78,-.11,z,2,'#455363')
       if((z+64)%8===0){
        box(s*2.27-.08,-.21,z,.16,.29,.5,'#f7a544')
        deck(s*2.03,s*2.24,-.29,z,.76,'#b96623')
       }
      }
     }
     return {coach,road}
    }
    
    function camera(width,height,pose){
     const {yaw,pitch,zoom,progress}=pose
     const a=sin(yaw),b=cos(yaw),c=cos(pitch),s=sin(pitch)
     const eye=16+abs(a)*2,mid=1.93
     const right=[b,0,a],up=[-a*s,c,b*s],ahead=[-a*c,-s,b*c]
     function transform(x,y,z){
      z-=9;y-=mid
      const k=b*z-a*x
      return [b*x+a*z,c*y+s*k,eye+c*k-s*y]
     }
     let left=1e4,rightmost=-1e4,top=-1e4,bottom=1e4
     for(const x of [-1.52,1.52])for(const y of [0,3.96])for(const z of [0,18]){
      const [X,Y,D]=transform(x,y,z)
      left=min(left,X/D);rightmost=max(rightmost,X/D);top=max(top,Y/D);bottom=min(bottom,Y/D)
     }
     const portrait=width/height<.92
     const compact=width<=840&&height>460
     const part=portrait?.89:compact?.85:width<1050?.735:.76
     const room=portrait?.53:compact?.522:height<410?.57:.608
     const f=min(width*part/(rightmost-left),height*room/(top-bottom))*zoom*(1+.048*sin(progress*PI))
     const drift=(portrait?.034:compact?.059:.069)*a*(1-progress*2)
     const pad=portrait||compact?0:.038*abs(a)
     let cx=width*(.5+drift-pad)-(left+rightmost)*f/2
     let cy=height*(portrait?.502:compact?.472:.5)+(top+bottom)*f/2
     // Pull the selected component into the frame as the inspection camera moves.
     if(pose.focus>0){
      const [X,Y,D]=transform(pose.px,pose.py,pose.pz)
      const x=width*(width>840?.57:.5)-f*X/D
      const y=height*(width<=840&&height<510?.37:.465)+f*Y/D
      cx+=(x-cx)*pose.focus;cy+=(y-cy)*pose.focus
     }
     const project=([x,y,z])=>{
      const [X,Y,D]=transform(x,y,z)
      return [cx+f*X/D,cy-f*Y/D,D]
     }
     const eyePos=[a*eye*c,mid+s*eye,9-b*eye*c]
     return {right,up,ahead,f,cx,cy,eye,eyePos,project,w:width,h:height,shift:progress*72}
    }
    
    // The rail bed passes under the axles. Reuse immutable GPU buffers for the whole trip.
    const vertexShader=`
    attribute vec3 position,colour,normal;
    attribute vec2 uv;
    attribute float spin;
    uniform vec3 right,up,ahead;
    uniform vec4 lens;
    uniform float eye,travel,road;
    varying vec2 tex;
    varying vec3 world,tone,N;
    varying float depth;
    void main(){
     vec3 p=position;
     if(spin>.0){
      float a=travel/.405;
      float c=cos(a),s=sin(a);
      p.yz=mat2(c,-s,s,c)*(p.yz-vec2(.405,spin))+vec2(.405,spin);
     }
     p.z+=road*mod(travel,8.);
     vec3 q=p-vec3(0.,1.93,9.);
     float d=eye+dot(ahead,q);
     vec2 xy=vec2(dot(right,q),dot(up,q))*lens.xy+lens.zw*d;
     gl_Position=vec4(xy,1.002*d-.25,d);
     depth=d;
     world=p;tex=uv;tone=colour;N=normal;
    }`
    const fragmentShader=`
    precision highp float;
    uniform sampler2D photo;
    uniform vec3 eyePos;
    uniform float road,travel,night,wet;
    varying vec2 tex;
    varying vec3 world,tone,N;
    varying float depth;
    float sat(float x){return clamp(x,0.,1.);}
    float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
    void main(){
     vec3 base=tone;
     vec3 V=normalize(eyePos-world);
     vec3 norm=dot(N,V)<0.?-N:N;
     float edge=1.-sat(dot(norm,V));
     float grain=hash(gl_FragCoord.xy);
     float x=abs(world.x);
     float z=world.z-travel;
     if(road>.5){
      float shade=smoothstep(-1.5,.65,world.z)*(1.-smoothstep(17.7,20.,world.z));
      float light=pow(max(.0,cos(z*.7854)),12.);
      float under=1.-.82*shade*(1.-smoothstep(1.3,2.05,x));
      float glint=pow(edge,5.);
      float head=(exp(-abs(world.z)*.34)+exp(-abs(world.z-18.)*.34))*exp(-abs(x-.98)*1.9);
      base*=.67+grain*.4;
      base+=vec3(.11,.19,.25)*glint*(.25+wet*.75);
      base+=vec3(.44,.22,.055)*light*smoothstep(1.6,2.55,x)*(.6+wet*.4);
      base+=mix(vec3(.49,.27,.095),vec3(.39,.04,.012),step(9.,world.z))*head*(.7+.7*wet)*(.35+grain);
      base*=under;
      base*=1.-night*.32;
     }else if(tex.x>=0.){
      base=texture2D(photo,tex).rgb;
      float warm=smoothstep(.045,.29,base.r-base.b);
      float white=smoothstep(.78,.95,base.r);
      float glow=max(warm,white);
      base*=mix(vec3(1.12,1.12,1.13),vec3(1.12,1.05,1.),glow);
      base+=vec3(.08,.12,.15)*edge*edge*(1.-glow);
      float pools=.5+.5*cos(z*.7854);
      base+=vec3(.12,.066,.032)*pow(pools,6.)*sat(world.x*world.x-.75);
      base*=mix(vec3(1.),vec3(.46,.59,.79),night*(1.-glow));
      base+=glow*night*vec3(.06,.045,.014);
      if(world.z>17.75&&world.y<1.88){
       vec2 delta=vec2(x-.97,world.y-1.5);
       float tail=1.-smoothstep(.092,.37,length(delta));
       base=mix(base,base*vec3(1.,.14,.065)+vec3(.22,.02,.005),tail);
      }
     }else{
      float spec=pow(sat(dot(norm,normalize(V+normalize(vec3(-.45,.96,-.36))))),22.);
      base=base*(.85+.2*max(0.,norm.y))+vec3(.3,.38,.42)*spec;
      base*=mix(vec3(1.),vec3(.37,.54,.77),night);
      if(world.y<.81)base*=.7;
      base+=vec3(.135,.16,.17)*pow(edge,4.)*sat(world.y-.7);
     }
     vec3 fog=mix(vec3(.24,.31,.375),vec3(.054,.112,.171),night);
     float haze=smoothstep(25.,68.,depth);
     float opacity=1.-road*smoothstep(33.,62.,depth);
     gl_FragColor=vec4(mix(base,fog,haze*.88),1.)*opacity;
    }`
    function hardware(canvas,image,mesh){
     const gl=canvas.getContext('webgl',{alpha:true,antialias:true,depth:true,powerPreference:'low-power'})
     if(!gl)throw Error('WebGL unavailable')
     const program=gl.createProgram()
     for(const [type,source] of [[gl.VERTEX_SHADER,vertexShader],[gl.FRAGMENT_SHADER,fragmentShader]]){
      const shader=gl.createShader(type)
      gl.shaderSource(shader,source);gl.compileShader(shader)
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
      gl.attachShader(program,shader)
     }
     gl.linkProgram(program)
     if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
     gl.useProgram(program)
     const loc={}
     for(const key of ['eyePos','travel','night','wet','road','eye','lens','right','up','ahead'])loc[key]=gl.getUniformLocation(program,key)
     const texture=gl.createTexture()
     gl.bindTexture(gl.TEXTURE_2D,texture)
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
     for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE)
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image)
     const geometry=[]
     const emit=(p,i)=>{
      const uv=p.uv?[p.uv[i][0]/image.naturalWidth,p.uv[i][1]/image.naturalHeight]:[-1,-1]
      geometry.push(...p.points[i],...p.color,...p.normal,...uv,p.spin)
     }
     const push=faces=>{
      for(const face of faces){
       for(const i of face.points.length===3?[0,1,2]:[0,1,2,0,2,3])emit(face,i)
      }
     }
     push(mesh.coach)
     const count=geometry.length/12
     push(mesh.road)
     const total=geometry.length/12
     gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
     gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(geometry),gl.STATIC_DRAW)
     let offset=0
     for(const [key,n] of [['position',3],['colour',3],['normal',3],['uv',2],['spin',1]]){
      const attr=gl.getAttribLocation(program,key)
      gl.enableVertexAttribArray(attr)
      gl.vertexAttribPointer(attr,n,gl.FLOAT,false,48,offset*4);offset+=n
     }
     gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL)
     return (cam,pose)=>{
      gl.viewport(0,0,canvas.width,canvas.height)
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
      for(const k of ['right','up','ahead','eyePos'])gl.uniform3fv(loc[k],cam[k])
      gl.uniform4f(loc.lens,cam.f*2/cam.w,cam.f*2/cam.h,cam.cx*2/cam.w-1,1-cam.cy*2/cam.h)
      gl.uniform1f(loc.eye,cam.eye);gl.uniform1f(loc.travel,cam.shift)
      gl.uniform1f(loc.night,pose.night);gl.uniform1f(loc.wet,pose.rain?1:0)
      gl.uniform1f(loc.road,0)
      gl.drawArrays(gl.TRIANGLES,0,count)
      gl.uniform1f(loc.road,1)
      gl.drawArrays(gl.TRIANGLES,count,total-count)
     }
    }
    
    function software(canvas,photo,mesh){
     const ctx=canvas.getContext('2d')
     function texture(p,uv,i,j,k){
      const [x,y]=p[i],[u,v]=uv[i],a=uv[j][0]-u,b=uv[j][1]-v,d=uv[k][0]-u,e=uv[k][1]-v,D=a*e-b*d
      if(abs(D)<.001)return
      const X=p[j][0]-x,Y=p[j][1]-y,U=p[k][0]-x,V=p[k][1]-y
      const m=(X*e-U*b)/D,n=(Y*e-V*b)/D,o=(U*a-X*d)/D,r=(V*a-Y*d)/D
      ctx.save();ctx.beginPath()
      const cx=(x+p[j][0]+p[k][0])/3,cy=(y+p[j][1]+p[k][1])/3
      for(const l of [i,j,k]){
       const dx=p[l][0]-cx,dy=p[l][1]-cy,q=.68/max(.2,Math.hypot(dx,dy))
       ctx.lineTo(p[l][0]+dx*q,p[l][1]+dy*q)
      }
      ctx.closePath();ctx.clip();ctx.transform(m,n,o,r,x-m*u-o*v,y-n*u-r*v)
      const x0=Math.floor(min(u,u+a,u+d))-2,y0=Math.floor(min(v,v+b,v+e))-2
      const width=Math.ceil(max(u,u+a,u+d))-x0+2,height=Math.ceil(max(v,v+b,v+e))-y0+2
      ctx.drawImage(photo,x0,y0,width,height,x0,y0,width,height);ctx.restore()
     }
     function flat(p,color){
      ctx.beginPath()
      for(const v of p)ctx.lineTo(v[0],v[1])
      ctx.closePath();ctx.fillStyle=color;ctx.fill()
     }
     return (cam,pose)=>{
      const {shift,w,h,project,eyePos}=cam
      ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0)
      ctx.clearRect(0,0,w,h)
      const a=cos(shift/.405),b=sin(shift/.405)
      for(const road of [true,false]){
       const faces=[]
       for(const fac of road?mesh.road:mesh.coach){
        const {uv,spin,color,points}=fac
        if(uv){
         const p=points[0],cab=abs(p[2]-points[1][2])<.18&&abs(p[0]-points[1][0])>.04
         if(cab?(p[2]<9?eyePos[2]>0:eyePos[2]<18):p[0]*(eyePos[0]-p[0])<0)continue
        }
        const projected=points.map(([x,y,z])=>{
         if(road)z+=shift%8
         if(spin){const u=y-.405,v=z-spin;y=.405+a*u+b*v;z=spin-b*u+a*v}
         return project([x,y,z])
        })
        if(projected.some(p=>p[2]<.15)||projected.every(p=>p[0]<0)||projected.every(p=>p[0]>w)||projected.every(p=>p[1]<0)||projected.every(p=>p[1]>h))continue
        // The single long underframe would otherwise paint across the far windows.
        // Resolve opaque surfaces in layers before sorting small details by depth.
        const below=!uv&&points.every(p=>p[1]<=.82&&p[2]>.12&&p[2]<17.88)
        const layer=road?points.every(p=>p[1]<=-.29)?20:points.every(p=>p[1]<=-.15)?10:0:
         below?44:uv?0:points.every(p=>p[1]>=3.68)?-22:0
        const depth=layer+projected.reduce((sum,p)=>sum+p[2],0)/projected.length
        const light=road?.88:points[0][1]<.8?.65:1
        if(!fac.css)fac.css='rgb('+color.map(t=>Math.round(t*light*255)).join(',')+')'
        const distance=depth-layer
        if(road&&distance>62)continue
        const opacity=road?clamp((62-distance)/29,0,1):1
        faces.push({p:projected,depth,uv,paint:fac.css,opacity})
       }
       faces.sort((a,b)=>b.depth-a.depth)
       for(const {p,uv,paint,opacity} of faces){
        if(road)ctx.globalAlpha=opacity*opacity*(3-2*opacity)
        if(uv){texture(p,uv,0,1,2);texture(p,uv,0,2,3)}
        else flat(p,paint)
       }
       ctx.globalAlpha=1
       if(road)flat([[-1.25,.03,0],[1.25,.03,0],[1.25,.03,18],[-1.25,.03,18]].map(project),'#020a11c0')
      }
     }
    }
    
    window.makeKolmetRenderer=(node,image)=>{
     const mesh=makeMesh()
     let draw
     try{
      draw=hardware(node,image,mesh)
      document.body.dataset.renderer='webgl'
     }catch(error){
      const fresh=node.cloneNode(false)
      node.replaceWith(fresh);node=fresh
      draw=software(node,image,mesh)
      document.body.dataset.renderer='canvas'
     }
     return {
      canvas:node,
      render(pose){
       const w=node.clientWidth,h=node.clientHeight
       if(!w||!h)return
       const dpr=min(devicePixelRatio||1,document.body.dataset.renderer==='canvas'?1.45:2,2200/max(w,h))
       const width=Math.round(w*dpr),height=Math.round(h*dpr)
       if(node.width!==width||node.height!==height){node.width=width;node.height=height}
       const cam=camera(w,h,pose)
       draw(cam,pose)
       return cam
      }
     }
    }
    })()