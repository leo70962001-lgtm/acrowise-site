const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
let zh=false,filter='All';
const summerBook={title:'Summer Festival',medium:'2D',layout:'expressions',images:['berry','honey','yoru','yukino'].map(n=>'../game/tools/sweet-bomb-11/wardrobe/v2/'+n+'-outfit-yukata.png'),ja:'『SWEET BOMB』の浴衣デザイン。4人の髪色に合わせ、浴衣の柄と帯の配色を変えました。',tw:'《SWEET BOMB》浴衣設計。四位角色各有一套花紋與配色，腰帶也隨髮色變化。'}
const works=[
[thumb(summerBook.images[0]),summerBook.title,'Character','2D',summerBook.ja,summerBook.tw],
['work12.png','MyVket — 五色屋「払暁」','World','HIKKY','和室のルームモデルを制作しました。','和室空間模型製作。'],
['sphinx.png','Sphinx','Character','Design study','クリーチャーの正面・側面と装飾、表面素材の設定。','生物正面、側面、裝飾與表面材質設定。'],
[thumb(berryBook.images[0]),berryBook.title,'Character','2D',berryBook.ja,berryBook.tw],
['work11.png','MyVket — Trick or Treat','World','HIKKY','ハロウィンをテーマにしたルームモデルを制作しました。','萬聖節主題房間建模。'],
['work13.png','Virtual Market 2023 Summer','World','HIKKY','企業ブース内のアバターと背景モデルの制作に参加しました。','參與企業展位內的角色與背景模型製作。'],
['work2.jpg','Aviate','Props','VRChat','VRChat用サングラス。','VRChat 太陽眼鏡配件。','5967679'],
['../game/img/stand-yoru.webp','Yoru','Character','Design study','『SWEET BOMB』のヨル。銀のトレイにティーセットを載せた立ち絵。','《SWEET BOMB》角色立繪。Yoru 端著銀色托盤，準備為客人上茶。'],
['sky-parcel.webp','Sky Parcel — Air Mail','World','Background art','『Sky Parcel』の背景美術。昼の浮島を飛ぶ猫と、夕暮れの港を見下ろすウサギ。','《天空郵局》機台背景原畫。飛行貓掠過晴空下的浮島，兔子搭著飛船俯瞰黃昏的港灣。'],
['work5.jpg','Classroom Set','Props','VRChat','教室の机と椅子、小物の3Dモデル。','教室桌椅與小物模型。','5507684'],
['gate.jpg','Gate','World','Environment design','門と城壁の正面図と平面図。','城門與圍牆正面及平面設計圖。'],
['work6.jpg','Drum Set','Props','VRChat','VRChat向けのドラムセット。','VRChat 爵士鼓組模型。','5506991']];
works.push(['berry-cg.webp','SWEET BOMB','Game','Indie','自主開発のドット絵ブラウザゲーム。','獨立開發的像素網頁遊戲。'])
works.push(['aw-pair.webp','ORBIT 01','Film','ACROWISE'])
works.push(
 ['print-tiger.webp','Tiger in Bloom','Graphic','Postcard','花の房と提灯の下に座る虎。赤と金でまとめた年賀状。','老虎坐在花串與燈籠下，紅底和金色花瓣呼應新年賀詞。'],
 ['print-dragon.webp','Lucky Dragon','Graphic','Postcard','数字の曲線に龍の尾を重ねた年賀状。','讓龍尾沿著數字轉彎，把年份融進賀卡插畫。'],
 ['print-bells.webp','Christmas Bells','Graphic','Postcard','リボンからベル、ケーキへと視線をつなぐクリスマスカード。','從緞帶、金鈴到蛋糕，沿著直式卡片安排聖誕節圖案。'],
 ['print-vet.webp','Pet Clinic','Graphic','Identity','動物病院の名刺から、動物たちを描いたシンボルを抜粋。','動物醫院名片的識別細節，以貓、兔子與狗圍繞醫療符號。'])
