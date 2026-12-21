(()=>{
 const pairs=[[21,12],[4,19],[23,26],[18,20],[0,1],[14,5]]
 const wings=[...all('.wing')],turns=all('.turn button'),box=$('.prism')
 let group=0
 function draw(n){
  group=(n+pairs.length)%pairs.length
  $('.turn output').textContent=String(group+1).padStart(2,'0')+' / '+String(pairs.length).padStart(2,'0')
  wings.forEach((btn,i)=>{
   const item=works[pairs[group][i]],pic=new Image()
   pic.alt='';pic.style.objectPosition=({12:'50% 44%',18:'56%',19:'50%',21:'50%',22:'25%',23:'43%',14:'34%',15:'14%',0:'41%',17:'50%'})[pairs[group][i]]||'';pic.fetchPriority='high';pic.src='assets/'+(item[2]==='Game'?'berry-cg-s.webp':item[0])
   btn.setAttribute('aria-label',item[1]);btn.onclick=()=>detail(item)
   btn.dataset.kind=item[2]

   const caption=document.createElement('span');caption.textContent=item[1]+' ↗'
   btn.replaceChildren(pic,caption)
  })
 }
 turns[0].onclick=()=>draw(group-1);turns[1].onclick=()=>draw(group+1)
 box.parentElement.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();draw(group+(e.key==='ArrowLeft'?-1:1))}
 }
 let x,y
 box.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
 box.ontouchend=e=>{
  let dx=e.changedTouches[0].clientX-x
  const dy=e.changedTouches[0].clientY-y,nativeButton=e.target.closest('button')
  if(nativeButton && e.cancelable && Math.hypot(dx,dy)<9 && e.touches.length===0){e.preventDefault();nativeButton.click();return}
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y)){if(e.cancelable)e.preventDefault();draw(group+(dx<0?1:-1))}
 }
 draw(0)
})()


