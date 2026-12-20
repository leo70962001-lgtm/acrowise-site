function buildStudio(T,c){
const gl=new T.WebGLRenderer({canvas:c,alpha:true,antialias:true});
const scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,100);
cam.position.z=9;
const group=(par,x=0,y=0,z=0)=>{const g=new T.Group();par.add(g);g.position.set(x,y,z);return g};
const rig=group(scene),body=group(rig),parts=[],paints=[];
const env=document.createElement('canvas');env.width=1024;env.height=512;
const ctx=env.getContext('2d'),grad=ctx.createLinearGradient(0,0,0,512);
['#e4f4ff','#91aace','#1e334e','#0a0e19','#8191a5'].forEach((v,i)=>grad.addColorStop(i/4,v));
ctx.fillStyle=grad;ctx.fillRect(0,0,1024,512);
for(const [x,y,w,h] of [[55,90,170,75],[325,105,180,80],[675,55,36,210],[860,35,90,110],[420,340,290,16],[98,302,116,8]]){ctx.fillStyle='#fff';ctx.fillRect(x,y,w,h)}

for(let [x,y,w,h] of [[32,134,96,240],[246,98,17,294],[413,121,74,235],[582,183,102,76],[772,80,38,260],[940,203,54,191]]){
 const g=ctx.createLinearGradient(x,y,x+w,y+h*.15);g.addColorStop(0,'#444858');g.addColorStop(.2,'#fffaf2');g.addColorStop(.72,'#f1f6ff');g.addColorStop(1,'#242833');ctx.fillStyle=g;ctx.fillRect(x,y,w,h)
}
const tex=new T.CanvasTexture(env);tex.mapping=T.EquirectangularReflectionMapping;tex.colorSpace=T.SRGBColorSpace;scene.environment=tex;
const mat=(color,m=.4,r=.28)=>new T.MeshStandardMaterial({color,metalness:m,roughness:r});
const silver=mat(0xa3b1c2,.91,.25),shell=new T.MeshPhysicalMaterial({color:0xd5dce4,metalness:.32,roughness:.41,clearcoat:.36,clearcoatRoughness:.29}),rim=mat(0x343a44,.76,.3),ink=mat(0x090d17,.53,.19),lens=mat(0x07122c,.6,.07),pcb=mat(0x01474c,.35,.48),gold=mat(0xdf9144,.69,.24),blue=mat(0x184de7,.5,.23),grey=mat(0xb9c1c9,.05,.7)
function mesh(o,g,m,x,y,z){let a=new T.Mesh(g,m);o.add(a);a.position.set(x,y,z);return a}
function plate(o,w,h,r,d,m,x,y,z){
 let p=new T.Shape(),u=w/2,v=h/2,b=Math.min(.018,r/3,d/4);u-=b;v-=b;r-=b;
 p.moveTo(-u+r,-v);p.lineTo(u-r,-v);p.absarc(u-r,-v+r,r,-Math.PI/2,0);p.lineTo(u,v-r);p.absarc(u-r,v-r,r,0,Math.PI/2);p.lineTo(-u+r,v);p.absarc(-u+r,v-r,r,Math.PI/2,Math.PI);p.lineTo(-u,-v+r);p.absarc(-u+r,-v+r,r,Math.PI,1.5*Math.PI);
 let g=new T.ExtrudeGeometry(p,{depth:d-2*b,bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:w>1?12:4});g.center();return mesh(o,g,m,x,y,z)
}
function disk(o,r,d,m,x,y,z){let a=mesh(o,new T.CylinderGeometry(r,r,d,64),m,x,y,z);a.rotation.x=Math.PI/2;return a}
function ring(o,r,d,m,x,y,z){return mesh(o,new T.TorusGeometry(r,d,10,72),m,x,y,z)}
function decal(o,w,h,x,y,z,back,fn,r=0){
 let cv=document.createElement('canvas');cv.width=768;cv.height=Math.round(768*h/w);let k=cv.getContext('2d');k.scale(768/w,768/w)
 if(r){k.beginPath();k.roundRect(0,0,w,h,r);k.clip()}fn(k,w,h)
 let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
 let a=mesh(o,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,alphaTest:.35}),x,y,z);if(back)a.rotation.y=Math.PI
}
// z increases toward the rear glass. The aluminium spine is at -0.11.
const names=[],layers=[]
function layer(z,ja,zh,desc,tw){let g=group(body);g.name=zh;parts.push([g,new T.Vector3(0,0,z)]);layers.push(g);names.push([ja,zh,desc,tw]);return g}
const cover=layer(3.5,'背面ガラス','背蓋與鏡窗','サテン仕上げの背面、レンズ窓、フラッシュ窓、周囲のシール。','霧面背蓋、雙鏡保護窗、閃光燈窗、周邊密封膠圈。'),
coil=layer(2.55,'充電コイル','無線充電','銅線コイル、NFCアンテナ、磁性シート、接点。','銅線繞組、NFC 天線、導磁片與接點。'),
camera=layer(2.12,'カメラ','雙鏡頭','広角と超広角の鏡筒、センサー、フラッシュ、測距窓。','廣角與超廣角鏡筒、感光元件、閃光燈及測距窗。'),
shield=layer(1.63,'シールド','屏蔽與固定','金属シールド、放熱パッド、固定ネジとブラケット。','金屬屏蔽罩、導熱墊、固定螺絲及壓板。'),
flex=layer(1.16,'配線','排線與同軸線','上下基板を結ぶフレキ、電池端子、同軸線。','主副板連接排線、電池接頭與天線同軸線。'),
board=layer(.56,'メイン基板','主機板','SoC、メモリ、電源管理、無線回路、チップ部品。','處理器、記憶體、電源管理、無線電路、被動元件。'),
battery=layer(.08,'バッテリー','電池','ラミネートセル、保護回路、取り外しタブ。','軟包電芯、保護電路、拉膠及絕緣膜。'),
lower=layer(.54,'下部基板','底部模組','USB-C、マイク、スピーカー、振動モーター、SIMトレイ。','USB-C、麥克風、揚聲器、線性振動馬達與 SIM 卡槽。'),
upper=layer(-.4,'上部センサー','上方感測器','受話スピーカー、前面カメラ、近接・照度センサー、アンテナ。','聽筒、前置相機、距離與環境光感測器、天線。'),
frame=layer(-1.12,'フレーム','鋁合金中框','フレーム、サイドキー、アンテナライン、スピーカー開口部。','鋁合金骨架、側鍵、天線隔斷與出音孔。'),
heat=layer(-1.84,'放熱層','散熱層','銅製ベイパーチャンバーとグラファイトシート。','銅質均熱板和石墨散熱膜。'),
screen=layer(-2.68,'ディスプレイ','顯示總成','OLED、タッチ層、指紋センサー、ガラス、表示用フレキ。','OLED、觸控層、指紋感測器、玻璃和顯示排線。')
const copper=mat(0xe98846,.82,.25),ceramic=mat(0xc6ac83,.29,.52),black=mat(0x111519,.14,.61),poly=mat(0x23272b,.09,.37),tin=mat(0xe8dcc6,.81,.31),rubber=mat(0x101013,.03,.86),film=mat(0x895134,.23,.46)
function grain(m,s,stretch=1){
 let seed=817,data=new Uint8Array(256*256*4)
 for(let i=0;i<data.length;i+=4){seed=seed*16807%2147483647;data.fill(seed%255,i,i+3);data[i+3]=255}
 let t=new T.DataTexture(data,256,256);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1.8/stretch,1.8);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipMapLinearFilter;t.generateMipmaps=t.needsUpdate=true;m.bumpMap=t;m.bumpScale=s
}
shell.onBeforeCompile=shader=>{
shader.vertexShader='varying vec3 backPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbackPos=position;')
shader.fragmentShader='varying vec3 backPos;\n'+shader.fragmentShader.replace('#include <color_fragment>',[
'#include <color_fragment>',
'vec2 panel=backPos.xy;',
'float a=panel.x*.33+panel.y*.22+normalize(vViewPosition).x*2.;',
'float speckle=fract(sin(dot(floor(panel*580.),vec2(12.9898,78.233)))*43758.5453);',
'float shadow=length(max(abs(panel-vec2(0.,1.58))-vec2(.635,.12),0.))-.29;',
'diffuseColor.rgb*=.78+.15*smoothstep(-.75,.9,a)+.074*speckle-.57*exp(-max(shadow,0.)*19.);'
].join('\n'))}
grain(shell,.0006);grain(silver,.0008,10);grain(tin,.0007,4);grain(poly,.0026);grain(black,.0022);grain(pcb,.0011)
const glass=new T.MeshPhysicalMaterial({color:0x071636,metalness:.52,roughness:.09,clearcoat:1,clearcoatRoughness:.045,iridescence:.45})
const boxGeo=new T.BoxGeometry(1,1,1)
function block(g,x,y,z,w,h,d,m){let a=mesh(g,boxGeo,m,x,y,z);a.scale.set(w,h,d);return a}
function rimRect(g,w,h,r,t,d,x,y,z,m,holes=[]){
 function rr(w,h,r){let p=new T.Shape(),a=w/2-r,b=h/2-r;for(let i=0;i<4;i++)p.absarc(i===1||i===2?-a:a,i>1?-b:b,r,i*Math.PI/2,(i+1)*Math.PI/2,false);p.closePath();return p}
 let s=rr(w,h,r);if(t)s.holes.push(rr(w-2*t,h-2*t,r-t))
 for(let [cx,cy,r] of holes){let p=new T.Path();p.absarc(cx-x,cy-y,r,0,Math.PI*2,true);s.holes.push(p)}
 return mesh(g,new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:14}),m,x,y,z-d/2)
}
function line(g,pts,r,m){let path=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));return mesh(g,new T.TubeGeometry(path,pts.length*5,r,7,false),m,0,0,0)}
function mark(g,x,y,z,w,h,text,col='#ede6d8'){
 decal(g,w,h,x,y,z,false,(k,w,h)=>{k.fillStyle=col;k.textAlign='center';k.font='bold '+h*.74+'px Arial';k.fillText(text,w/2,h*.78,w)})
}
const holes=[[-.52,1.62,.244],[.115,1.62,.229],[.64,1.76,.098],[.64,1.48,.064]]
rimRect(cover,2.17,4.52,.35,0,.034,0,0,.157,shell,holes)
rimRect(cover,2.145,4.49,.345,.033,.01,0,0,.135,rubber)
rimRect(cover,1.87,.847,.328,0,.053,0,1.615,.201,silver,holes)
rimRect(cover,1.82,.802,.306,0,.02,0,1.615,.238,ink,holes);rimRect(cover,1.87,.847,.328,.013,.007,0,1.615,.231,tin);rimRect(cover,2.196,4.547,.364,.014,.01,0,0,.17,silver)
for(let [x,y,r] of holes){if(r>.12){
 ring(cover,r+.028,.026,silver,x,y,.25);ring(cover,r+.01,.009,ink,x,y,.272)
 const windowGlass=new T.MeshPhysicalMaterial({color:0x091125,metalness:.81,roughness:.052,clearcoat:1,clearcoatRoughness:.05,transparent:true,opacity:.24})
 disk(cover,r,.006,windowGlass,x,y,.263)
 ring(cover,r+.004,.004,tin,x,y,.273);ring(cover,r+.047,.004,rim,x,y,.266)
 plate(camera,.553,.566,.065,.082,ink,x,y,-.009)
 disk(camera,r-.013,.136,rim,x,y,.10);disk(camera,r-.021,.036,ink,x,y,.186)
 for(let i=0;i<4;i++)ring(camera,r-.031-i*.024,.006,i===2?blue:tin,x,y,.206+i*.005)
 disk(camera,r*.49,.017,glass,x,y,.225)
 block(camera,x,y-.305,-.016,.21,.05,.015,film)
 for(let i=-1;i<=1;i+=2)for(let j=-1;j<=1;j+=2)disk(camera,.018,.008,tin,x+.233*i,y+.232*j,.036)
 }else{disk(cover,r-.002,.02,y>1.6?grey:lens,x,y,.239);disk(camera,r-.005,.09,y>1.6?ceramic:glass,x,y,.086);ring(camera,r,.008,tin,x,y,.127)}
}
for(let g of [camera])for(let x of [-.52,.115]){let z=g===cover?.277:.236;disk(g,.026,.004,new T.MeshBasicMaterial({color:0x94dcff}),x-.044,1.68,z);disk(g,.013,.003,blue,x+.045,1.56,z)}