const editionMap=new Map([[thumb(summerBook.images[0]),summerBook],['gate.jpg',gateEdition],[thumb(berryBook.images[0]),berryBook]])
for(const book of editions){
 const cover=thumb(book.images[0])
 works.push([cover,book.title,book.cat,book.medium,book.ja,book.tw])
 editionMap.set(cover,book)
}
works.push([thumb(studies.images[0]),studies.title,'Studies','3D'])
const classroomWorld=works.push(['classroom-x.jpg','ClassRoom','VRChat','3D',
 '放課後の教室。帰ろうとしても、同じ場所に戻ってしまう。古い本を開くと、窓の外はもう夜。懐中電灯を手に、教室を探索しよう。',
 '午後，你在空無一人的教室醒來。每次推門離開，都會回到原地。翻開一本舊書，窗外已是深夜。拿起手電筒，找找教室裡藏著什麼。',
 'https://vrchat.com/home/world/wrld_fd1fcdfe-54d2-4255-adc8-9101d2154f1c/info'])-1
const dialog=$('dialog'),content=$('#content');
function show(html){
 content.innerHTML=html
 const close=$('#close')
 if(content.querySelector('video'))labelFilmExit(close)
 else{close.classList.remove('filmExit');close.textContent='×';close.setAttribute('aria-label','Close')}
 dialog.showModal();dialog.scrollTop=0
}

const hero=$('#hero'),canvas=$('#drone');
let scene=null,index=0,focus=false;

