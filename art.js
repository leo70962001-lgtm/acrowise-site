const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s)
const items=[
['work12.png','五色屋「払暁」','MyVket 和室のルームモデル制作','MyVket 和室空間建模'],
['work11.png','Trick or Treat','MyVket ハロウィンルームのモデル制作','MyVket 萬聖節主題房間建模'],
['work13.png','Virtual Market 2023 Summer','企業ブースのアバター・背景モデル制作に参加','參與企業展位的角色與背景模型製作'],
['work2.jpg','Aviate','サングラス','太陽眼鏡配件','5967679'],
['work5.jpg','Classroom Set','教室の机・椅子と小物','教室桌椅與小物','5507684'],
['work6.jpg','Drum Set','ドラムセット','爵士鼓組','5506991']]
let zh=location.search.includes('lang=zh'),scene,split=false
function localize(){
 document.documentElement.lang=zh?'zh-Hant':'ja'
 $('#lang').textContent=zh?'日本語':'繁中'
 $('#back').href='index.html?type=3D'+(zh?'&lang=zh':'')+'#works'
 $('.logo').href=zh?'index.html?lang=zh':'index.html'
 all('[data-zh]').forEach(el=>{el.dataset.jp??=el.textContent;el.textContent=zh?el.dataset.zh:el.dataset.jp})
 $('#rooms').replaceChildren();$('#props').replaceChildren()
 for(let [img,title,jp,tw,id] of items){
 let b=document.createElement('button'),desc=(id?'VRChat':'HIKKY')+'　/　'+(zh?tw:jp)
 b.innerHTML='<img loading="lazy" alt="" src="assets/'+img+'"><strong>'+title+'　↗</strong><em>'+desc+'</em>'
 $(id?'#props':'#rooms').append(b)
 b.onclick=()=>{$('dialog img').src='assets/'+img;$('dialog img').alt=title;$('dialog h3').textContent=title;$('dialog p').textContent=desc;$('dialog a').textContent=id?'BOOTH ↗':'ACROWISE Works ↗';$('dialog a').href=id?'https://acrowisejapan.booth.pm/items/'+id:'https://acro-wise.com/works/';$('dialog').showModal()}
 }
 if(scene){let opts=[['全体','完整機身'],['内部構造','內部總覽'],...scene.names,['表紙のマクロ撮影','封面微距']];$('select').innerHTML=opts.map((a,i)=>'<option value="'+(i===0?-1:i===1?-2:i===14?-3:i-2)+'">'+(i>1&&i<14?String(i-1).padStart(2,'0')+'　':'')+a[+zh]+'</option>').join('');sync()}
 if(document.body.classList.contains("still"))$('.intro p').textContent=zh?'ORBIT 01 概念手機。此裝置目前顯示靜態預覽。':'コンセプトスマートフォンの静止画プレビューです。'
 state()
}
function state(){
 $('#split').setAttribute('aria-pressed',split);$('#split').textContent=split?(zh?'組合':'組立'):(zh?'拆解':'分解')
 $('#pause').textContent=scene?.paused?'▶':'Ⅱ';$('#pause').setAttribute('aria-label',scene?.paused?'Play':'Pause')
}
function mode(i){scene?.mode(i);all('#modes button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
$('#lang').onclick=()=>{zh=!zh;localize()}
$('#split').onclick=()=>{split=!split;scene.explode(split);state()}
$('#flip').onclick=()=>scene.flip()
$('#pause').onclick=()=>{scene.pause();state()}
$('#reset').onclick=()=>{split=false;scene.reset();mode(0);state()}
all('#modes button').forEach((b,i)=>b.onclick=()=>mode(i))
$('#close').onclick=()=>$('dialog').close()
$('dialog').onclick=e=>{if(e.target===$('dialog'))e.target.close()}

let part=-1
function sync(){
 $('select').value=part
 $('#notes').textContent=part===-3?(zh?'與封面共用鏡頭和電路板模型。拖曳改變角度，按暫停可定格。':'表紙と同じカメラと基板を使用。ドラッグで回転、一時停止で細部を確認できます。'):part>=0?scene.names[part][2+Number(zh)]:part===-2?(zh?'隱藏背蓋和屏蔽罩，查看鏡頭、基板與充電線圈。':'背面とシールドを外した状態です。'):split?(zh?'12 組零件展開。選擇上方清單查看各組細節。':'12 のパーツ群を展開。リストから個別に表示できます。'):(zh?'切換內部總覽，或按拆解展開所有模組。':'内部構造を選ぶか、分解を押してください。')
}
$('select').onchange=e=>{part=+e.target.value;split=false;scene.pick(part);$('input').value=1;state();sync()}
$('input').oninput=e=>scene.zoom(+e.target.value)
for(let key of ['#split','#reset'])$(key).addEventListener('click',()=>{part=-1;$('input').value=1;sync()})
$('#navBtn').onclick=()=>{$('nav').hidden=!$('nav').hidden;$('#navBtn').setAttribute('aria-expanded',!$('nav').hidden)}
$('nav').onclick=()=>$('#navBtn').click()
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('nav').hidden)$('#navBtn').click()})
$('#macroView').onclick=()=>{const el=$('select');el.value=part===-3?'-1':'-3';el.dispatchEvent(new Event('change'))}
mode(0);localize()

const lab=$('#lab')
const macroPage=location.pathname.endsWith('3d-macro.html')
let requested=false
function startLab(){
 if(requested)return
 requested=true
 prepareModel(lab,()=>{
  scene=buildStudio(THREE,$('#stage canvas'))
  scene.focus(true)
  localize()
  if(macroPage){part=-3;scene.pick(part);sync()}
 },()=>{document.body.classList.add('still');localize()})
}
const observer=new IntersectionObserver(entries=>{
 if(entries.some(e=>e.isIntersecting)){observer.disconnect();startLab()}
},{rootMargin:'700px'})
observer.observe(lab)
if(macroPage||location.hash==='#lab')startLab()
if(macroPage)lab.scrollIntoView()
document.querySelectorAll('a[href="#lab"]').forEach(a=>a.addEventListener('click',startLab))