plate(board,1.982,1.19,.093,.034,pcb,0,1.41,-.071)
plate(lower,1.86,.512,.116,.034,pcb,0,-1.896,-.071)
function boardArt(g,x,y,w,h,z){
 decal(g,w,h,x,y,z,false,(k,w,h)=>{
 for(let i=0;i<135;i++){let a=i*73.72%w,b=i*17.113%h;k.strokeStyle=i%4?'#376460':'#8a9761';k.lineWidth=.0026;k.beginPath();k.moveTo(a,b);k.lineTo(a+.086,b);k.lineTo(a+.135,b-.049);k.lineTo(a+.212,b-.049);k.stroke();k.fillStyle='#dac88c';k.fillRect(a,b,.009,.009)}
 },.06)
}
boardArt(board,0,1.41,1.96,1.16,-.053)
boardArt(lower,0,-1.896,1.87,.49,-.053)
function chip(g,x,y,w,h,label){
 plate(g,w,h,.017,.044,black,x,y,-.03);mark(g,x,y+.024,-.006,w*.88,.046,label);mark(g,x,y-.037,-.006,w*.72,.022,'AW / 071  26','#c4bfa8');disk(g,.011,.003,tin,x-w*.37,y+h*.34,-.007)
 for(let i=-1;i<=1;i+=2)for(let j=0;j<6;j++)block(g,x+w*(j-2.5)/7,y+i*(h/2+.008),-.041,.014,.015,.017,tin)
}
chip(board,-.582,1.091,.43,.313,'A   /   01');chip(board,-.156,1.09,.302,.25,'LPDDR');chip(board,.2,1.09,.302,.25,'UFS');chip(board,.557,1.09,.234,.25,'PMIC');chip(board,.862,1.52,.168,.251,'RF')
function smd(g,x,y,i){
 block(g,x,y,-.044,.052,.024,.02,i%3?ceramic:ink)
 for(let k of [-1,1])block(g,x+.024*k,y,-.044,.012,.026,.022,tin)
}
for(let i=0;i<23;i++){smd(board,-.91+i*.082,1.952,i);smd(board,-.912+i*.082,.857,i);smd(lower,-.89+i*.081,-1.686,i)}
for(let i=0;i<12;i++){smd(board,-.929,1.025+i*.072,i);smd(board,.869,.95+i*.034,i)}
for(let i=0;i<11;i++){disk(board,.013,.003,gold,.43+i*.041,1.856,-.048);disk(board,.007,.002,black,.43+i*.041,1.856,-.045)}
for(let i=0;i<5;i++){smd(board,.456+i*.078,1.333,i);smd(board,.452+i*.081,1.897,i)}
mark(board,.59,1.38,-.049,.32,.035,'AW-01    REV  B')
plate(shield,1.507,.354,.044,.024,tin,-.054,1.103,.025)
plate(shield,.401,.237,.021,.009,poly,-.58,1.093,.006)
plate(shield,.313,.323,.032,.021,silver,.612,1.607,.012)
plate(shield,.46,.093,.023,.023,silver,-.36,1.947,.056)
function screw(g,x,y,z){
 disk(g,.052,.018,rim,x,y,z);disk(g,.04,.011,silver,x,y,z+.013)
 for(let i=0;i<3;i++)block(g,x,y,z+.02,.047,.012,.004,ink).rotation.z=i*Math.PI/3
}
for(let [x,y] of [[-.91,1.92],[.92,1.91],[-.93,.924],[.922,.924],[.46,1.307],[-.92,-1.757],[.919,-1.757],[.206,-2.08],[-.206,-2.08]]) {
 disk(shield,.059,.025,tin,x,y,.026);screw(shield,x,y,.048)
}
plate(battery,1.802,2.34,.096,.119,poly,0,-.416,-.029)
rimRect(battery,1.79,2.329,.095,.021,.006,0,-.416,.033,black)
plate(battery,1.64,.136,.02,.008,black,0,.637,.035)
mark(coil,0,-.31,.094,.45,.078,'ORBIT    01','#b2b3ad')
mark(coil,0,-.42,.094,.44,.044,'NFC  /  RX   A.07','#a9b0ac')
for(let i=0;i<21;i++)block(coil,(i-10)*.014,-.205,.093,i%3?.005:.011,.06,.001,tin)
mark(battery,0,.242,.035,1.31,.165,'A C R O W I S E')
mark(battery,0,.054,.035,1.21,.085,'ORBIT  01    /    Li-ion')
mark(battery,0,-.12,.035,1.14,.049,'RECHARGEABLE    •    CONCEPT CELL')
mark(battery,0,-1.24,.035,.94,.096,'+     Li-ion     −')
for(let i of [-1,1]){block(battery,i*.54,-.406,-.092,.238,2.067,.006,rubber);block(battery,i*.54,-1.49,.035,.191,.102,.005,film)}
plate(coil,1.704,1.826,.246,.012,black,0,-.324,.082)
for(let i=0;i<17;i++)ring(coil,.419+i*.014,.0063,copper,0,-.34,.096)
for(let r of [.041,.064,.087])rimRect(coil,1.461+2*r,1.491+2*r,.28,.009,.004,0,-.33,.094,gold)
block(coil,.47,.708,.093,.148,.305,.012,film)
for(let i=0;i<4;i++)block(coil,.416+.035*i,.816,.102,.021,.046,.008,gold)
for(let i of [-1,1]){
 let x=i*.379
 plate(flex,.36,2.599,.02,.009,black,x,-.365,.055)
 for(let j=0;j<6;j++)block(flex,x-.145+j*.057,-.365,.061,.005,2.486,.001,rim)
 for(let y of [.901,-1.676]){
 plate(flex,.402,.098,.021,.021,rim,x,y,.064)
 for(let j=0;j<13;j++)block(flex,x-.167+j*.028,y,.077,.014,.054,.006,gold)}
 mark(flex,x,.39,.064,.301,.064,i>0?'SUB 02':'MAIN 01')
 line(flex,[[i*.803,1.014,.092],[i*.96,.8,.092],[i*.964,.58,.084],[i*.964,-1.25,.047],[i*.94,-1.46,.046],[i*.75,-1.668,.045]],.012,i<0?blue:rubber)
}
plate(flex,.174,.364,.025,.012,film,.727,.782,.051)
block(flex,.727,.92,.065,.184,.068,.012,tin)
plate(lower,.652,.311,.08,.112,black,-.572,-1.922,.009)
for(let i=0;i<12;i++)block(lower,-.787+i*.039,-1.92,.067,.015,.148,.005,rim)
plate(lower,.586,.274,.071,.095,tin,.579,-1.94,.005)
mark(lower,.579,-1.94,.054,.416,.064,'HAPTIC')
plate(lower,.39,.358,.048,.104,silver,0,-2.033,.008)
plate(lower,.31,.22,.022,.016,ink,0,-1.867,.069)
disk(lower,.042,.039,tin,.123,-1.742,.014);disk(lower,.02,.003,ink,.123,-1.742,.035)
rimRect(lower,.49,.274,.036,.029,.022,.61,-1.907,-.1,tin)
block(lower,.863,-1.907,-.1,.084,.275,.025,rim)
plate(upper,.552,.113,.036,.09,ink,-.391,2.101,-.032)
for(let i=0;i<9;i++)block(upper,-.581+i*.046,2.1,.016,.022,.063,.008,tin)
plate(upper,.59,.099,.025,.062,pcb,.418,2.1,-.019)
for(let i=0;i<4;i++)disk(upper,.033,.026,i<2?glass:gold,.212+.124*i,2.103,.022)
disk(upper,.078,.125,rim,0,2.086,-.018);disk(upper,.065,.015,glass,0,2.086,-.088)
rimRect(frame,2.22,4.57,.37,.075,.245,0,0,.011,silver)
rimRect(frame,2.076,4.427,.3,0,.018,0,0,-.106,rim,[[0,2.086,.078]])
for(let i of [-1,1])for(let y of [-1.55,1.55])plate(frame,.047,.041,.01,.241,rubber,i*1.089,y,.011)
for(let [x,y] of [[-1.114,.44],[1.114,.72],[1.114,.15]])plate(frame,.052,.411,.025,.093,x<0?blue:rim,x,y,0)
for(let i=-5;i<=5;i++){let a=plate(frame,i?.046:.36,.028,.013,i?.046:.085,ink,i?Math.sign(i)*(.29+Math.abs(i)*.094):0,-2.28,0)}
block(frame,0,-2.296,0,.249,.009,.023,tin)
plate(heat,1.83,3.6,.18,.007,black,0,.049,-.12)
plate(heat,.755,2.618,.167,.011,copper,-.352,.461,-.13)
plate(heat,.725,2.591,.151,.003,film,-.352,.461,-.138)
plate(heat,.643,.634,.076,.009,copper,.371,1.369,-.131)
plate(screen,2.19,4.54,.36,.03,ink,0,0,-.175)
rimRect(screen,2.16,4.5,.34,.034,.008,0,0,-.154,rubber)
plate(screen,2.084,4.38,.29,.004,poly,0,0,-.158)
disk(screen,.172,.012,ink,0,-1.31,-.15);ring(screen,.129,.004,gold,0,-1.31,-.141)
plate(screen,.223,.533,.036,.008,film,0,-.895,-.151)

