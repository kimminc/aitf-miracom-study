(function(){
  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  const counter = document.getElementById('slide-counter');
  const progressBar = document.getElementById('progress-bar');
  let idx = 0;

  function render(){
    slides.forEach((s,i)=>s.classList.toggle('active', i===idx));
    counter.textContent = (idx+1) + ' / ' + total;
    progressBar.style.width = ((idx+1)/total*100) + '%';
    history.replaceState(null,'','#s' + (idx+1));
  }

  function go(n){
    idx = Math.max(0, Math.min(total-1, n));
    render();
  }

  document.getElementById('btn-prev').addEventListener('click', ()=>go(idx-1));
  document.getElementById('btn-next').addEventListener('click', ()=>go(idx+1));

  window.addEventListener('keydown', (e)=>{
    if(e.key === 'ArrowDown' || e.key === ' ' || e.key === 'Spacebar'){
      e.preventDefault(); go(idx+1);
    } else if(e.key === 'ArrowUp'){
      e.preventDefault(); go(idx-1);
    } else if(e.key === 'Home'){
      e.preventDefault(); go(0);
    } else if(e.key === 'End'){
      e.preventDefault(); go(total-1);
    }
  });

  let touchStartY = null;
  window.addEventListener('touchstart', (e)=>{ touchStartY = e.touches[0].clientY; });
  window.addEventListener('touchend', (e)=>{
    if(touchStartY === null) return;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if(Math.abs(dy) > 60){
      if(dy < 0) go(idx+1); else go(idx-1);
    }
    touchStartY = null;
  });

  const hash = window.location.hash;
  if(hash && /^#s\d+$/.test(hash)){
    const n = parseInt(hash.slice(2),10) - 1;
    if(!isNaN(n)) idx = Math.max(0, Math.min(total-1, n));
  }
  render();
})();
