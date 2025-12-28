// Simple interactive behavior: create confetti and handle age-trigger
const greeting = document.getElementById('greeting');
const confettiContainer = document.getElementById('confetti-container');
const ageInput = document.getElementById('ageInput');
const ageFeedback = document.getElementById('ageFeedback');
const playGameBtn = document.getElementById('playGameBtn');
const bgVideo = document.getElementById('bgVideo');
const playBtn = document.getElementById('playBtn');
const muteBtn = document.getElementById('muteBtn');
const speedSel = document.getElementById('speedSel');
const sparkleToggle = document.getElementById('sparkleToggle');
const pulseBtn = document.getElementById('pulseBtn');
const fullBtn = document.getElementById('fullBtn');

// (no name input in this simplified version)

// Age logic: when user enters 26 -> trigger full animation and play video; if less than 26 show wrong age
function handleAgeInput(){
  if(!ageInput) return;
  const val = parseInt(ageInput.value, 10);
  if(Number.isNaN(val)){
    ageFeedback.textContent = '';
    return;
  }
  if(val === 26){
    ageFeedback.textContent = '';
    // Play background video if available
    if(bgVideo){
      // try to unmute and play; browsers may block audio until a user gesture
      try{ bgVideo.muted = false; }catch(e){}
      bgVideo.play().catch(()=>{});
    }
    // trigger large celebration: confetti, sparkle, pulse
    for(let i=0;i<120;i++) setTimeout(createConfettiPiece, i*12);
    // quick card pulse
    const card = document.querySelector('.card');
    if(card) card.animate([{transform:'scale(1)'},{transform:'scale(1.06)'},{transform:'scale(1)'}],{duration:700});
    // make greeting large and celebratory
    if(greeting){ greeting.textContent = 'Happy Birthday!'; greeting.classList.add('big'); }
    // ensure sparkle is on briefly
    if(sparkleToggle && sparkleToggle.getAttribute('aria-pressed')==='false'){
      sparkleToggle.click();
      // stop sparkle after 6 seconds
      setTimeout(()=>{ if(sparkleToggle.getAttribute('aria-pressed')==='true') sparkleToggle.click(); },6000);
    }
  } else if(val < 26){
    ageFeedback.textContent = 'You entered the wrong age.';
    // optionally pause video
    if(bgVideo && !bgVideo.paused){ try{ bgVideo.pause(); }catch(e){} }
    if(greeting) greeting.classList.remove('big');
  } else {
    ageFeedback.textContent = '';
    if(greeting) greeting.classList.remove('big');
  }
}

if(ageInput){
  ageInput.addEventListener('input', handleAgeInput);
  ageInput.addEventListener('change', handleAgeInput);
  ageInput.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') handleAgeInput(); });
}

// initial greeting text on load
if(greeting) greeting.textContent = 'hi Ayesha, whats your age ?';

// show Play Game button after celebration
if(playGameBtn){
  playGameBtn.addEventListener('click', ()=>{ location.href = 'game.html'; });
}

function random(min,max){ return Math.random()*(max-min)+min }
function createConfettiPiece(){
  const el = document.createElement('div');
  el.className = 'confetti';
  el.style.background = `hsl(${Math.floor(random(0,360))} 90% 60%)`;
  const left = random(0,100);
  el.style.left = left + 'vw';
  el.style.top = (random(-10,0)) + 'vh';
  el.style.width = (random(6,12)) + 'px';
  el.style.height = (random(8,16)) + 'px';
  const dur = random(2200,3600);
  el.style.animation = `fall ${dur}ms linear forwards`;
  el.style.transform = `rotate(${random(0,360)}deg)`;
  confettiContainer.appendChild(el);
  // remove after animation
  setTimeout(()=>el.remove(), dur + 100);
}

function triggerCelebrate(){
  // create a lot of confetti pieces
  for(let i=0;i<40;i++) setTimeout(createConfettiPiece, i*20);
}

// no extra UI elements (photo/message/share) in this simplified build

