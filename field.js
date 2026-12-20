(()=>{
const field=document.getElementById('field'),pool=field.parentElement,pause=document.getElementById('motion'),head=document.querySelector('header');
new ResizeObserver(()=>document.documentElement.style.setProperty('--head',head.offsetHeight+'px')).observe(head)
function fallback(){pool.classList.add('still');field.hidden=true;field.style.display='none';pause.hidden=true}
try{
const T=window.THREE,C=window.CANNON;
const gl=new T.WebGLRenderer({canvas:field,antialias:true,alpha:false});
field.addEventListener('webglcontextlost',fallback)
const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,2,.1,70);
scene.background=new T.Color(0x16171b);scene.fog=new T.Fog(0x121318,16.2,22)
const env=document.createElement('canvas');env.width=1024;env.height=512;
const ctx=env.getContext('2d'),grad=ctx.createLinearGradient(0,0,0,512)
;['#c8cbcc','#9b9ca1','#494954','#16151a','#08090d','#282830'].forEach((v,i)=>grad.addColorStop(i/5,v))
ctx.fillStyle=grad;ctx.fillRect(0,0,1024,512)
for(const [x,y,w,h] of [[93,107,235,45],[408,40,135,93],[758,120,20,180],[889,54,25,171],[420,326,113,4]]){ctx.fillStyle='white';ctx.fillRect(x,y,w,h)}
const tex=new T.CanvasTexture(env);tex.colorSpace=T.SRGBColorSpace;tex.mapping=T.EquirectangularReflectionMapping;scene.environment=tex
const light=(x,y,z,col,p)=>{const l=new T.DirectionalLight(col,p);l.position.set(x,y,z);scene.add(l);return l}
light(3,7,5,0xfffaf3,2.35);light(-5,1,-2,0xc0cbff,.85);light(-3,-4,1,0xc4c4eb,.29)
const count=21,centers=Array.from({length:count},()=>new T.Vector3())
function finish(color,metalness,roughness){
 let m=new T.MeshStandardMaterial({color,metalness,roughness,envMapIntensity:.72})
 m.onBeforeCompile=s=>{
 s.uniforms.centers={value:centers}
 s.vertexShader='uniform vec3 centers[21]; varying float ao;\n'+s.vertexShader.replace('#include <project_vertex>',`
 #include <project_vertex>
 vec3 wn=mat3(modelMatrix)*normal;
 vec3 wp=(modelMatrix*vec4(transformed,1.)).xyz;
 ao=1.;
 for(int i=0;i<21;i++){
 vec3 diff=centers[i]-wp;
 float d2=dot(diff,diff)+.001;
 float d=dot(wn,diff)*inversesqrt(d2);
 if(distance(centers[i],modelMatrix[3].xyz)>.2)ao*=1.-clamp((d+.12)*1.65/d2,0.,.87);
 }`)
 s.fragmentShader='varying float ao;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 outgoingLight*=.075+.925*ao;
 #include <opaque_fragment>`).replace('#include <dithering_fragment>',`
 #include <dithering_fragment>
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 gl_FragColor.rgb+=(grain-.5)*.018;`)
 };return m
}
const paints=[finish(0x1020eb,.14,.45),finish(0xf4f3ef,.06,.42),finish(0x121214,.42,.16),finish(0x0916ed,.17,.15),finish(0xb5b6fc,.1,.6)]
// A swept rounded triangular spine, with a softly squared section.
const pi=Math.PI,tau=2*pi,R=1.13,fillet=.49,thick=.46
const points=[],normals=[],uv=[],indices=[],vec=(a,r)=>[r*Math.cos(a),r*Math.sin(a)]
const profile=[]
for(let k=0;k<3;k++){
 let a=pi/2+k*tau/3, [cx,cy]=vec(a,R),[nx,ny]=vec(a+tau/3,R)
 for(let j=0;j<=20;j++){let b=a-pi/3+tau/3*j/20;profile.push([cx,cy,b])}
 for(let j=1;j<15;j++)profile.push([cx+(nx-cx)*j/15,cy+(ny-cy)*j/15,a+pi/3])
}
const Q=40,N=profile.length,sp=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e)
for(let i=0;i<N;i++){
 const [x,y,a]=profile[i],c=Math.cos(a),d=Math.sin(a)
 for(let j=0;j<Q;j++){
 let b=j*tau/Q,u=sp(Math.cos(b),.53),v=sp(Math.sin(b),.53),r=fillet+thick*u
 points.push(x+c*r,y+d*r,v*.60)
 let l=sp(Math.cos(b),1.47)/thick, z=sp(Math.sin(b),1.47)/.60, length=Math.hypot(l,z)
 normals.push(c*l/length,d*l/length,z/length);uv.push(i/N,j/Q)
 const p=i*Q+j,t=((i+1)%N)*Q+j,q=i*Q+(j+1)%Q,h=((i+1)%N)*Q+(j+1)%Q
 indices.push(p,t,q,t,h,q)
 }}
const geo=new T.BufferGeometry();geo.setIndex(indices)
geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
const world=new C.World({gravity:new C.Vec3()});world.solver.iterations=9;world.defaultContactMaterial.friction=.19;world.defaultContactMaterial.restitution=.33
const parts=[],palette=[0,1,2,3,1,2,0,1,2,3,1,2,0,1,4,2,3,1,2,0,1]
let seed=3934;const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
for(let i=0;i<count;i++){
 let obj=new T.Mesh(geo,paints[palette[i]]);scene.add(obj)
 let body=new C.Body({mass:1,angularDamping:.61,linearDamping:.56})
 for(let j=0;j<3;j++){
 const a=pi/2+j*tau/3,b=a+pi/3
 const rot=new C.Quaternion();rot.setFromAxisAngle(new C.Vec3(0,0,1),b)
 body.addShape(new C.Box(new C.Vec3(.43,.98,.56)),new C.Vec3(...vec(b,1.05),0),rot)
 body.addShape(new C.Sphere(.55),new C.Vec3(...vec(a,1.46),0))
 }
 world.addBody(body);parts.push({obj,body,sign:i%2?-1:1,phase:rng()*tau})
}
let w,h,H,W,portrait,age=0,visible=true,prev=0,progress=0,started=false,cycle=0
let reduced=matchMedia('(prefers-reduced-motion:reduce)'),paused=reduced.matches;
let cursor={x:100,y:100,t:0},impulse=0;
function init(){
 seed=2952+cycle*17
 const order=[6,2,10,4,0,12,9,14,5,7,3,8,1,11,13,15,16,17,18,19,20]
 for(let i=0;i<count;i++){
 const b=parts[order[i]].body
 let layer=i<6?0:i<14?1:2,n=i-[0,6,14][layer]
 let x=((n%[3,4,4][layer])-[1,1.5,1.5][layer])*3.45+(rng()-.5)*1.35
 let y=(Math.floor(n/[3,4,4][layer])-.5)*3.29+(rng()-.5)*1.4
 b.position.set(portrait?y:x,portrait?x:y,2.88-layer*3.04)
 b.velocity.set(rng()-.5,rng()-.5,rng()-.5)
 b.angularVelocity.set(rng()-.5,rng()-.5,rng()-.5)
 b.quaternion.setFromEuler(rng()*2-1,rng()*2.5-1.25,rng()*tau)
 b.aabbNeedsUpdate=true
 }
 for(let i=0;i<22;i++)step()
}
function step(){
 for(const {body:b,sign,phase} of parts){
 let {x,y,z}=b.position,long=portrait?y:x,short=portrait?x:y
 let sx=-long*.36+sign*z*.52,sy=-short*1.13+.38*Math.sin(age+phase)
 b.force.set(portrait?sy:sx,portrait?sx:sy,-z*1.45-sign*long*.43)
 b.torque.set(.16*Math.sin(phase+age*.6),.36*sign,.17*Math.cos(phase+age*.48))
 }
 world.step(1/60)
}
function draw(){
 let s=paused?1:Math.min(1,age*.78)
 let zoom=1+.23*(1-s)**3-.023*Math.sin(pi*s)
 camera.position.z=H/(2*Math.tan(camera.fov*pi/360))*zoom*(1-.14*progress)
 camera.rotation.z=progress*.19
 scene.fog.near=camera.position.z+.7;scene.fog.far=camera.position.z+7
 parts.forEach(({obj,body},i)=>{obj.position.copy(body.position);obj.quaternion.copy(body.quaternion);centers[i].copy(obj.position)})
 gl.render(scene,camera)
}
function resize(){
 w=pool.clientWidth;h=pool.clientHeight;let r=w/h;let before=portrait;portrait=r<1
 H=portrait?Math.min(14,7.9/r):Math.min(12.2,Math.max(7.4,16.2/r));W=r*H
 camera.aspect=r;camera.updateProjectionMatrix()
 gl.setPixelRatio(Math.min(devicePixelRatio,1.55,1900/w));gl.setSize(w,h,false)
 if(!started||before!==portrait){init();started=true}draw()
}
function scatter(){
 cycle++;const accent=[0x1020eb,0xd74b1d,0x7844ee,0x008277][cycle%4]
 paints[0].color.set(accent);paints[3].color.set(accent)
 if(paused){init();draw();return}
 for(const {body:b} of parts){const v=b.position.clone();v.z*=.26;v.normalize();v.scale(4.1+3*rng(),v);b.applyImpulse(v,new C.Vec3(rng()-.5,rng()-.5,.23))}
}
function move(e){
 if(paused||!visible)return
 const box=field.getBoundingClientRect(),x=((e.clientX-box.left)/w-.5)*W,y=(.5-(e.clientY-box.top)/h)*H
 let dt=(e.timeStamp-cursor.t)/1000,dx=x-cursor.x,dy=y-cursor.y,d=Math.hypot(dx,dy)
 cursor={x,y,t:e.timeStamp}
 if(dt>.16||dt<=0||!d)return
 for(const {body:b} of parts){
 let {x:bx,y:by,z}=b.position,ox=bx-x,oy=by-y,r=Math.hypot(ox,oy)
 if(r>2.8||z< -1.9)continue
 const f=(1-r/2.8)*Math.min(d,.72)*Math.min(5.3,.8+d/dt*.15)
 b.applyImpulse(new C.Vec3(f*(dx/d+ox*.32),f*(dy/d+oy*.32),-.26*f),new C.Vec3(-ox*.32,-oy*.32,.47))
 }
}
field.onpointermove=move;field.onpointerleave=()=>cursor.t=-1000
field.onclick=scatter;field.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();scatter()}}
function status(){pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Play motion':'Pause motion')}
pause.onclick=()=>{paused=!paused;status()};status()
reduced.onchange=e=>{paused=e.matches;status()}
new ResizeObserver(resize).observe(pool);new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(pool)
function tick(ms){
 if(!pool.classList.contains("show-film")&&visible&&!paused&&!document.hidden&&!document.querySelector('dialog').open){
 let dt=Math.min(.06,(ms-prev)/1000);age+=dt;impulse+=dt
 while(impulse>=1/60){step();impulse-=1/60}
 progress+=(Math.min(1,scrollY/innerHeight)-progress)*.13
 draw()
 }
 prev=ms;requestAnimationFrame(tick)
}
resize();requestAnimationFrame(tick)
}catch(e){console.warn(e);fallback()}
})()
