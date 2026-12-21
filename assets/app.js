(function () {
  'use strict';
  // Mobile menu
  var btn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }
  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
  // Copy email
  var toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var text = b.getAttribute('data-copy');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { showToast('Email copied ✓'); });
      } else {
        showToast(text);
      }
    });
  });
  // Pokhara local time + year
  function tick() {
    try {
      var t = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kathmandu', hour: 'numeric', minute: '2-digit'
      }).format(new Date());
      var el = document.getElementById('localTime');
      if (el) el.textContent = t + ' NPT';
    } catch (e) { /* keep placeholder */ }
  }
  tick();
  setInterval(tick, 60000);
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Project filters
  var tabs=document.querySelectorAll('[data-filter]');
  tabs.forEach(function(tab){tab.addEventListener('click',function(){
    tabs.forEach(function(t){t.classList.remove('active');t.setAttribute('aria-selected','false');});
    tab.classList.add('active');tab.setAttribute('aria-selected','true');
    var f=tab.getAttribute('data-filter');
    document.querySelectorAll('.project[data-category]').forEach(function(card){
      card.classList.toggle('hide',f!=='all'&&card.getAttribute('data-category')!==f);
    });
    if(window.__resetSlider)window.__resetSlider();
  });});
  // Header shadow, back-to-top, active nav
  var topbar=document.querySelector('.topbar'),toTop=document.getElementById('toTop');
  function onScroll(){var y=window.scrollY;
    if(topbar)topbar.classList.toggle('scrolled',y>10);
    if(toTop)toTop.classList.toggle('show',y>600);}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  if(toTop)toTop.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
  var navLinks=document.querySelectorAll('.nav a[href^="#"]');
  if('IntersectionObserver' in window){
    var spy=new IntersectionObserver(function(entries){entries.forEach(function(en){
      if(en.isIntersecting){navLinks.forEach(function(a){
        a.classList.toggle('active',a.getAttribute('href')==='#'+en.target.id);});}});},
      {rootMargin:'-40% 0px -55% 0px'});
    ['work','services','skills','experience','process','about','contact'].forEach(function(id){
      var el=document.getElementById(id);if(el)spy.observe(el);});
  }

  // Sliders (projects, services, packages)
  function initSlider(trackId, prevId, nextId, dotsId, cardSelector) {
    var track=document.getElementById(trackId);
    var prevBtn=document.getElementById(prevId), nextBtn=document.getElementById(nextId);
    var dotsBox=document.getElementById(dotsId);
    if(!track) return null;
    function cards(){return Array.prototype.filter.call(
      track.querySelectorAll(cardSelector),
      function(c){return !c.classList.contains('hide');});}
    function currentIndex(){var list=cards(),best=0,bd=1e9;
      list.forEach(function(c,i){var dist=Math.abs(c.offsetLeft-track.scrollLeft-4);
        if(dist<bd){bd=dist;best=i;}});return best;}
    function goTo(i){var list=cards();if(!list.length)return;
      i=Math.max(0,Math.min(i,list.length-1));
      track.scrollTo({left:list[i].offsetLeft-4,behavior:'smooth'});}
    function buildDots(){if(!dotsBox)return;dotsBox.innerHTML='';
      cards().forEach(function(c,i){var dot=document.createElement('button');
        dot.type='button';dot.setAttribute('aria-label','Go to slide '+(i+1));
        dot.addEventListener('click',function(){goTo(i);});dotsBox.appendChild(dot);});
      sync();}
    function sync(){var list=cards(),i=currentIndex();
      if(dotsBox)Array.prototype.forEach.call(dotsBox.children,function(dot,j){
        dot.classList.toggle('active',j===i);
        if(j===i)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');});
      if(prevBtn)prevBtn.disabled=i<=0;
      if(nextBtn)nextBtn.disabled=i>=list.length-1;}
    var ticking=false;
    track.addEventListener('scroll',function(){if(!ticking){ticking=true;
      requestAnimationFrame(function(){sync();ticking=false;});}},{passive:true});
    track.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight'){e.preventDefault();goTo(currentIndex()+1);}
      if(e.key==='ArrowLeft'){e.preventDefault();goTo(currentIndex()-1);}});
    if(prevBtn)prevBtn.addEventListener('click',function(){goTo(currentIndex()-1);});
    if(nextBtn)nextBtn.addEventListener('click',function(){goTo(currentIndex()+1);});
    buildDots();
    return {reset:function(){track.scrollLeft=0;buildDots();}};
  }
  var projectSlider=initSlider('projectTrack','sliderPrev','sliderNext','sliderDots','.project[data-category]');
  initSlider('serviceTrack','servicePrev','serviceNext','serviceDots','.card');
  initSlider('packageTrack','packagePrev','packageNext','packageDots','.card');
  window.__resetSlider=function(){if(projectSlider)projectSlider.reset();};
  // Currently clock (seconds)
  function tickNow(){try{var t=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Kathmandu',hour:'numeric',minute:'2-digit',second:'2-digit'}).format(new Date());
    var el=document.getElementById('currentlyTime');if(el)el.textContent=t+' NPT';}catch(e){}}
  tickNow();setInterval(tickNow,1000);
})();