decal(cover,.56,.48,0,.04,.176,false,k=>{k.scale(.002,.002);k.fillStyle='#182544';k.fill(new Path2D('M140 20 260 220H213L194 188H109L128 156H175L140 98Z'));k.fillStyle='#2855ff';k.fill(new Path2D('M20 220 140 20 163.5 59 67 220Z'))})
decal(cover,1.1,.25,0,-1.78,.176,false,k=>{k.fillStyle='#1e2c46';k.textAlign='center';k.font='bold .095px Arial';k.fillText('O R B I T    /    0 1',.55,.15)})
decal(screen,2.08,4.42,0,0,-.192,true,(k,w,h)=>{
 k.fillStyle='#07163d';k.fillRect(0,0,w,h)
 for(let i=0;i<8;i++){let x=i%2?2.2:-.15,y=1.4+i*.44,g=k.createRadialGradient(x,y,0,x,y,1.8);g.addColorStop(0,'#041137');g.addColorStop(.78,'#1643e7');g.addColorStop(.98,'#67caff');g.addColorStop(1,'#bcdcff');k.fillStyle=g;k.beginPath();k.arc(x,y,1.8,0,7);k.fill()}
 k.fillStyle='white';k.textAlign='center';k.font='.48px Arial';k.fillText('09:41',1.04,.99);k.font='bold .079px Arial';k.fillText('A C R O W I S E',1.04,1.21);k.fillRect(.72,4.3,.64,.022)
},.305)
disk(screen,.052,.01,ink,0,2.085,-.196)

