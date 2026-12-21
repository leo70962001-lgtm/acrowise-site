// Keep heavy model data out of the initial document.
let modelRequest
function scriptOnce(src){
 return new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src=src
  script.onload=resolve
  script.onerror=()=>reject(new Error(src))
  document.head.append(script)
 })
}
function loadModel(){
 return modelRequest??=Promise.all(['assets/three.js','assets/orbit-parts.js','viewer.js'].map(scriptOnce))
}
async function prepareModel(panel,init,fallback){
 const controls=panel.querySelectorAll('button:not(.replay),select,input')
 controls.forEach(b=>b.disabled=true)
 panel.classList.add('awBusy')
 panel.setAttribute('aria-busy','true')
 try{
  await loadModel()
  init()
  controls.forEach(b=>b.disabled=false)
 }catch(error){
  console.warn(error)
  fallback()
 }finally{
  panel.classList.remove('awBusy')
  panel.removeAttribute('aria-busy')
 }
}
