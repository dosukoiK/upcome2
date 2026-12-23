const music = (() => {
 const button=document.getElementById('music')
 const files=['jester-battle.mp3','danger.mp3','final.mp3','climax.mp3']
 const buffers=[]
 let ctx,active,enabled=true,stage=0,climax=false,request=0
 try{enabled=localStorage.getItem('upcome2.music')!=='off'}catch{}
 function display(){
  button.textContent=enabled?'♫':'♫̸'
  button.setAttribute('aria-pressed',String(enabled))
  button.setAttribute('aria-label',enabled?'BGMをオフ':'BGMをオン')
 }
 function stop(){
  if(!active)return
  const now=ctx.currentTime
  active.gain.gain.setTargetAtTime(0,now,.025)
  active.source.stop(now+.14)
  active=null
 }
 async function play(index=stage){
  if(stage!==index)climax=false
  stage=index
  if(!enabled)return
  const id=++request
  const track=(stage+1)%100===0?(climax?3:2):(stage+1)%10===0?1:0
  try{
   ctx??=new (window.AudioContext||window.webkitAudioContext)()
   if(ctx.state!=='running')await ctx.resume()
   if(id!==request||active?.track===track)return
   buffers[track]??=fetch(files[track]).then(r=>r.arrayBuffer()).then(data=>ctx.decodeAudioData(data))
   const buffer=await buffers[track]
   if(id!==request)return
   const source=ctx.createBufferSource(),gain=ctx.createGain()
   source.buffer=buffer;source.loop=true
   source.connect(gain);gain.connect(ctx.destination)
   gain.gain.value=0;gain.gain.linearRampToValueAtTime(.36,ctx.currentTime+.12)
   stop();source.start();active={source,gain,track}
  }catch(e){
   buffers[track]=null
   if(id===request){enabled=false;stop();display();button.textContent='♫ 再試行'}
  }
 }
 button.onclick=()=>{
  enabled=!enabled;display()
  try{localStorage.setItem('upcome2.music',enabled?'on':'off')}catch{}
  if(enabled)play()
  else{request++;stop()}
 }
 document.addEventListener('visibilitychange',()=>{
  if(!ctx)return
  if(document.hidden)ctx.suspend().catch(()=>{})
  else if(enabled)play()
 })
 document.addEventListener('click',()=>{if(enabled&&ctx&&ctx.state!=='running')play()})
 display()
 return {play,finish(){if((stage+1)%100===0&&!climax){climax=true;play()}}}
})()
