for(const panel of document.querySelectorAll('.hello')){
 const button=panel.querySelector('button'),out=panel.querySelector('output')
 let timer
 button.onclick=async()=>{
  const address=panel.querySelector('a').href.slice(7)
  try{await navigator.clipboard.writeText(address);out.textContent='Email copied'}
  catch{out.textContent=address}
  clearTimeout(timer)
  timer=setTimeout(()=>out.textContent='',3000)
 }
 const stage=panel.querySelector('.thread')
 const ns='http://www.w3.org/2000/svg'
 const svg=document.createElementNS(ns,'svg')
 svg.setAttribute('viewBox','-255 -230 510 460')
 // Project a twisting band of loops into the plane.
 for(let i=0;i<84;i++){
  const path=document.createElementNS(ns,'path'),t=i*Math.PI/42
  let d=''
  for(let j=0;j<=150;j++){
   const u=j*Math.PI/75,r=130+40*Math.cos(3*u+t)+28*Math.sin(2*u-t)
   const x=r*Math.cos(u),y=r*Math.sin(u),z=76*Math.sin(2*u+t)
   d+=(j?'L':'M')+(x+.32*z).toFixed(1)+' '+(.7*y+.53*z-.27*x).toFixed(1)
  }
  path.setAttribute('d',d+'Z')
  path.setAttribute('stroke',i<42?'#79ffdc':'#ada0ff')
  svg.append(path)
 }
 stage.append(svg)
 panel.onpointermove=e=>{
  if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion:reduce)').matches)return
  const rect=panel.getBoundingClientRect()
  stage.style.transform='translate('+((e.clientX-rect.left)/rect.width-.5)*24+'px,'+((e.clientY-rect.top)/rect.height-.5)*28+'px)'
 }
 panel.onpointerleave=()=>stage.style.transform=''
}
