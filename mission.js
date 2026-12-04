// mission.js — hero intro: types "$ px4-commander takeoff" once per page load.
// Waits for the boot loader on a first visit. Visitors who prefer reduced motion
// see the finished line immediately.
(function(){
  // Pause the PCB's ambient data packets while the hero is off screen
  const pcb = document.getElementById('heroPcb');
  if (pcb && 'IntersectionObserver' in window){
    new IntersectionObserver(([en]) => pcb.classList.toggle('is-paused', !en.isIntersecting)).observe(pcb);
  }

  const cmdEl = document.getElementById('heroCmd');
  if (!cmdEl) return;
  const text = cmdEl.dataset.cmd || '';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches){ cmdEl.textContent = text; return; }

  const firstVisit = !document.documentElement.classList.contains('pl-skip');
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  setTimeout(async () => {
    for (let i = 1; i <= text.length; i++){
      cmdEl.textContent = text.slice(0, i);
      await wait(text[i - 1] === ' ' ? 90 : 45 + Math.random() * 40);
    }
    cmdEl.parentElement.classList.add('typed');
  }, firstVisit ? 2700 : 500);          // the drone loader runs ~2.3 s on a first visit
})();