const slides=[
['ACROWISE　/　3D LAB','ORBIT 01','コンセプトスマートフォンを回転・分解。','旋轉與拆解原創概念手機。','3Dで見る','探索 3D'],
['CHARACTER DESIGN',summerBook.title,summerBook.ja,summerBook.tw,'作品を見る','查看作品'],
['WORLD MODELING','五色屋「払暁」','株式会社HIKKY ｜ MyVket ルームモデル制作','HIKKY ｜ MyVket 房間模型製作','作品を見る','查看作品']];
function select(n){
 index=(n+3)%3;hero.dataset.slide=index;scene?.select(index);
 canvas.tabIndex=index===0&&scene?0:-1;canvas.setAttribute('aria-hidden',String(canvas.tabIndex===-1));let [tag,title,jp,tw,act,act2]=slides[index];
 $('.tag').textContent=tag;$('.caption h2').textContent=title;$('.caption p').textContent=zh?tw:jp;
 $('#view').textContent=index===0&&!scene?(zh?'查看作品集':'作品一覧へ'):zh?act2:act;
 if(!scene&&!index)$('.caption p').textContent=zh?'原創概念手機設計。':'オリジナルのスマートフォン。';
 $('.counter b').textContent='0'+(index+1);$('.counter i').style.transform='translateX('+index*100+'%)';
 $('.hint').hidden=!scene||index===2;$('.hint span').textContent=index?'':zh?'拖曳旋轉':'ドラッグで回転';
 $('#wire').textContent=zh?'網格':'グリッド';$('#explode').textContent=zh?'拆解':'分解';$('#reset').textContent=zh?'重設':'リセット';
 $('#pause').textContent=scene?.paused?'▶':'Ⅱ';$('#pause').setAttribute('aria-label',scene?.paused?'Play':'Pause')
}
function reset(){scene?.reset();scene?.wire(false);scene?.paint(0);$('#wire').setAttribute('aria-pressed','false');$('#explode').setAttribute('aria-pressed','false');all('#finishes button').forEach((b,i)=>b.setAttribute('aria-pressed',!i))}
function inspect(v){focus=v;hero.classList.toggle('focus',v);$('.panel').hidden=!v;scene?.focus(v);if(v){canvas.focus({preventScroll:true});hero.scrollIntoView()}else{reset();$('#view').focus({preventScroll:true})}}
$('#prev').onclick=()=>select(index-1);$('#next').onclick=()=>select(index+1);
$('#pause').onclick=()=>{scene.pause();select(index)}
$('#view').onclick=()=>index?detail(works[index-1]):scene?inspect(true):location.hash='works';
$('#exit').onclick=()=>inspect(false);$('#reset').onclick=reset;
for(let action of ['wire','explode']){let b=$('#'+action);b.onclick=()=>{let on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);scene[action](on)}}
all('#finishes button').forEach((b,i)=>b.onclick=()=>{scene.paint(i);all('#finishes button').forEach(x=>x.setAttribute('aria-pressed',x===b))})
const tabs={Selected:['厳選','精選'],All:['すべて','全部'],'2D':['2D','2D'],'3D':['3D','3D'],Client:['制作実績','實績']};
const models=new Set(['aw-pair.webp','work12.png','work11.png','work13.png','work2.jpg','work5.jpg','work6.jpg']);
const media=w=>models.has(w[0])||w[3]==='3D'?'3D':'2D';
const matches=(w,key)=>key==='Selected'?[23,26,18,0,1].includes(works.indexOf(w)):key==='All'||media(w)===key||(key==='Client'&&w[3]==='HIKKY')||key===w[2];
function label(w){
 const [img,,cat,credit]=w;
 if(cat==='VRChat')return '3D　/　VRChat World'
 if(credit==='3D')return '3D　/　'+(zh?'模型製作':'モデリング');if(credit==='2D')return '2D　/　'+(zh?'插畫與設定':'イラスト・設定');if(cat==='Graphic')return '2D　/　'+(credit==='Identity'?(zh?'名片識別':'名刺デザイン'):(zh?'賀卡插畫':'ポストカード'));if(cat==='Film')return '3D　/　CG FILM + WEBGL';if(cat==='Game')return zh?'2D　/　獨立開發':'2D　/　自主開発';const kind=credit==='HIKKY'?(img==='work13.png'?['アバター・背景','角色與場景']:['ルームモデル','空間建模']):cat==='Props'?['自社商品','自有商品']:cat==='Character'?['キャラクター設定','角色設定']:img==='gate.jpg'?['建築設定','建築設定']:['背景美術','背景美術'];
 return [media(w),kind[+zh],credit==='HIKKY'?'HIKKY':w[6]?'VRChat':''].filter(Boolean).join('　/　')
}
function applyFilter(key){
 filter=key;
 for(let b of all('.filters button')){
  const id=b.dataset.key;
  b.setAttribute('aria-pressed',id===key);
  b.textContent=tabs[id][+zh]
 }
 let link=document.querySelector('#artLink')
 if(!link){link=document.createElement('a');link.id='artLink';$('#grid').before(link)}
 link.hidden=key!=='3D';link.href=zh?'3d-zh.html':'3d.html';link.textContent=zh?'探索 3D 作品專頁　↗':'3D 作品の特集を見る　↗'
 render()
}
for(let key of Object.keys(tabs)){
 let b=document.createElement('button');b.dataset.key=key;b.setAttribute('aria-controls','grid');b.onclick=()=>applyFilter(key);$('.filters').append(b)
}
function detail(item){let [img,title,cat,credit,jp,tw,id]=item;
if(cat==='VRChat'){
 show(`<img src="assets/${img}" alt="${title}"><article class="vrcInfo"><h3>${title}</h3><p>${label(item)}　/　${zh?'世界作者':'作者'}　柊莉hiiri</p><p>${zh?tw:jp}</p><a href="${id}" target="_blank" rel="noopener">${zh?'在 VRChat 開啟世界':'VRChat でワールドを開く'}　↗</a><a href="https://x.com/ACRO_WISE/status/1853756646838993177" target="_blank" rel="noopener">${zh?'X 原文':'X の投稿'}　↗</a></article>`)
 return
}
if(cat==='Studies'){browseEdition(studies);return}
if(editionMap.has(img)){browseEdition(editionMap.get(img));return}
if(cat==='Film'){location.href=zh?'3d-zh.html':'3d.html';return}
if(cat==='Game'){location.hash='indie';$('#indie').scrollIntoView();return}
if(cat==='Graphic'){
 show('<div class="printView"><img alt="'+title+'" src="assets/'+img+'"></div><article><h3>'+title+'</h3><p>'+label(item)+'<br>'+(zh?tw:jp)+'</p><a target="_blank" rel="noopener" href="assets/'+img+'">'+(zh?'放大作品':'拡大表示')+'　↗</a></article>')
 return
}
let url=cat==='Game'?'game/tools/sweet-bomb-11/play.html':id?'https://acrowisejapan.booth.pm/items/'+id:credit==='HIKKY'?'https://acro-wise.com/works/':'assets/'+img;
show('<img src="assets/'+img+'" alt="'+title+'"><article><h3>'+title+'</h3><p>'+label(item)+'<br>'+(zh?tw:jp)+'</p><a target="_blank" rel="noopener" href="'+url+'">'+(cat==='Game'?(zh?'立即試玩開發版':'開発版を遊ぶ'):id?'BOOTH':credit==='HIKKY'?'ACROWISE Works':zh?'查看原圖':'原寸で見る')+' ↗</a></article>')
}
const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(entry.isIntersecting){entry.target.classList.remove('wait');reveal.unobserve(entry.target)}
}),{rootMargin:'50px'});
function loadCard(card){
 for(const image of card.querySelectorAll('img[data-src]')){
  image.src=image.dataset.src
  delete image.dataset.src
 }
 nearGrid.unobserve(card)
}
const nearGrid=new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting)loadCard(entry.target)
},{rootMargin:'420px 0px'})
function render(){
 nearGrid.disconnect()
 reveal.disconnect();
 $('#grid').replaceChildren();
 for(const i of [23,26,classroomWorld,21,13,18,19,0,1,20,4,5,12,14,15,16,3,2,7,8,17,10,6,9,11,22,24,25]){const item=works[i];const [img,title,cat,credit]=item;
 if(cat==='Graphic'||!matches(item,filter))continue;
 const btn=document.createElement('button');btn.className='card';btn.dataset.cat=cat;
 btn.innerHTML='<span class="frame '+cat+(img==='gate.jpg'?' sheet':'')+'"><img loading="lazy" src="assets/'+img+'" alt=""></span><strong>'+title+'</strong><small>'+label(item)+'</small>';
 if(editionMap.has(img)){
 const book=editionMap.get(img)
 btn.classList.add('edition')
 if(book.images.length>1)btn.querySelector('strong').insertAdjacentHTML('beforeend','<em> [ 0'+book.images.length+' ]</em>')
}
if(i===26)featurePanel(btn,'studies')
 else if(editionMap.get(img)?.layout)albumPanel(btn,editionMap.get(img))
 else if(editionMap.get(img)?.images.length>1)compose(btn,editionMap.get(img))
 if(filter==='Selected'&&i!==23){
  for(const image of btn.querySelectorAll('img')){
   image.dataset.src=image.getAttribute('src')
   image.removeAttribute('src')
  }
  btn.addEventListener('focus',()=>loadCard(btn),{once:true})
  nearGrid.observe(btn)
 }
 btn.onclick=()=>detail(item);$('#grid').append(btn)
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches){btn.classList.add('wait');reveal.observe(btn);btn.onfocus=()=>btn.classList.remove('wait')}
 }
 const heading=$('#works h1');
 heading.firstChild.textContent=({World:zh?'場景':'背景',Character:zh?'角色':'キャラクター',Props:zh?'道具':'小物'})[filter]||'Works';
 $('sup').textContent=$('#grid').childElementCount
}
const svc=[
['Character & Motion','キャラクターデザイン、3Dモデリング、リギング、モーション制作、Spineを使った2Dアニメーション。','角色設定、3D 建模、骨架綁定、動作製作與 Spine 2D 動畫。','Character'],
['Environment & VR','ゲームの背景美術や3D空間、バーチャルイベントのブース、MyVketのルームモデルを制作します。','遊戲場景美術、3D 空間、虛擬展場及 MyVket 房間模型。','World'],
['Props & Accessories','ゲームの小物や楽器、VRChat向けのアクセサリーを制作します。','遊戲道具、樂器及 VRChat 飾品建模。','Props'],
['Film & VFX','3DCG映像や広告映像のライティング、エフェクト、コンポジットに対応します。','3DCG 影片與廣告的燈光、特效及後期合成。',null]];
function services(){
let open=[...all('#list details')].map(x=>x.open);
$('#list').innerHTML=svc.map(([name,jp,tw,cat],i)=>'<details '+((open[i]??false)?'open':'')+'><summary>'+name+'</summary><p>'+(zh?tw:jp)+'</p><button>'+(cat?zh?'查看相關作品':'関連作品を見る':zh?'聯絡我們':'制作の相談')+'　↗</button></details>').join('');
all('#list details button').forEach((b,i)=>b.onclick=()=>{let cat=svc[i][3];if(cat){applyFilter(cat);$('#works').scrollIntoView()}else $('#contact').scrollIntoView()})
}

