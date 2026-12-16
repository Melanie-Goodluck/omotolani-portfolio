const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
function closeMenu(){nav?.classList.remove('is-open');toggle?.setAttribute('aria-expanded','false');if(toggle)toggle.textContent='Menu';}
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);toggle.textContent=open?'Close':'Menu';});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle?.getAttribute('aria-expanded')==='true'){closeMenu();toggle.focus();}});
document.addEventListener('click',e=>{if(!e.target.closest('header'))closeMenu();});
window.matchMedia('(min-width:541px)').addEventListener('change',closeMenu);
document.querySelector('[data-copy]')?.addEventListener('click',async e=>{const status=document.querySelector('.copy-status');try{await navigator.clipboard.writeText(e.currentTarget.dataset.copy);status.textContent='Email address copied.';}catch{status.textContent='Please select the email address above to copy it.';}});

// Open external websites in a new tab.
document.querySelectorAll('a[href]').forEach((link) => {
  const destination = new URL(
    link.getAttribute('href'),
    window.location.href
  );

  if (
    ['http:', 'https:'].includes(destination.protocol) &&
    destination.origin !== window.location.origin
  ) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
});