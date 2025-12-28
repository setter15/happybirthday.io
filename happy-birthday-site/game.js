// Simple walk-and-collect game
const player = document.getElementById('player');
const star = document.getElementById('star');
const arena = document.getElementById('arena');
const status = document.getElementById('status');
const retryBtn = document.getElementById('retryBtn');

let posX = 28; // px from left
const speed = 6; // pixels per frame when key down
const arenaWidth = () => arena.clientWidth;

let keys = {left:false,right:false};
let running = true;

function clamp(v,min,max){ return Math.max(min, Math.min(max,v)); }

function update(){
  if(!running) return;
  if(keys.left) posX -= speed;
  if(keys.right) posX += speed;
  const maxX = arenaWidth() - player.offsetWidth - 12;
  posX = clamp(posX, 12, maxX);
  player.style.left = posX + 'px';
  // collision check
  const pRect = player.getBoundingClientRect();
  const sRect = star.getBoundingClientRect();
  if(!(pRect.right < sRect.left || pRect.left > sRect.right || pRect.bottom < sRect.top || pRect.top > sRect.bottom)){
    // collected
    running = false;
    status.textContent = 'You found the star! Task complete 🎉';
    star.style.opacity = '0.15';
  }
  requestAnimationFrame(update);
}

window.addEventListener('keydown', (e)=>{
  if(e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = true;
  if(e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = true;
});
window.addEventListener('keyup', (e)=>{
  if(e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
  if(e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
});

retryBtn.addEventListener('click', ()=>{
  posX = 28; player.style.left = posX + 'px'; status.textContent = ''; running = true; star.style.opacity = '1'; requestAnimationFrame(update);
});

// start
requestAnimationFrame(update);
