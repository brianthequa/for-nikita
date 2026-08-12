// ---- thread progress ----
const threadLine = document.getElementById('thread-line');
function updateThread(){
  const scrolled = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = Math.min(1, scrolled / max);
  threadLine.setAttribute('y2', (pct*100) + '%');
  threadLine.style.opacity = 0.35 + pct*0.5;
}
window.addEventListener('scroll', updateThread);
updateThread();

// ---- intro sequence ----
setTimeout(()=>document.getElementById('line1').classList.add('show'), 300);
setTimeout(()=>document.getElementById('line2').classList.add('show'), 2000);
setTimeout(()=>document.getElementById('line3').classList.add('show'), 3400);

// ---- reveal on scroll ----
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('visible');
    }
  });
}, {threshold:0.2});
revealEls.forEach(el=>io.observe(el));

// ---- quiz ----
function quizAnswer(round, msg){
  document.getElementById('reply'+round).textContent = msg;
  document.getElementById('reply'+round).classList.add('show');
  setTimeout(()=>{
    const current = document.querySelector('.quiz-round[data-round="'+round+'"]');
    current.classList.remove('active');
    if(round < 3){
      document.querySelector('.quiz-round[data-round="'+(round+1)+'"]').classList.add('active');
    } else {
      document.querySelector('.quiz-final').classList.add('active');
    }
  }, 1600);
}

// ---- the ask sequence, triggered when section enters view ----
let askTriggered = false;
const askSection = document.getElementById('ask');
const askIo = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting && !askTriggered){
      askTriggered = true;
      setTimeout(()=>document.getElementById('pre1').classList.add('show'), 500);
      setTimeout(()=>document.getElementById('like1').classList.add('show'), 2600);
      setTimeout(()=>document.getElementById('q1').classList.add('show'), 4600);
      setTimeout(()=>document.getElementById('askBtns').classList.add('show'), 6400);
    }
  });
}, {threshold:0.5});
askIo.observe(askSection);

// ---- dodging "wait, let me think" button ----
let dodgeCount = 0;
function dodge(){
  const btn = document.getElementById('noBtn');
  const wrap = document.getElementById('askBtns');
  const wrapRect = wrap.getBoundingClientRect();
  dodgeCount++;
  if (dodgeCount > 6) {
    btn.style.opacity = '0';
    btn.style.pointerEvents = 'none';

    setTimeout(() => {
      btn.style.display = 'none';
    }, 300);

    return;
  }
  const maxX = Math.max(0, wrapRect.width - btn.offsetWidth - 10);
  const maxY = 40;
  const x = (Math.random()*maxX) - maxX/2;
  const y = (Math.random()*maxY) - maxY/2;
  btn.style.position = 'relative';
  btn.style.left = x + 'px';
  btn.style.top = y + 'px';
}

// ---- yes! ----
function sayYes(){
  document.getElementById('askContent').style.display = 'none';
  document.getElementById('celebration').classList.add('show');
  const heartsWrap = document.createElement('div');
  heartsWrap.className = 'hearts';
  document.body.appendChild(heartsWrap);
  for(let i=0;i<40;i++){
    setTimeout(()=>{
      const h = document.createElement('div');
      h.className = 'heart-particle';
      h.textContent = '♡';
      h.style.left = Math.random()*100 + 'vw';
      h.style.animationDuration = (3+Math.random()*3) + 's';
      h.style.fontSize = (1+Math.random()*1.4) + 'rem';
      heartsWrap.appendChild(h);
      setTimeout(()=>h.remove(), 7000);
    }, i*120);
  }
}
