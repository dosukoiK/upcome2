$('guideMachine').append(miniature.cloneNode(true))
const guides=[...$('guideNav').children]
function guidePage(index){
 guides.forEach((b,j)=>{
  b.setAttribute('aria-pressed',String(j===index))
  $('guidePages').children[j].hidden=j!==index
 })
 $('guidePages').scrollTop=0
}
guides.forEach((b,j)=>b.onclick=()=>guidePage(j))
function openGuide(){
 guidePage(0)
 $('guideWarn').hidden=!run
 $('help').showModal()
}
document.querySelectorAll('#guidePages canvas').forEach((c,i)=>{
 const pen=c.getContext('2d')
 pen.translate(56,45)
 pen.fillStyle=['#52dbff','#ffda14','#ff524c'][i]
 if(i===0)pen.arc(0,0,28,0,Math.PI*2)
 if(i===1){
  pen.strokeStyle='#fff8af';pen.lineWidth=3;pen.arc(0,0,41,0,Math.PI*2);pen.stroke()
  pen.beginPath();pen.moveTo(-32,-23);pen.lineTo(32,-23);pen.lineTo(0,32);pen.closePath()
  pen.translate(0,-7)
 }
 if(i===2)pen.rect(-27,-27,54,54)
 pen.fill();pen.fillStyle='#101421';pen.fillRect(-19,-9,38,16)
 pen.fillStyle='#fff8cb';for(const x of [-14,5])pen.fillRect(x,-5,9,8)
})
