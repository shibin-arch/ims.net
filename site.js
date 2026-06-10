// Theme toggle + scroll header
(function(){
  var root = document.documentElement;
  try{ if(localStorage.getItem('ims-theme') === 'light') root.setAttribute('data-theme','light'); }catch(e){}
  function bindToggle(){
    var btn = document.querySelector('.theme-toggle');
    if(!btn) return;
    btn.addEventListener('click', function(){
      var isLight = root.getAttribute('data-theme') === 'light';
      if(isLight){ root.removeAttribute('data-theme'); try{localStorage.setItem('ims-theme','dark');}catch(e){} }
      else { root.setAttribute('data-theme','light'); try{localStorage.setItem('ims-theme','light');}catch(e){} }
    });
  }
  function bindScroll(){
    var hdr = document.querySelector('.site-header');
    if(!hdr) return;
    function onScroll(){
      if(window.scrollY > 12) hdr.classList.add('scrolled');
      else hdr.classList.remove('scrolled');
    }
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
  }
  function injectHeroOrbs(){
    document.querySelectorAll('.page-hero').forEach(function(h){
      if(h.querySelector('.hero-orb')) return;
      var a = document.createElement('div'); a.className = 'hero-orb a';
      var b = document.createElement('div'); b.className = 'hero-orb b';
      h.insertBefore(b, h.firstChild);
      h.insertBefore(a, h.firstChild);
    });
  }
  function init(){ bindToggle(); bindScroll(); injectHeroOrbs(); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
