/* pictures open large; the video loads only when asked for */
const el=(t,x,a={})=>Object.assign(document.createElement(t),a,x?{textContent:x}:{});
document.addEventListener('click',e=>{
  const a=e.target.closest('.shots a');
  if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();
    const d=el('dialog',null,{tabIndex:0}),i=el('img',null,{src:a.href,alt:a.querySelector('img').alt});d.append(i,el('p',i.alt+' Press to close.'));
    d.onclick=()=>d.close();d.onkeydown=k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();d.close()}};d.onclose=()=>{d.remove();a.focus({preventScroll:true})};document.body.append(d);d.showModal()}
  const b=e.target.closest('[data-video]');
  if(b){const box=b.closest('.vid'),v=el('video',null,{controls:true,playsInline:true,autoplay:true,src:matchMedia('(max-width:760px)').matches?b.dataset.small:b.dataset.video});
    v.onerror=()=>{const p=el('p','The video did not load here. ');p.append(el('a','Watch it on the Pylon AI site',{href:'https://ezzzy01.github.io/pylon/'}));p.style.color='var(--on)';box.replaceChildren(p)};box.replaceChildren(v)}
});
