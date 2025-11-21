document.addEventListener('DOMContentLoaded', function () {
  const tabs = Array.from(document.querySelectorAll('.tab'));
  const panels = Array.from(document.querySelectorAll('.panel'));
  const indicator = document.querySelector('.tab-indicator');

  function activateTab(tab){
    // deactivate all
    tabs.forEach(t=>{t.setAttribute('aria-selected','false')});
    panels.forEach(p=>{p.classList.remove('active')});

    // activate selected
    tab.setAttribute('aria-selected','true');
    const target = tab.dataset.target;
    const panel = document.getElementById('panel-' + target);
    if(panel) panel.classList.add('active');

    // move indicator
    requestAnimationFrame(()=>{
      const rect = tab.getBoundingClientRect();
      const parentRect = tab.parentElement.getBoundingClientRect();
      const left = rect.left - parentRect.left;
      indicator.style.width = rect.width + 'px';
      indicator.style.left = left + 'px';
    });
  }

  // initial indicator position
  if(tabs.length){
    activateTab(tabs[0]);
  }

  tabs.forEach((tab, idx)=>{
    tab.addEventListener('click', ()=> activateTab(tab));

    tab.addEventListener('keydown', (e)=>{
      if(e.key === 'ArrowRight'){
        e.preventDefault();
        const next = tabs[(idx+1)%tabs.length]; next.focus(); activateTab(next);
      } else if(e.key === 'ArrowLeft'){
        e.preventDefault();
        const prev = tabs[(idx-1+tabs.length)%tabs.length]; prev.focus(); activateTab(prev);
      } else if(e.key === 'Home'){
        e.preventDefault(); tabs[0].focus(); activateTab(tabs[0]);
      } else if(e.key === 'End'){
        e.preventDefault(); tabs[tabs.length-1].focus(); activateTab(tabs[tabs.length-1]);
      }
    });
  });

  // handle window resize for indicator
  window.addEventListener('resize', ()=>{
    const active = document.querySelector('.tab[aria-selected="true"]');
    if(active) activateTab(active);
  });
});