// Edge plating, jacks and spring contacts.
for(let i=0;i<10;i++)block(lower,(i-4.5)*.022,-2.217,.019,.011,.016,.024,gold)
for(let i of [-1,1]){
 block(lower,.145*i,-2.093,.063,.046,.236,.009,tin)
 for(let j=0;j<4;j++)block(lower,.386+j*.081,-2.052+i*.021,-.094,.051,.03,.009,gold)
}
rimRect(lower,.32,.255,.03,.017,.02,0,-2.077,.068,tin)
block(lower,0,-2.079,.067,.277,.211,.016,black)
for(let j=0;j<10;j++)block(lower,(j-4.5)*.023,-2.073,.08,.013,.117,.008,gold)
for(let j=0;j<3;j++)block(upper,-.343+j*.122,2.107,-.082,.066,.074,.007,gold)
for(let x of [-.52,.115]){
 plate(board,.52,.507,.049,.003,rim,x,1.625,-.051)
 for(let i=0;i<12;i++)block(board,x+(i-5.5)*.034,1.319,-.05,.021,.033,.005,gold)
}
for(let x of [-.905,.904]){
 block(shield,x,1.43,.041,.051,1.105,.013,tin)
 block(shield,x,.95,.041,.078,.163,.014,tin)
 block(shield,x*.88,-1.754,.04,.245,.067,.011,silver)
}
for(let x of [-.205,.205])block(shield,x,-2.055,.043,.091,.191,.012,tin)
block(shield,.885,1.52,.036,.156,.333,.012,tin)
for(let j=0;j<8;j++)block(shield,-.69+.088*j,1.232,.032,.043,.007,.001,ink)
mark(shield,.31,1.102,.032,.546,.06,'ACROWISE   /   EMI','#333233')
for(let i=0;i<7;i++)block(heat,-.35+i*.072-.215,.39,-.141,.009,2.12,.002,copper)
for(let i=0;i<9;i++)block(screen,(i-4)*.021,-.665,-.145,.011,.046,.004,gold)

