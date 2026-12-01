const cube = document.getElementById('cube');
const angleEl = document.getElementById('angle');
const stateEl = document.getElementById('state');
const dtEl = document.getElementById('dt');
const speedInput = document.getElementById('speed');
const speedVal = document.getElementById('speedVal');
const log = document.getElementById('log');

let angle = 0;
let speed = 90;
let active = true;
let last = performance.now();

function logMsg(msg, info=false){
  const div = document.createElement('div');
  div.className = 'log-line' + (info ? ' info' : '');
  div.textContent = `[${new Date().toLocaleTimeString()}] ${msg}`;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

// OnStart
logMsg('DemoRotator prêt — appuyez sur Espace pour mettre en pause.', true);

function onToggle(){ active = !active; logMsg(active ? 'Rotation reprise.' : 'Rotation en pause.', true); updateState(); }

document.addEventListener('keydown', e => {
  if(e.code === 'Space'){ e.preventDefault(); onToggle(); }
});

document.getElementById('btnPlay').addEventListener('click', () => { if(!active){ onToggle(); } });
document.getElementById('btnPause').addEventListener('click', () => { if(active){ onToggle(); } });
document.getElementById('btnReset').addEventListener('click', () => { angle = 0; updateCube(); logMsg('Reset de l\'angle.', true); });

speedInput.addEventListener('input', e => { speed = parseFloat(e.target.value); speedVal.textContent = speed; });

function updateState(){ stateEl.textContent = active ? 'En cours' : 'En pause'; }

function updateCube(){ cube.style.transform = `rotateY(${angle}deg)`; angleEl.textContent = angle.toFixed(2); }

function loop(now){
  const dt = (now - last) / 1000;
  last = now;
  dtEl.textContent = dt.toFixed(3);
  if(active){
    angle += speed * dt;
    if(angle >= 360) angle -= 360;
    updateCube();
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
updateState();
updateCube();