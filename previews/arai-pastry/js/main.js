(function(){
  var btn=document.querySelector('.nav-toggle'),nav=document.getElementById('site-nav');
  if(!btn||!nav)return;
  function set(o){btn.setAttribute('aria-expanded',o?'true':'false');nav.classList.toggle('open',o);document.body.classList.toggle('nav-open',o);btn.setAttribute('aria-label',o?'Close menu':'Open menu');}
  btn.addEventListener('click',function(e){e.stopPropagation();set(btn.getAttribute('aria-expanded')!=='true');});
  nav.addEventListener('click',function(e){if(e.target.closest('a'))set(false);});
  document.addEventListener('click',function(e){if(!nav.contains(e.target)&&e.target!==btn)set(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);btn.focus();}});
  window.addEventListener('resize',function(){if(window.innerWidth>860)set(false);});
})();
