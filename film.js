(()=>{
const $=q=>document.querySelector(q),root=$('.cover'),preview=$('.reel'),fold=$('.fold'),play=$('.play'),freeze=$('.freeze'),pref=matchMedia('(prefers-reduced-motion:reduce)')
let v=preview,running=!pref.matches,visible=false,cinema,origin,hide
// Retain the last decoded frame over a permanent poster, even when the film moves to the player.
const surface=document.createElement('canvas')
surface.className='stillFrame'
surface.setAttribute('aria-hidden','true')
const ctx=surface.getContext('2d')
if(ctx){
 fold.append(surface)
 let pending=false
 function paint(){
  if(cinema||!visible||document.hidden||v.readyState<2||!v.videoWidth)return
  if(surface.width!==v.videoWidth||surface.height!==v.videoHeight){
   surface.width=v.videoWidth;surface.height=v.videoHeight
  }
  ctx.drawImage(v,0,0)
 }
 function frame(){
  pending=false;paint()
  if(!v.paused&&visible&&!cinema&&!document.hidden)queue()
 }
 function queue(){
  if(pending||cinema||!visible||document.hidden)return
  pending=true
  if(v.requestVideoFrameCallback)v.requestVideoFrameCallback(frame)
  else requestAnimationFrame(frame)
 }
 v.addEventListener('playing',queue)
 for(const event of ['loadeddata','seeked','pause'])v.addEventListener(event,paint)
 v.addEventListener('previewresume',()=>{paint();if(!v.paused)queue()})
}else v.style.opacity='1'
function sync(){
 if(!cinema)v.dispatchEvent(new Event('previewresume'))
 if(!document.hidden&&(cinema||visible)&&running)v.play().catch(e=>{if(e.name!='AbortError'){running=false;state()}})
 else v.pause()
 state()
}
function state(){
 freeze.textContent=running?'[ Ⅱ ]':'[ ▶ ]'
 freeze.setAttribute('aria-label',running?'Pause preview':'Resume preview')
 if(cinema)cinema.querySelector('button').textContent=running?'Ⅱ':'▶'
}
function pause(){running=!running;sync()}
function end(){
 if(!cinema)return
 clearTimeout(hide)
 v.pause();v.removeAttribute('src');v.load();cinema.remove();cinema=null
 v.onclick=v.ontimeupdate=v.onloadedmetadata=null;v=preview
 document.documentElement.style.overflow=''
 $('main').inert=$('footer').inert=false
 root.classList.remove('expanded')
 running=origin.running;origin.focus.focus({preventScroll:true});sync()
}
function open(e){
 origin={running,focus:e.currentTarget}
 cinema=document.createElement('div')
 cinema.className='cinema'
 cinema.setAttribute('role','dialog');cinema.setAttribute('aria-modal','true');cinema.setAttribute('aria-label','ORBIT 01')
 cinema.innerHTML='<div class="tools"><button aria-label="Play / pause">Ⅱ</button><span>0:00</span><input type="range" min="0" max="6" step=".01" value="0" aria-label="Seek"><span>0:06</span></div><button class="leave" aria-label="Close film">[×]</button>'
 labelFilmExit(cinema.querySelector('.leave'))
 preview.pause()
 v=document.createElement('video')
 v.className='reel';v.loop=true;v.muted=true;v.playsInline=true
 v.poster=preview.poster
 v.src='assets/orbit-macro.mp4'
 document.body.append(cinema);cinema.prepend(v)
 $('main').inert=$('footer').inert=true
 document.documentElement.style.overflow='hidden'
 root.classList.add('expanded')
 const range=cinema.querySelector('input'),[now,total]=cinema.querySelectorAll('span')
 const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
 function time(){
  range.max=v.duration||6;range.value=v.currentTime
  range.style.setProperty('--pos',100*v.currentTime/range.max+'%')
  now.textContent=stamp(v.currentTime);total.textContent=stamp(+range.max)
 }
 function show(){
  clearTimeout(hide);cinema.classList.remove('quiet')
  if(running)hide=setTimeout(()=>cinema?.classList.add('quiet'),2000)
 }
 cinema.onpointermove=cinema.onpointerdown=show
 cinema.querySelector('button').onclick=v.onclick=()=>{pause();show()}
 range.oninput=()=>{v.currentTime=+range.value;time();show()}
 v.ontimeupdate=v.onloadedmetadata=time
 $('.leave').onclick=end;$('.leave').focus({preventScroll:true})
 v.currentTime=0;running=true;time();sync();show()
}
fold.onclick=play.onclick=$('.replay').onclick=open
freeze.onclick=pause
document.addEventListener('keydown',e=>{
 if(!cinema)return
 if(e.key==='Escape')end()
 else if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();pause()}
 else if(e.key==='Tab'){
 const list=[...cinema.querySelectorAll('button,input')],i=list.indexOf(document.activeElement)
 e.preventDefault();list[(i+(e.shiftKey?2:1))%3].focus()
 }
})
document.addEventListener('visibilitychange',sync)
pref.onchange=()=>{running=!pref.matches;sync()}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(root)
function links(){
 const zh=document.documentElement.lang==='zh-Hant'
 for(const link of document.querySelectorAll('.cover a,.openlab')){
 const path=link.getAttribute('href')
 if(path.startsWith('3d'))link.href=(zh?'3d-zh.html':'3d.html')+(link.hash||'')
 if(path.startsWith('index'))link.href=(zh?'index.html?lang=zh':'index.html')+(link.hash||'')
 }
}
new MutationObserver(links).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
links()
const chapters=[...document.querySelectorAll('.guide div a')].map(a=>[a,$(a.hash)])
let current
function track(){
 const active=chapters.filter(([,el])=>el.getBoundingClientRect().top<=innerHeight*.32).pop()?.[0]||chapters[0][0]
 if(active!==current){current?.removeAttribute('aria-current');active.setAttribute('aria-current','location');current=active}
}
addEventListener('scroll',track,{passive:true});addEventListener('resize',track);track()
const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting){target.firstChild.decode().catch(()=>{}).finally(()=>target.classList.remove('wait'));reveal.unobserve(target)}
}),{rootMargin:'60px'})
document.querySelectorAll('.plate').forEach(el=>{el.classList.add('wait');reveal.observe(el)})
})()