for(let item of shield.children)if(item.position.y< -1.2)item.position.z+=.067;
const wireMat=new T.MeshBasicMaterial({color:0x66baff,wireframe:true})

function light(color,power,x,y,z){const l=new T.DirectionalLight(color,power);l.position.set(x,y,z);scene.add(l)}
light(0xfff5ec,2.4,-4,6,4);light(0xffe6cb,1.46,4,-1,3);light(0x99caff,2.7,5,2,-2);light(0x7795c9,1.05,-2,-4,1);scene.add(new T.HemisphereLight(0xcadfff,0x728fcf,.55));
const dust=new T.BufferGeometry(),coords=[];for(let i=0;i<440;i++)coords.push(Math.random()*24-12,Math.random()*14-7,-1-Math.random()*6);
dust.setAttribute('position',new T.Float32BufferAttribute(coords,3));const sky=new T.Points(dust,new T.PointsMaterial({size:.022,color:0xd7efff,transparent:true,opacity:.55}));scene.add(sky);
const petals=new T.InstancedMesh(new T.SphereGeometry(.035,8,6),new T.MeshBasicMaterial({color:0xffdfed}),75);petals.frustumCulled=false;scene.add(petals);

let pick=-1,zoom=1,macro=false
// Visible assemblies use ORBIT-08.blend coordinates relative to the motherboard.
const asset=window.ORBIT_PARTS
if(asset){
 for(const id of [1,2,4,5])layers[id].clear()
 const materials={}
 for(const [name,[rgb,metalness,roughness,coat]] of Object.entries(asset.materials)){
 let m=new T.MeshStandardMaterial({color:new T.Color(...rgb).multiplyScalar(name==="Epoxy EMC"||name==="Graphite"?.66:1),metalness,roughness})
 if(name==='Optical AR')m=new T.MeshPhysicalMaterial({color:0x18213f,metalness:.76,roughness:.08,clearcoat:.84,iridescence:.61,iridescenceIOR:1.43,transparent:true,opacity:.74})
 if(name==='Enamel winding'||name==='Au plating')m.envMapIntensity=1.20
 if(name==='Solder mask'){m.roughness=.51;m.color.setRGB(.004,.035,.031)}
 if(name==='Optical AR')m.color.setRGB(.002,.009,.024)
 if(name==='Graphite'||name==='Epoxy EMC')m.roughness=.57
 materials[name]=m
 }
 const unpack=(s,type)=>{let b=atob(s),d=new Uint8Array(b.length);for(let i=0;i<b.length;i++)d[i]=b.charCodeAt(i);return new type(d.buffer)}
 const batches=new Map()
 for(let [id,name,k,p,t,inst] of asset.meshes){
 let arr=unpack(p,Int16Array),index=unpack(t,Uint16Array),key=id+':'+name
 let batch=batches.get(key)
 if(!batch){batch={id,name,vc:0,ic:0,rows:[]};batches.set(key,batch)}
 batch.rows.push({arr,index,inst,k});batch.vc+=arr.length/2*inst.length;batch.ic+=index.length*inst.length
 }
 let M=new T.Matrix4(),N=new T.Matrix3(),v=new T.Vector3()
 for(let {id,name,vc,ic,rows} of batches.values()){
 let pos=new Float32Array(vc),nor=new Float32Array(vc),ind=vc>196605?new Uint32Array(ic):new Uint16Array(ic),u=0,q=0
 for(let {arr,index,inst,k} of rows)for(let matrix of inst){
 M.fromArray(matrix);N.getNormalMatrix(M)
 for(let j=0;j<index.length;j++)ind[q++]=index[j]+u/3
 for(let j=0;j<arr.length;j+=6){
 v.fromArray(arr,j).multiplyScalar(1/k).applyMatrix4(M).toArray(pos,u)
 v.fromArray(arr,j+3).applyMatrix3(N).normalize().toArray(nor,u);u+=3
 }}
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('normal',new T.BufferAttribute(nor,3));geo.setIndex(new T.BufferAttribute(ind,1))
 const mesh=new T.Mesh(geo,materials[name]);mesh.name=name;layers[id].add(mesh)
 }
 for(let o of shield.children)if(o.position.y>0)o.position.z+=.014
 for(let o of battery.children)o.position.z-=.011
 // Continue the two flexes below the cropped cover shot.
 for(let x of [-.387,.387]){
 plate(flex,.362,1.74,.018,.011,rubber,x,-.818,.022)
 for(let i=0;i<12;i++)block(flex,x-.15+i*.027,-.818,.028,.009,1.69,.001,black)
 plate(flex,.414,.091,.02,.019,rim,x,-1.68,.035)
 for(let i=0;i<20;i++)block(flex,x-.17+i*.018,-1.68,.047,.01,.059,.006,gold)
 }
}


