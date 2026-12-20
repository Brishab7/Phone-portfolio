
/* Brishab Chalise — phone-style portfolio. Original code. */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---- Live clock, Asia/Kathmandu ---- */
  function tick() {
    try {
      var now = new Date();
      var time = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kathmandu', hour: 'numeric', minute: '2-digit', hour12: true
      }).format(now).replace(/\s?[AP]M/i, '');
      $('#statusTime').textContent = time;
      var ct = $('#contactTime'); if (ct) ct.textContent = time;
      var date = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kathmandu', weekday: 'long', day: 'numeric', month: 'long'
      }).format(now);
      $('#dateWidget').textContent = 'Pokhara · ' + date;
    } catch (e) { /* keep defaults */ }
  }
  tick(); setInterval(tick, 15000);

  /* ---- Home pages: swipe + dots + arrow keys ---- */
  var track = $('#homeTrack'), page = 0, PAGES = 2;
  function goPage(p) {
    page = Math.max(0, Math.min(PAGES - 1, p));
    track.style.transform = 'translateX(' + (-page * 100) + '%)';
    $$('.dot').forEach(function (d, i) { d.classList.toggle('active', i === page); });
  }
  $$('.dot').forEach(function (d) {
    d.addEventListener('click', function () { goPage(Number(d.getAttribute('data-dot'))); });
  });
  var startX = null, startY = null;
  track.addEventListener('touchstart', function (e) {
    startX = e.touches[0].clientX; startY = e.touches[0].clientY;
  }, { passive: true });
  track.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    var dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) goPage(page + (dx < 0 ? 1 : -1));
    startX = startY = null;
  }, { passive: true });

  /* ---- App open / close ---- */
  var layer = $('#appLayer'), current = null, lastFocus = null;
  function openApp(name) {
    var el = $('.app-page[data-app="' + name + '"]');
    if (!el) return;
    lastFocus = document.activeElement;
    if (current && current !== el) { current.classList.remove('open', 'shown'); }
    current = el;
    layer.hidden = false;
    el.classList.add('open');
    var body = $('.app-body', el); if (body) body.scrollTop = 0;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { el.classList.add('shown'); });
    });
    var back = $('.back', el); if (back) setTimeout(function () { back.focus({ preventScroll: true }); }, 450);
    try { history.replaceState(null, '', '#' + name); } catch (e) {}
  }
  function closeApp() {
    if (!current) return;
    var el = current; current = null;
    el.classList.remove('shown');
    setTimeout(function () {
      el.classList.remove('open');
      if (!current) layer.hidden = true;
    }, 430);
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-open]');
    if (opener) { openApp(opener.getAttribute('data-open')); return; }
    if (e.target.closest('[data-close]')) closeApp();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && current) closeApp();
    else if (!current && e.key === 'ArrowRight') goPage(page + 1);
    else if (!current && e.key === 'ArrowLeft') goPage(page - 1);
  });
  /* Swipe right inside an app = back (edge gesture, like a phone) */
  var appStartX = null, appStartY = null;
  layer.addEventListener('touchstart', function (e) {
    appStartX = e.touches[0].clientX; appStartY = e.touches[0].clientY;
  }, { passive: true });
  layer.addEventListener('touchend', function (e) {
    if (appStartX === null || !current) return;
    var dx = e.changedTouches[0].clientX - appStartX;
    var dy = e.changedTouches[0].clientY - appStartY;
    if (dx > 80 && Math.abs(dx) > Math.abs(dy) * 1.5) closeApp();
    appStartX = appStartY = null;
  }, { passive: true });

  /* Deep link: #about, #projects, ... */
  var hash = (location.hash || '').replace('#', '');
  if (hash && $('.app-page[data-app="' + hash + '"]')) openApp(hash);

  /* ---- Copy email + toast ---- */
  var toastTimer = null;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }
  var copyBtn = $('#copyEmail');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    var email = 'brishabchalise1@gmail.com';
    function done() { toast('Email copied ✓'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(done, function () { toast(email); });
    } else {
      var ta = document.createElement('textarea');
      ta.value = email; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { toast(email); }
      ta.remove();
    }
  });
})();


;

