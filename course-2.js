
/* כפתור המשך בפתיחת כל פרק */
(function () {
  var arrow = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg>';
  Array.prototype.forEach.call(document.querySelectorAll('#course > .cbreak > .wrap'), function (w) {
    var d = document.createElement('div'); d.className = 'cont on';
    d.innerHTML = '<button class="btn ' + (w.parentNode.classList.contains('l') ? 'btn-p' : 'btn-g') + ' bounce" data-next>המשיכו' + arrow + '</button>';
    w.appendChild(d);
  });
})();

/* הגלילה עוקבת אחרי תוכן חדש שנפתח, בלי להקפיץ את מה שכבר קוראים מחוץ למסך */
(function () {
  var SEL = '.reveal-msg.on,.cont.on,.fb.good,.fb.bad,.qcheck.on,.fout.on,.fnote.on,.fstep.on,.nx button,.real,.lesson.on,.pc.done .rule,.after.on,.addr.on,.sres,.score.on,.am';
  var course = document.getElementById('course'), before = [], area = null;
  function shown() { return Array.prototype.filter.call(area.querySelectorAll(SEL), function (e) { var r = e.getBoundingClientRect(); return r.height > 4 && getComputedStyle(e).visibility !== 'hidden' || (e.classList.contains('fout') && e.classList.contains('on')); }); }
  course.addEventListener('click', function (e) { area = e.target.closest('#course > section'); if (area) before = shown(); }, true);
  course.parentNode.addEventListener('click', function (e) {
    if (!course.contains(e.target) && e.target.isConnected) return;
    if (e.target.closest('[data-next],#nextLamp,#b-lights')) return;
    var btn = e.target.closest('button'); if (!btn) return;
    var step = btn.closest('.fstep'), sec = area, old = before.slice();
    if (!sec) return;
    function follow() {
      area = sec; before = old;
      var fresh = shown().filter(function (x) { return before.indexOf(x) < 0; });
      if (!fresh.length) return;
      var top = Infinity, bottom = -Infinity;
      fresh.forEach(function (x) { var r = x.getBoundingClientRect(); if (!r.height) return; top = Math.min(top, r.top); bottom = Math.max(bottom, r.bottom); });
      if (bottom <= window.innerHeight - 16) return;
      var room = top - 72 - 16;
      /* בשלבי הזיהוי: התשובה שנבחרה עולה למעלה והשאלה הבאה מופיעה מתחתיה */
      if (step && fresh.some(function (x) { return x.classList.contains('fstep'); })) room = step.querySelector('.fouts').getBoundingClientRect().top - 72 - 20;
      var dy = Math.min(bottom - window.innerHeight + 28, room);
      if (dy > 0) window.scrollBy({ top: dy, behavior: 'smooth' });
      old = old.concat(fresh);
    }
    setTimeout(follow, 600);
    setTimeout(follow, 1500); /* תוכן שנפתח בהשהיה, למשל שאלת הבדיקה ב-IVR */
  });
})();

/* סיבל: ההסבר נפתח כבועה ליד המספר שנלחץ */
(function () {
  var sib = document.querySelector('.sib2'), exp = document.getElementById('sibExp');
  if (!sib || !exp) return;
  var last = sib.querySelector('.hot[data-hot="0"]');
  function place(h) {
    if (!h || window.innerWidth <= 700) { exp.style.left = exp.style.top = ''; return; }
    var sr = sib.getBoundingClientRect(), hr = h.getBoundingClientRect();
    if (!sr.width) return;
    var W = sib.clientWidth, w = exp.offsetWidth, eh = exp.offsetHeight;
    var k = sr.width / sib.offsetWidth || 1; /* יחס ההגדלה במסכים גדולים */
    var cx = (hr.left + hr.width / 2 - sr.left) / k, top = (hr.top - sr.top) / k, bot = (hr.bottom - sr.top) / k;
    var left = Math.max(10, Math.min(W - w - 10, cx - w / 2));
    var shot = sib.querySelector('.shot'), inShot = shot.contains(h);
    var below = inShot && (bot + 14 + eh <= shot.offsetHeight || top - 14 - eh < 0);
    exp.classList.toggle('below', below); exp.classList.toggle('above', !below);
    exp.style.left = left + 'px'; exp.style.top = (below ? bot + 14 : top - 14 - eh) + 'px';
    exp.style.setProperty('--ax', Math.max(18, Math.min(w - 18, cx - left)) + 'px');
  }
  sib.addEventListener('click', function (e) { var h = e.target.closest('.hot'); if (h) { last = h; requestAnimationFrame(function () { place(h); }); } });
  window.addEventListener('resize', function () { setTimeout(function () { place(last); }, 120); });
  if ('ResizeObserver' in window) new ResizeObserver(function () { place(last); }).observe(sib);
})();