/* Video controls and interactivity */
if(bgVideo){
  // initialize from saved prefs
  const savedMuted = localStorage.getItem('hb_muted');
  if(savedMuted === 'false') { bgVideo.muted = false; muteBtn.textContent = 'Mute'; }
  // try to play video programmatically (some browsers require a user gesture unless muted)
  bgVideo.play().then(()=>{
    // if playing, ensure UI matches
    playBtn.textContent = 'Pause'; playBtn.setAttribute('aria-pressed','false');
  }).catch(()=>{
    // autoplay failed (likely because of audio); keep muted and show Play label
    playBtn.textContent = bgVideo.paused ? 'Play' : 'Pause';
  });
  playBtn.addEventListener('click', ()=>{
    if(bgVideo.paused){ bgVideo.play(); playBtn.textContent = 'Pause'; playBtn.setAttribute('aria-pressed','false'); }
    else { bgVideo.pause(); playBtn.textContent = 'Play'; playBtn.setAttribute('aria-pressed','true'); }
  });
  muteBtn.addEventListener('click', ()=>{
    bgVideo.muted = !bgVideo.muted;
    muteBtn.textContent = bgVideo.muted ? 'Unmute' : 'Mute';
    localStorage.setItem('hb_muted', String(bgVideo.muted));
  });
  speedSel.addEventListener('change', ()=>{ bgVideo.playbackRate = Number(speedSel.value); });

  // keyboard shortcuts: Space toggles play, M toggles mute
  window.addEventListener('keydown', (e)=>{
    if(e.code === 'Space' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA'){
      e.preventDefault(); playBtn.click();
    }
    if(e.key === 'm' || e.key === 'M'){ muteBtn.click(); }
    if(e.key === 'c' || e.key === 'C'){ triggerCelebrate(); }
  });

  // make clicking the background pulse the card and emit a small burst
  bgVideo.addEventListener('click', ()=>{ triggerCelebrate(); const card = document.querySelector('.card'); if(card){ card.animate([{transform:'scale(1)'},{transform:'scale(1.02)'},{transform:'scale(1)'}],{duration:280}); } });
  
  // Sparkle toggle: periodic small bursts
  let sparkleInterval = null;
  if(sparkleToggle){
    sparkleToggle.addEventListener('click', ()=>{
      const on = sparkleToggle.getAttribute('aria-pressed') === 'true';
      if(on){
        sparkleToggle.setAttribute('aria-pressed','false');
        sparkleToggle.textContent = 'Sparkle ✨';
        clearInterval(sparkleInterval); sparkleInterval = null;
      } else {
        sparkleToggle.setAttribute('aria-pressed','true');
        sparkleToggle.textContent = 'Stop ✋';
        // create small bursts every 1.6s
        sparkleInterval = setInterval(()=>{ for(let i=0;i<18;i++) setTimeout(createConfettiPiece, i*15); }, 1600);
      }
    });
  }

  // Pulse button: quick card pulse and confetti
  if(pulseBtn){
    pulseBtn.addEventListener('click', ()=>{
      const card = document.querySelector('.card');
      if(card) card.animate([{transform:'scale(1)'},{transform:'scale(1.04)'},{transform:'scale(1)'}],{duration:420});
      for(let i=0;i<30;i++) setTimeout(createConfettiPiece, i*14);
    });
  }

  // Fullscreen toggle
  if(fullBtn){
    fullBtn.addEventListener('click', async ()=>{
      try{
        if(!document.fullscreenElement){
          await document.documentElement.requestFullscreen();
          fullBtn.textContent = 'Exit ⤫';
        } else {
          await document.exitFullscreen();
          fullBtn.textContent = 'Fullscreen ⛶';
        }
      }catch(err){ console.warn('Fullscreen failed', err); }
    });
    // update button text on fullscreen change
    document.addEventListener('fullscreenchange', ()=>{
      fullBtn.textContent = document.fullscreenElement ? 'Exit ⤫' : 'Fullscreen ⛶';
    });
  }
}