(function(){
  var panel=document.getElementById('notifPanel'); if(!panel) return;
  var phone=panel.closest('.phone')||document.body;
  function fmt(){try{var n=new Date();var t=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Kathmandu',hour:'numeric',minute:'2-digit',hour12:false}).format(n);
    var d=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kathmandu',weekday:'long',day:'numeric',month:'long'}).format(n);
    document.getElementById('notifClock').textContent=t;
    document.getElementById('notifDate').textContent=d+' · Pokhara, Nepal';}catch(e){}}
  fmt(); setInterval(fmt,30000);
  function toggle(open){panel.classList.toggle('open',open);panel.setAttribute('aria-hidden',open?'false':'true');}
  var bar=document.querySelector('.statusbar');
  if(bar){bar.addEventListener('click',function(){toggle(!panel.classList.contains('open'));});}
  panel.querySelectorAll('[data-qs]').forEach(function(b){b.addEventListener('click',function(){
    var on=b.classList.toggle('on');b.setAttribute('aria-pressed',on?'true':'false');});});
  var range=document.getElementById('brightRange');
  if(range){range.addEventListener('input',function(){phone.style.filter='brightness('+range.value+'%)';});}
  panel.querySelectorAll('[data-notif-open]').forEach(function(c){c.addEventListener('click',function(){
    toggle(false);
    var t=document.querySelector('[data-open="'+c.getAttribute('data-notif-open')+'"]');
    if(t) setTimeout(function(){t.click();},80);});});
  var sy=null;
  phone.addEventListener('touchstart',function(e){sy=e.touches[0].clientY;},{passive:true});
  phone.addEventListener('touchend',function(e){if(sy===null)return;var dy=e.changedTouches[0].clientY-sy;
    if(sy<70&&dy>55)toggle(true);
    if(panel.classList.contains('open')&&dy<-55)toggle(false);
    sy=null;},{passive:true});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')toggle(false);});
})();

;

(function(){
 var items=[].slice.call(document.querySelectorAll('[data-gallery]'));
 var lb=document.getElementById('lightbox'); if(!lb||!items.length)return;
 var img=document.getElementById('lbImg'),cap=document.getElementById('lbCap'),count=document.getElementById('lbCount'),idx=0,last=null;
 function show(i){idx=(i+items.length)%items.length;var im=items[idx].querySelector('img');
   img.src=im.src;img.alt=im.alt;cap.textContent=items[idx].querySelector('figcaption').textContent;
   count.textContent=(idx+1)+' / '+items.length;}
 function open(i){last=document.activeElement;show(i);lb.classList.add('open');lb.setAttribute('aria-hidden','false');
   document.getElementById('lbClose').focus();}
 function close(){lb.classList.remove('open');lb.setAttribute('aria-hidden','true');if(last)last.focus();}
 items.forEach(function(b,i){b.addEventListener('click',function(){open(i);});});
 document.getElementById('lbClose').addEventListener('click',close);
 document.getElementById('lbPrev').addEventListener('click',function(){show(idx-1);});
 document.getElementById('lbNext').addEventListener('click',function(){show(idx+1);});
 document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;
   if(e.key==='Escape')close(); if(e.key==='ArrowLeft')show(idx-1); if(e.key==='ArrowRight')show(idx+1);});
 var sx=null;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
 lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;
   if(dx>45)show(idx-1); if(dx<-45)show(idx+1); sx=null;},{passive:true});
})();

;

(function(){
  var splash=document.getElementById('splash'),btn=document.getElementById('splashOpen');
  if(!splash||!btn)return;
  function chime(){
    try{
      var ctx=new (window.AudioContext||window.webkitAudioContext)();
      var notes=[523.25,659.25,783.99,1046.5];
      notes.forEach(function(f,i){
        var o=ctx.createOscillator(),g=ctx.createGain();
        o.type='sine';o.frequency.value=f;
        var t=ctx.currentTime+i*0.13;
        g.gain.setValueAtTime(0.0001,t);
        g.gain.exponentialRampToValueAtTime(0.22,t+0.03);
        g.gain.exponentialRampToValueAtTime(0.0001,t+0.55);
        o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+0.6);
      });
    }catch(e){}
  }
  btn.addEventListener('click',function(){
    chime();
    splash.classList.add('gone');
    setTimeout(function(){splash.remove();},800);
  });
})();

;

(function(){
  function setH(){var h=(window.visualViewport?window.visualViewport.height:window.innerHeight);
    document.documentElement.style.setProperty('--app-height',h+'px');}
  setH();window.addEventListener('resize',setH);
  if(window.visualViewport)window.visualViewport.addEventListener('resize',setH);
  /* Clean URLs: /about /projects ... instead of #about */
  var base='/Phone-portfolio';
  function clean(name){
    try{var url=name?base+'/'+name:base+'/';
      if(location.pathname!==url)history.pushState({app:name||''},'',url);}catch(e){}
  }
  document.addEventListener('click',function(e){
    var o=e.target.closest('[data-open]');if(o)clean(o.getAttribute('data-open'));
    var c=e.target.closest('[data-close]');if(c)clean('');
  });
  window.addEventListener('popstate',function(){location.reload();});
  /* Open app from clean URL on load */
  var qp=new URLSearchParams(location.search).get('p');
  var m=qp?['',qp]:location.pathname.match(/\/(about|projects|services|skills|experience|photos|cardsathi|card-sathi|contact)\/?$/);
  if(m){var name=m[1]==='card-sathi'?'cardsathi':m[1];
    setTimeout(function(){var t=document.querySelector('[data-open="'+name+'"]');if(t)t.click();
      var sp=document.getElementById('splash');if(sp)sp.remove();},60);}
})();
