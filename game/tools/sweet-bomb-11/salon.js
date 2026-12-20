(()=>{
const {E}=window,still=matchMedia('(prefers-reduced-motion: reduce)');
const rows=(x,y,pic,pal)=>pic.split('/').forEach((r,j)=>[...r].forEach((c,i)=>{if(pal[c])E.rect(x+i,y+j,1,1,pal[c])}));
const sparkle=(x,y,col)=>{E.rect(x-1,y,3,1,col);E.rect(x,y-2,1,5,col);E.rect(x,y,1,1,'#fffde5')};
let paper;
E.paperGarden=(ctx,side,home)=>{
 const w=E.SW,x=side?0:-E.sideW,t=still.matches?0:E.frame;
 if(!paper){
  paper=document.createElement('canvas');paper.width=paper.height=128;
  const p=paper.getContext('2d');
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){
   p.drawImage(E.spr.bgTile,i*32,j*32);
   const a=i*32,b=j*32;
   p.fillStyle=(i+j)%2?'#f5b0c410':'#38213b19';p.fillRect(a,b,32,32);
   p.fillStyle='#ffcccd44';p.fillRect(a,b,1,1);p.fillRect(a+15,b+2,2,1);
   p.fillStyle='#ffedf232';p.fillRect(a+16,b+1,1,3);
  }
  const pal={k:'#784461',p:'#cc7492',h:'#f8c3ab',b:'#a45a80',m:'#ffda95'};
  for(const [x,y] of [[32,32],[96,96]])['kk.....kk','kpk...kpk','khpkmkphk','kppmpmppk','kbpkmkpbk','.kk...kk.'].forEach((r,j)=>[...r].forEach((c,i)=>{if(pal[c]){p.fillStyle=pal[c];p.fillRect(x+i-4,y+j-3,1,1)}}));
  for(let i=0;i<128;i+=32){p.fillStyle='#f6c4bf40';p.fillRect(i,63,1,3);p.fillRect(i-1,64,3,1)}
 }
 const dx=Math.floor(t/17)%128,dy=Math.floor(t/24)%128;
 for(let j=-dy;j<240;j+=128)for(let i=x+dx-128;i<x+w;i+=128)ctx.drawImage(paper,i,j);
 const g=ctx.createLinearGradient(0,0,0,240);
 g.addColorStop(0,home?'#ff94b752':'#fa98af52');g.addColorStop(.56,'#ae467426');g.addColorStop(1,home?'#351632da':'#43204273');
 E.rect(x,0,w,240,g);
 for(let i=0;i<19;i++){
  const a=(t+i*67)%203,xx=x+(i*139+31)%w,yy=218-(i*41+Math.floor(t/9))%158;
  if(a<36){ctx.save();ctx.globalAlpha=.72*Math.sin(a*Math.PI/36);sparkle(xx,yy,i%3?'#ffd7a4':'#fcbacc');ctx.restore()}
 }
};
E.trimRoom=(g,w,t)=>{
 const x=g.x0-4,y=g.wallY-4,h=g.floorY+g.h*16-y;
 E.rect(x+1,y+1,w+6,2,'#ac5e64');E.rect(x+2,y+1,w+4,1,'#ffde9a');
 for(let j=0;j<w;j+=6){E.rect(x+j+4,y+3,4,1,'#fff1cf');E.rect(x+j+5,y+4,2,1,'#ffd1ad')}
 for(const a of [x+1,x+w+5]){
  E.rect(a,y+2,2,h-1,'#c17163');E.rect(a,y+2,1,h-1,'#ffd495');
  for(const b of [y+2,y+h-1])rows(a-3,b-3,'..kkk../.khhhk./khppphk/khpmpbk/.kbpbk./..kkk..',{k:'#572d43',p:'#f46487',m:'#ffe682',h:'#ffdebe',b:'#bd3759'});
 }
 for(let i=0;i<5;i++){
  const a=still.matches?0:(t+37*i)%146;
  if(a>12&&a<38)sparkle(g.x0+7+(i*39)%(w-13),g.wallY+12-Math.floor(a/7),'#fff6bb');
 }
};
E.stageDust=(ctx,theme,x,y,w,h)=>{
 if(still.matches)return;
 const colors={classroom:'#ffdb86',garden:'#ffadbb',cafe:'#ffbb91',candy:'#fff3a6',snow:'#e1faff',jewel:'#9cf8f5',lab:'#9beaff',toy:'#ffd489'};
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
 for(let i=0;i<18;i++){
  const t=E.frame+53*i,xx=x+(71*i+Math.floor(t/15))%w,yy=y+(37*i+Math.floor(t/(theme==='snow'?5:11)))%h;
  ctx.globalAlpha=.23+.18*Math.sin(t/31);const c=colors[theme]||'#fff2d3';
  if(theme==='garden'){E.rect(xx,yy,2,1,c);E.rect(xx+1,yy-1,2,1,c)}
  else if(t%97<16)sparkle(xx,yy,c);else E.rect(xx,yy,1,1,c);
 }
 ctx.restore();
};
E.fuseFleck=(x,y,b)=>{if(still.matches)return;const t=b.anim%12;
 E.rect(x-1,y,3,1,'#ffe28a');E.rect(x,y-1,1,3,'#fff8c8');
 E.rect(x+1+Math.floor(t/4),y-Math.floor(t/3),1,1,b.timer<40?'#ff6436':'#ffc153')};
E.embers=(x,y,f,k)=>{
 if(still.matches||f.t>23)return;
 const a=f.t;
 if(a<7){const r=2+a;for(const sx of [-1,1])for(const sy of [-1,1])E.rect(x+7+sx*r,y+7+sy*(r>>1),2,1,'#fffbc7')}
 if(a>8&&k%2===0)sparkle(x+4+(k*3)%9,y+13-Math.floor(a/2),'#ffd470');
};
E.pointLeft=(x,y)=>rows(x,y,'.........kkk...../........khwhk..kk/......kkwwwwkkkrk/.kkkkkhwwwppwkrpk/kwwwwwwwwwwwwkmrk/kpppppwwwwppwkrpk/.kkkkkhwwwwwkkkrk/......kwwppwhk.kk/......kppwppk..../.......kkkkk.....',{k:'#552340',w:'#fffdf1',h:'#ffffff',p:'#ffc9c7',r:'#f25180',m:'#ffd472'});
})();
(()=>{
const {E}=window;
const ink='#54283f';
const box=(x,y,w,h,r,c,b='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+b+'" stroke-width=".7"/>';
const txt=(x,y,s,n=9,c=ink)=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" fill="'+c+'" text-anchor="middle" font-weight="800">'+s+'</text>';
const path=(d,c,b='none')=>'<path d="'+d+'" fill="'+c+'" stroke="'+b+'" stroke-width=".9"/>';
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const at=(x,y,z,s)=>'<g transform="translate('+x+' '+y+') scale('+z+')">'+s+'</g>';
const heart=c=>path('M0 4.8C-10-1-4-7 0-3C4-7 10-1 0 4.8Z',c,'#a73b5c')+dot(-2.4,-1.8,.95,'#fff4dd');
const icons=[
 box(-5,-5,10,11,1,'#f57991',ink)+box(-3,-4,7,8,1,'#fff8d5')+path('M-3-5V5M-6-2H-4M-6 2H-4','none',ink)+at(.6,0,.48,heart('#eb416a')),
 path('M3-5A5.5 5.5 0 1 0 6 2Q0 2 3-5Z','#ffcf64',ink)+path('M-4-6V-2M-6-4H-2','none','#7f6abd'),
 box(-5,-5,9,11,1,'#ed8463',ink)+path('M-3 5V-3H2V5','#823548')+path('M-1 0H6M3-3L6 0L3 3','none','#ffda6e'),
 path('M-2-5Q0-1 2-5L5-3L4 0L2-1L5 5Q0 7-5 5L-2-1L-4 0L-5-3Z','#ed729c',ink)+path('M-2 0H2M-4 4H4','none','#fff8da'),
 Array.from({length:6},(_,i)=>'<g transform="rotate('+i*60+')">'+dot(0,-3.4,2.5,'#9667ad')+dot(0,-3.4,1.7,'#e3abff')+'</g>').join('')+dot(0,0,2.3,'#ffe28f'),
 box(-4,-1,8,6,1,'#f8bf70',ink)+path('M-6 0L0-6L6 0Z','#e95171',ink)+box(-1.6,1,3.2,4,1,'#98515b')
];
const cache=new Map();
function svg(w,h,s){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w*4+'" height="'+h*4+'" viewBox="0 0 '+w+' '+h+'" style="font-family:Microsoft JhengHei,Meiryo,sans-serif" stroke-linejoin="round" stroke-linecap="round">'+s+'</svg>')}
function draw(id,key,x,y,w,h,render){
 let r=cache.get(id);if(!r||key!==r.key){r={key,url:svg(w,h,render())};cache.set(id,r)}
 E.art(id,r.url,x,y,w,h,[0,0,w,h,w,h]);
}
E.salonHUD=(k,b,ai,S,world,hover,decor,pw)=>{
 const left=-E.sideW,w=E.SW,p=pw+10,m=w-p,wide=w>360;
 E.rect(left,0,w,38,'#ffe8d4');
 const day=t('第 {n} 天',{n:S.day}),week=t(world.weekName);
 draw('ribbon-hud',[k,w,LANG,day,week,world.weather,world.hhmm,S.coins,ai.lv,ai.t,b.stamina,b.mood].join('/'),left,0,w,38,()=>{
 let a=box(1,1,w-2,36,4,'none','#a24b61')+box(3,2,pw+2,34,2,'none','#793547');
 const leftW=Math.floor(m*.61),right=p+leftW;
 a+=box(p,3,leftW-3,32,6,'#fffaf0','#efa7a1')+box(right,3,m-leftW-4,32,6,'#fff6e5','#efa7a1');
 const label=LANG==='en'?['Energy','Mood']:LANG==='ja'?['体力','気分']:['體力','心情'];
 const meter=(x,y,len,val,c)=>box(x,y,len,5,2.5,'#f0dae0','#b47b8b')+box(x+.4,y+.4,(len-.8)*Math.max(0,Math.min(1,val)),4.2,2,c)+box(x+1,y+.9,Math.max(0,(len-2)*val),1,1,'#ffffff70');
 for(let j=0;j<5;j++)a+=at(p+10+j*11,11,.9,heart(j<=ai.lv?'#ff5178':'#f3d8df'));
 a+=meter(p+63,8.6,leftW-73,ai.t,'#f66992');
 for(let j=0;j<2;j++){
 const x=p+5+j*(leftW-9)/2,y=25,sz=LANG==='en'?28:23;
 a+=txt(x+sz/2,y+3,label[j],LANG==='en'?7.7:9.3)+meter(x+sz,y-2.4,(leftW-9)/2-sz-4,(j?b.mood:b.stamina)/100,j?'#ffa74d':b.stamina<JOB_STAMINA?'#f95372':'#5fc794');
 }
 const ww=m-leftW-4,q=right+ww/2;
 a+=txt(q-ww*.12,14,week,9,'#bd335e')+txt(q+ww*.26,14,world.hhmm,9.6);
 a+=box(right+3,19,ww*.46,13,6,'#ffdae0')+txt(right+3+ww*.23,28.8,day,day.length>6?7.5:9,'#a02953');
 a+=dot(q+9,25.4,5,'#c77737')+dot(q+9,25,4,'#ffcc48')+path('M'+(q+9)+' 23v4','none','#fff3b8')+txt(q+ww*.305,28.6,S.coins,String(S.coins).length>5?7:9);
 const wx=right+10;let sky=dot(0,0,3.6,'#ffb328');
 for(let j=0;j<8;j++)sky+='<g transform="rotate('+j*45+')">'+box(-.6,-6,1.2,1.6,.5,'#eb9540')+'</g>';
 if(!['sun','petal'].includes(world.weather))sky=dot(-2.8,0,2.8,'#8ab7df')+dot(0,-2,3.6,'#8ab7df')+dot(3,0,2.8,'#8ab7df')+box(-3,0,6,3,1,'#8ab7df');
 if(world.weather==='rain')sky+=path('M-3 4l-1 2M1 4L0 6M5 4L4 6','none','#4a92cd');
 if(world.weather==='snow')sky+=dot(-3,5,1,'#80acce')+dot(2,5,1,'#80acce');
 if(world.weather==='storm')sky+=path('M0 1H3L0 7V4H-2Z','#f4a323');
 if(world.weather==='petal')sky+=at(3,2,.48,heart('#ff8493'));
 return a+at(wx,11,1,sky)+at(p-5,31,.92,heart('#ff5d85'));
 });
 if(decor)return;
 draw('ribbon-actions',LANG+hover,0,38,320,23,()=>{
 const labels={ja:['日記','休息','外出','衣装','設定','配置'],zh:['日記','休息','出門','衣櫃','系統','佈置'],en:['Diary','Rest','Go out','Closet','System','Decor']}[LANG];
 let a=box(0,0,320,22,0,'#713751');
 for(let i=0;i<6;i++){
 const x=2+i*53,on=i===hover,col=['#ffe1df','#deedff','#fff0cf','#ffe1ef','#ebe3ff','#dcf7e6'][i];
 a+=box(x,3,51,19,7,'#47213b')+box(x,1.5,51,18.6,7,on?'#d53264':col,on?'#ffda88':'#aa586f')+box(x+5,2.7,41,.8,.4,'#ffffffad')+at(x+9,10.8,.94,icons[i])+txt(x+32,14.1,labels[i],LANG==='en'?8.1:10.2,on?'#fff6dc':ink);
 if(on)a+=at(x+45,4,.56,heart('#ffcc62'));
 }
 return a;
 });
};
})();
