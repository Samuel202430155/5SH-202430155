const slides = Array.from(document.querySelectorAll('.slide'));
const thumbs = document.getElementById('thumbs');
const counter = document.getElementById('counter');
let idx = 0;

slides.forEach((s,i)=>{
  const t = document.createElement('div');
  t.className = 'thumb';
  t.addEventListener('click',()=>go(i));
  thumbs.appendChild(t);
});

function update(){
  slides.forEach((s,i)=>s.classList.toggle('active', i===idx));
  document.querySelectorAll('.thumb').forEach((t,i)=>t.classList.toggle('active', i===idx));
  counter.textContent = `${idx+1} / ${slides.length}`;
}
function go(i){ idx = Math.max(0, Math.min(slides.length-1, i)); update(); }
function next(){ go(idx+1); }
function prev(){ go(idx-1); }

document.getElementById('btnNext').addEventListener('click', next);
document.getElementById('btnPrev').addEventListener('click', prev);
document.getElementById('btnFull').addEventListener('click', ()=>{
  if(!document.fullscreenElement) document.documentElement.requestFullscreen();
  else document.exitFullscreen();
});

window.addEventListener('keydown', e=>{
  if(e.key==='ArrowRight' || e.key===' ' || e.key==='PageDown'){ e.preventDefault(); next(); }
  else if(e.key==='ArrowLeft' || e.key==='PageUp'){ e.preventDefault(); prev(); }
  else if(e.key==='Home'){ go(0); }
  else if(e.key==='End'){ go(slides.length-1); }
});

// touch swipe
let sx=null;
window.addEventListener('touchstart', e=>{ sx = e.touches[0].clientX; });
window.addEventListener('touchend', e=>{
  if(sx===null) return;
  const dx = e.changedTouches[0].clientX - sx;
  if(Math.abs(dx)>50){ dx<0? next() : prev(); }
  sx=null;
});

update();