$('#lang').onclick=()=>{zh=!zh;document.documentElement.lang=zh?'zh-Hant':'ja';$('#lang').textContent=zh?'日本語':'繁中';all('[data-zh]').forEach(el=>{el.dataset.ja??=el.textContent;el.textContent=zh?el.dataset.zh:el.dataset.ja});services();applyFilter(filter);select(index);menu(false)}
$('#ident').onclick=()=>show('<video autoplay muted controls playsinline aria-label="ACROWISE ident" src="assets/ident.mp4"></video>')
$('#close').onclick=()=>dialog.close();dialog.onclose=()=>content.replaceChildren();dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
function menu(open){$('header').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').firstChild.textContent=open?'Close ':'Menu '}
$('#menu').onclick=()=>menu(!$('header').classList.contains('open'))
all('header a').forEach(a=>a.addEventListener('click',()=>{menu(false);if(focus)inspect(false)}))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open){menu(false);if(focus)inspect(false)}})


document.addEventListener('click',e=>{if(!e.target.closest('header'))menu(false)})
applyFilter('Selected');services();select(0);reset()
const query=new URLSearchParams(location.search)
if(query.get('lang')==='zh')$('#lang').click()
if(['2D','3D','All'].includes(query.get('type')))applyFilter(query.get('type'))