const sizes=layers.map(g=>{let b=new T.Box3().setFromObject(g);return [b.getCenter(new T.Vector3()),b.getSize(new T.Vector3())]})
for(let g of layers){
 const groups=new Map()
 for(let o of g.children)if(o.geometry===boxGeo){if(!groups.has(o.material))groups.set(o.material,[]);groups.get(o.material).push(o)}
 for(let [m,list] of groups){let set=new T.InstancedMesh(boxGeo,m,list.length);list.forEach((o,i)=>{o.updateMatrix();set.setMatrixAt(i,o.matrix);g.remove(o)});g.add(set)}
}
const temp=new T.Object3D(),mats=new Map();body.traverse(o=>{if(o.material)mats.set(o,o.material)});
let ax=.15,ay=-.54,target=0,spread=0,time=0,slide=0,focus=false,paused=matchMedia('(prefers-reduced-motion:reduce)').matches,active=true,drag=false,x,y,prev=0;
const keySun=scene.children.find(o=>o.isDirectionalLight)
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap
keySun.castShadow=true;keySun.shadow.mapSize.set(1536,1536)
Object.assign(keySun.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.1,far:19})
keySun.shadow.bias=-.00022;keySun.shadow.normalBias=.002
body.traverse(o=>{if(o.isMesh&&!o.material.transparent){o.castShadow=true;o.receiveShadow=true}})
const stripLight=new T.PointLight(0xd2eeff,0,5,2)
scene.add(stripLight)
function draw(){
 const detailed=pick===-3||pick===-2||pick>=0||spread>.01
 scene.environmentIntensity=detailed?.44:.92
 keySun.intensity=detailed?2.15:2.55
 gl.shadowMap.autoUpdate=detailed;keySun.castShadow=detailed
 stripLight.intensity=slide===0?(pick===-3?4.25:1.32):0
 stripLight.position.set(.42+Math.sin(time*.72)*2.2,1.72,2.36)
 const mobile=c.clientWidth<=740,ratio=cam.aspect;
 rig.visible=sky.visible=slide===0;petals.visible=slide===1;
 let size=focus?Math.min(1.02,ratio*1.08):mobile?Math.min(.57,ratio*1.04):Math.min(1.02,ratio*.60);
 if(focus)size=Math.min(.99,ratio*1.35)/(1+spread*(Math.max(.24,1.24/ratio-.88)));else size*=1-.09*Math.abs(Math.sin(ax-.15));rig.scale.setScalar(size);rig.position.set(focus||mobile?0:ratio*1.22,(!focus&&mobile?1.01:-.02)+.068*Math.sin(time*1.5),0);
 body.rotation.set(ax+.04*Math.sin(time*.79),ay+spread*(-.49)+.12*Math.sin(time*.59),(pick===-1?-.22:-.035)+.045*Math.sin(time*.96));
 parts.forEach(([obj,v])=>obj.position.copy(v).multiplyScalar(spread));
 
 sky.visible=false
 body.position.set(0,0,0)
 if(slide===0){
 layers.forEach((g,i)=>g.visible=pick===-1||((pick===-2||pick===-3)&&i!==0&&i!==3)||pick===i)
 if(pick>=0){const [ctr,s]=sizes[pick];body.position.copy(ctr).negate().applyQuaternion(body.quaternion)
 rig.scale.setScalar(Math.min(4.37/s.y,4.33*ratio/s.x,3.45)*zoom)}
 else if(spread>0){rig.scale.setScalar(size*(1-spread*.25)*zoom)}
 else rig.scale.multiplyScalar(zoom)
 if(pick===-3){
 const f=time*.6, pan=Math.sin(f)*.5+.5, hold=pan*pan*(3-2*pan)
 body.rotation.set(ax+.065*Math.cos(f),ay+.1*Math.sin(f),-.98+.08*Math.sin(f))
 body.position.set(-.06*hold,-1.02-.27*hold,-.04).applyQuaternion(body.quaternion)
 rig.position.set(0,0,0);rig.scale.setScalar(Math.min(3.6,ratio*2.6)*Math.min(1.65,zoom)*(.94+.1*hold))
}
if(macro){body.rotation.set(-.42,.17,-.98);body.position.set(0,-1.04,0).applyQuaternion(body.quaternion);rig.scale.setScalar(3.73);rig.position.set(.12,.05,0)}
 }
 if(slide===1){for(let i=0;i<75;i++){let a=i*334.23,t=time*(.22+.12*Math.sin(a));temp.position.set(7*ratio*Math.sin(a)+.47*Math.sin(t+a),(4-((t+i*1.352)%8)),3*Math.cos(a));temp.scale.set(.46,.96,.12);temp.rotation.set(a+t*2,a+t,t+a);temp.updateMatrix();petals.setMatrixAt(i,temp.matrix)}petals.instanceMatrix.needsUpdate=true}
 gl.render(scene,cam)
}
function resize(){gl.setPixelRatio(Math.min(devicePixelRatio,1.7));gl.setSize(c.clientWidth,c.clientHeight,false);cam.aspect=c.clientWidth/c.clientHeight;cam.updateProjectionMatrix();draw()}
new ResizeObserver(resize).observe(c);new IntersectionObserver(([e])=>active=e.isIntersecting).observe(c);
c.onpointerdown=e=>{if(slide)return;c.setPointerCapture(e.pointerId);drag=true;x=e.clientX;y=e.clientY};c.onpointermove=e=>{if(!drag)return;ay+=(e.clientX-x)*.009;ax+=(e.clientY-y)*.009;x=e.clientX;y=e.clientY;draw()};c.onlostpointercapture=()=>drag=false;
c.onkeydown=e=>{if(!slide&&e.key.startsWith('Arrow')){e.preventDefault();ax+=({ArrowUp:-.2,ArrowDown:.2}[e.key]||0);ay+=({ArrowLeft:-.2,ArrowRight:.2}[e.key]||0);draw()}};
function loop(ms){if(ms-prev>31&&active&&slide<2&&!document.querySelector('dialog').open){if(!paused&&!drag)time+=Math.min(.05,(ms-prev)/1000);if(!paused&& !drag||Math.abs(target-spread)>.001){spread+=(target-spread)*.15;draw()}prev=ms}requestAnimationFrame(loop)}
resize();loop(0);
return {names,macro(){pick=-2;macro=true;
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;
let key=new T.DirectionalLight(0xffe2b6,3.25);key.position.set(-4,4,3);key.castShadow=true;Object.assign(key.shadow.camera,{left:-6,right:6,bottom:-6,top:6,near:.1,far:22});key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.00017;key.shadow.normalBias=.008;scene.children.forEach(o=>{if(o.isLight)o.intensity*=.36});scene.add(key);body.traverse(o=>{if(o.isMesh){o.castShadow=!o.material.transparent;o.receiveShadow=true}});scene.environmentIntensity=.61;draw()},pick(i){pick=i;spread=target=0;zoom=1;ay=i===-3?.17:i===11||i===10?Math.PI-.24:-.17;ax=i===-3?-.47:.08;draw()},zoom(v){zoom=v;draw()},mode(i){mats.forEach((m,o)=>o.material=i===2?wireMat:i===1?grey:m);draw()},flip(){ay+=Math.PI;draw()},get paused(){return paused},pause(){paused=!paused;if(paused){spread=target;draw()}},select(n){slide=n;draw()},focus(v){focus=v;draw()},paint(i){shell.color.set([0xdee9f5,0x1441dd,0xff4b0c][i]);draw()},explode(v){pick=-1;zoom=1;target=v?1:0;if(paused)spread=target;draw()},wire(v){mats.forEach((m,o)=>o.material=v?wireMat:m);draw()},reset(){pick=-1;zoom=1;ay=-.54;ax=.15;spread=target=0;draw()}}
}



