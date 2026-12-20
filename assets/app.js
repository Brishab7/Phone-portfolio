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
})();
