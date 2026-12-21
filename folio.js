const editions=[
 ['Journey West','Character','2D','西遊記の一行を描いた集合絵から、旅の仲間の衣装と道具へ。','從西遊記一行人的群像，看到每位旅伴的服裝、武器和側面設定。','art0 art6 art7 art8'],
 ['Once Upon a Time','Character','2D','絵本の世界を一枚に収めたキービジュアルと登場人物の設定画。','從童話主視覺走進角色設定，細看王子、天鵝弓手和小紅帽。','art2 art3 art4 art5'],
 ['After Hours','World','2D','天井から見下ろした部屋。モニターの明かりを中心に家具を配置。','從天花板俯視房間，家具圍繞著螢幕的亮光展開。','art1'],
 ['Above the Clouds','Character','2D','雲の上に立つ姿と、虎に乗る武将の設定画。','雲上的直幅插畫，搭配騎虎武將的盔甲和武器設定。','art9 art10'],
 ['Ondine','Props','3D','海辺の光をイメージした VRChat 衣装。パステルとモノトーンの全5色。','VRChat 服裝設計，從柔和的海洋色系到黑白兩色，共五款配色。','ondine1 ondine2'],
 ['Kinotomi','Props','3D','蛇の曲線と「乙巳」の文字を対にした VRChat 用イヤリング。','VRChat 耳飾設計，以蛇形曲線搭配「乙巳」字樣。','kinotomi1 kinotomi2'],
 ['Pigeon','Character','3D','翼を広げた鳥の前面と背面。','展翼的鴿子，對照正面和背面的羽毛配置。','model5'],
 ['Blue Uniform','Character','3D','制服のシルエットを四方向から。','從四個角度觀察制服與髮型的輪廓。','model0']
].map(([title,cat,medium,ja,tw,ids])=>({title,cat,medium,ja,tw,images:ids.split(' ').map(n=>'folio/'+n+'.webp')}))
const kinotomi=editions.find(b=>b.title==='Kinotomi')
kinotomi.layout='diptych'
editions.find(b=>b.title==='Ondine').layout='diptych'
const berryBook={title:'Berry Expressions',medium:'2D',layout:'expressions',images:['cheer','wonder','cry','proud'].map(n=>'../game/img/ex-berry-'+n+'.webp'),ja:'『SWEET BOMB』のベリー。喜び、驚き、涙、得意げなポーズ。',tw:'《SWEET BOMB》主角 Berry 的四種表情，從歡呼、驚訝、落淚到得意。'}
const gateEdition={title:'Gate',medium:'2D',ja:'城門の正面と二方向の城壁。',tw:'城門正立面和兩側城牆的結構設計。',images:['gate.jpg','folio/wall1.webp','folio/wall2.webp']}
const studies={title:'CG Studies',medium:'3D',images:['azure.webp','daylight.webp','spear.webp'],ja:'車体の反射、窓辺の光、槍を構える一瞬。',tw:'車身的倒影、窗邊的日光，以及長槍出手的瞬間。'}
const thumb=f=>f.endsWith('-outfit-yukata.png')?'folio/'+f.split('/').pop().replace('-outfit-yukata.png','-summer-s.webp'):f.startsWith('../game/')?f:f.replace('.webp','-s.webp')
function browseEdition(book){
 const box=document.createElement('dialog'),zh=document.documentElement.lang==='zh-Hant'
 box.className='folioViewer'
 box.innerHTML='<div class="rail"><span></span><button aria-label="Close">[ × ]</button></div><a class="full" target="_blank" rel="noopener"><img></a><div class="legend"><div><strong></strong><p></p></div><div class="paging"><button aria-label="Previous image">[ ← ]</button><output aria-live="polite"></output><button aria-label="Next image">[ → ]</button></div></div>'
 const get=q=>box.querySelector(q),photo=get('img'),count=book.images.length
 if(count>1){
 const strip=document.createElement('div');strip.className='contactStrip'
 book.images.forEach((file,j)=>{
  const b=document.createElement('button')
  b.innerHTML='<img alt="'+book.title+' '+(j+1)+'" src="assets/'+thumb(file)+'">'
  b.onclick=()=>view(j);strip.append(b)
 })
 get('.full').after(strip)
}
 let i=0
 get('.rail span').textContent=book.medium+'　/　'+(book.medium==='3D'?'MODELING':'ILLUSTRATION')
 get('strong').textContent=book.title
 get('p').textContent=zh?book.tw:book.ja
 get('.full').title=zh?'放大作品':'拡大表示'
 function view(n){
  i=(n+count)%count
  photo.src=get('.full').href='assets/'+book.images[i]
  box.querySelectorAll('.contactStrip button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  photo.alt=book.title+' '+(i+1)
  get('output').textContent='0'+(i+1)+' / 0'+count
 }
 get('.rail button').onclick=()=>box.close()
 get('.paging').hidden=count<2
 get('.paging button').onclick=()=>view(i-1)
 get('.paging button:last-child').onclick=()=>view(i+1)
 box.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();view(i+(e.key==='ArrowRight'?1:-1))}}
 let x,y
 photo.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
 photo.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y)){if(e.cancelable)e.preventDefault();view(i+(dx>0?-1:1))}}
 box.onclick=e=>{if(e.target===box)box.close()}
 box.onclose=()=>box.remove()
 document.body.append(box);view(0);box.showModal()
}

function compose(btn,book){
 const target=btn.querySelector('.frame')
 target.classList.add('composite','views'+book.images.length)
 for(const file of book.images.slice(1)){
  const im=new Image();im.loading='lazy';im.alt='';im.src='assets/'+thumb(file);target.append(im)
 }
}
function albumPanel(btn,book){
 btn.classList.add('featurePanel',book.layout)
 const panel=document.createElement('span')
 panel.className='album'
 for(const file of book.images){
  const image=new Image()
  image.loading='lazy';image.alt='';image.src='assets/'+thumb(file)
  panel.append(image)
 }
 btn.querySelector('.frame')?.remove()
 btn.prepend(panel)
}
function featurePanel(btn,type){
 btn.classList.add('featurePanel',type)
 const labels=btn.querySelectorAll('strong,small')
 const pictures=studies.images.map(thumb)
 btn.replaceChildren()
 const panel=document.createElement('span')
 panel.className='triptych'
 panel.innerHTML=pictures.map(src=>'<span><img alt="" loading="lazy" src="assets/'+src+'"></span>').join('')
 btn.append(panel,...labels)
}
function labelFilmExit(button){
 const name=document.documentElement.lang==='zh-Hant'?'關閉影片':'閉じる'
 button.textContent=name
 button.setAttribute('aria-label',name)
 button.setAttribute('aria-keyshortcuts','Escape')
 button.classList.add('filmExit')
}
const host=document.querySelector('#modelIndex')
if(host){
 for(const book of [kinotomi,studies]){
 const btn=document.createElement('button')
 btn.innerHTML='<strong>'+book.title+'　↗</strong>'
 if(book.layout)albumPanel(btn,book)
 else featurePanel(btn,'studies')
 btn.onclick=()=>browseEdition(book)
 host.append(btn)
 }
}