// Some embedded browsers reuse the tab for external links and rebuild the page on Back.
const contactLink=$('#contact>a')
contactLink.addEventListener('click',()=>{
 history.replaceState({...history.state,contactReturn:{filter,zh}},'')
})
// Clear the one-time marker after returning, including tab switches and cached pages.
function clearContactReturn(){
 if(!history.state?.contactReturn)return
 const {contactReturn,...rest}=history.state
 history.replaceState(rest,'')
}
addEventListener('pageshow',clearContactReturn)
addEventListener('focus',clearContactReturn)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)clearContactReturn()})
const savedContact=history.state?.contactReturn
if(savedContact && performance.getEntriesByType('navigation')[0]?.type==='back_forward'){
 if(savedContact.zh!==zh)$('#lang').click()
 if(savedContact.filter!==filter)applyFilter(savedContact.filter)
 requestAnimationFrame(()=>contactLink.scrollIntoView({block:'nearest',behavior:'instant'}))
}




const movie=$('.movie video'),clips=$('#clips'),labPanel=$('#labPanel')
$('#trailer').onclick=()=>{labelFilmExit(clips.querySelector('.dismiss'));clips.showModal();syncPreviews();movie.muted=false;playTab(0)}
clips.querySelector('.dismiss').onclick=()=>clips.close()
clips.onclick=e=>{if(e.target===clips)clips.close()}
clips.onclose=()=>{movie.pause();syncPreviews()}
const still=matchMedia('(prefers-reduced-motion: reduce)')
const previews=Array.from(all('#indie .teaser'),box=>{
const preview=box.querySelector('video'),togglePreview=box.querySelector('button')
let inView=false, wantsPlay=!still.matches
function previewLabel(){
 const paused=preview.paused
 togglePreview.textContent=paused?'▶':'Ⅱ'
 togglePreview.setAttribute('aria-label',zh?(paused?'播放精華':'暫停精華'):(paused?'ダイジェストを再生':'ダイジェストを一時停止'))
}
function syncPreview(){
 if(inView&&wantsPlay&&!document.hidden&&!clips.open){
  preview.play().catch(err=>{if(err.name!=='AbortError'){wantsPlay=false;previewLabel()}})
 }else preview.pause()
}
preview.onplay=preview.onpause=previewLabel
previewLabel()
$('#lang').addEventListener('click',previewLabel)
togglePreview.onclick=()=>{wantsPlay=preview.paused;syncPreview()}
still.addEventListener("change",()=>{wantsPlay=!still.matches;syncPreview()})
document.addEventListener('visibilitychange',syncPreview)
new IntersectionObserver(([entry])=>{
 inView=entry.intersectionRatio>=.25
 syncPreview()
},{threshold:.25}).observe(preview)
return syncPreview
})
function syncPreviews(){previews.forEach(sync=>sync())}
let started=false
function startLab(){
 if(started||!labPanel.open)return
 started=true
 prepareModel(hero,()=>{
  scene=buildStudio(THREE,canvas)
  select(index);reset()
 },()=>{hero.classList.add('static');select(index);$('#view').disabled=false})
 const fieldStage=$('#stage')
 fieldStage.classList.add('awBusy')
 Promise.all([loadModel(),scriptOnce('assets/cannon.js')]).then(()=>scriptOnce('field.js'))
 .catch(()=>fieldStage.classList.add('still')).finally(()=>fieldStage.classList.remove('awBusy'))
}
labPanel.addEventListener('toggle',startLab)
function revealLab(){
 if(['#labPanel','#hero','#stage'].includes(location.hash)){
  labPanel.open=true;startLab()
  $(location.hash).scrollIntoView()
 }
}
$('#projects a[href="#labPanel"]').addEventListener('click',()=>{labPanel.open=true})
addEventListener('hashchange',revealLab)
revealLab()
function playTab(i){
 const buttons=all('.movie button')
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 movie.pause();movie.controls=i!==3;movie.poster=i===0?'assets/maid-poster.webp':i===3?'assets/room.png':i===2?'game/tools/sweet-bomb-11/city13/input/city13-1-first.png':'assets/sweet.png'
 if(i===3){movie.removeAttribute('src');movie.load();return}
 movie.src=i===0?'assets/maid-trailer-'+(zh?'zh':'ja')+'.mp4':i===2?'game/tools/sweet-bomb-11/city13/cut1.mp4':'assets/sweet.mp4';movie.play().catch(()=>{})
}
all('.movie button').forEach((b,i)=>b.onclick=()=>playTab(i))
movie.onended=()=>{let m=movie.src.match(/cut([1-3])[.]mp4/);if(m){movie.src=movie.src.replace(m[0],'cut'+(+m[1]+1)+'.mp4');movie.play().catch(()=>{})}}

if(query.get('work')==='classroom'){
 applyFilter('3D')
 const card=$('#grid [data-cat=VRChat]')
 card.focus({preventScroll:true})
 card.scrollIntoView({block:'center',behavior:'instant'})
 detail(works[classroomWorld])
}
