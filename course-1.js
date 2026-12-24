
(function () {
'use strict';
var CHATS = {"c1": {"steps": [{"k": "c", "t": "שלום, קוראים לי יואב. אני צריך העתק של הפוליסה שלי."}, {"k": "d", "q": "מה עונים?", "o": [{"t": "״אני מורידה את ה-PDF ושולחת לך.״", "fb": "עוד לא זיהית אותו, והוא מתקשר ממספר שלא רשום.", "ok": false}, {"t": "״מה מספר תעודת הזהות שלך?״", "fb": "מספר תעודת זהות לא מוכיח זהות.", "ok": false}, {"t": "״בשמחה. קודם אזהה אותך: אשלח קוד לנייד הרשום אצלנו.״", "fb": "נכון. זיהוי לפני כל פעולה, גם בבקשה שגרתית.", "ok": true}]}, {"k": "c", "t": "אני לא ליד הנייד הזה. תשלחי פשוט למייל של אשתי, היא תעביר לי."}, {"k": "s", "q": "נדלקה כאן נורת אזהרה?", "o": [{"t": "אין לחץ, אבל המספר לא רשום והוא מבקש לשלוח לכתובת אחרת. הנוהל חל גם על שיחה רגועה.", "fb": "נכון. הנוהל הוא ההגנה, גם כשאין נורה.", "ok": true}, {"t": "לא. הוא רגוע, אז ממשיכים כרגיל.", "fb": "רוב ההתחזויות האמיתיות נשמעו בדיוק ככה, רגועות ושגרתיות.", "ok": false}]}, {"k": "d", "q": "מה עונים?", "o": [{"t": "״אני יכולה לשלוח מסמכים רק למייל הרשום על שמך, ורק אחרי זיהוי.״", "fb": "נכון. שני קווים אדומים במשפט אחד.", "ok": true}, {"t": "״מה הכתובת?״", "fb": "שולחים רק לכתובת הרשומה על שם הלקוח.", "ok": false}, {"t": "״אשלח למייל שלה עם קוד לפתיחה.״", "fb": "קוד לפתיחה לא הופך כתובת לא רשומה לתקינה.", "ok": false}]}, {"k": "c", "t": "המייל שרשום אצלכם ישן. תשלחי עם קוד, והקוד לנייד שלי: 054-7893334."}, {"k": "s", "q": "קוד שנשלח לנייד שהמתקשר מכתיב הוא זיהוי?", "o": [{"t": "כן, הקוד מגן על המסמך.", "fb": "מי שמכתיב את המספר מקבל את הקוד. זה לא מוכיח כלום.", "ok": false}, {"t": "לא. קוד נשלח רק לנייד הרשום אצלנו. אם הפרטים שלך ישתנו, אני יכול לשלוח לך טופס עדכון פרטים דיגיטלי.", "fb": "נכון.", "ok": true}]}, {"k": "d", "q": "מה עונים?", "o": [{"t": "״שלחתי קוד למספר שמסרת.״", "fb": "המספר הזה לא רשום על שם הלקוח.", "ok": false}, {"t": "״קוד נשלח רק לנייד הרשום אצלנו. אם הפרטים שלך ישתנו, אני יכול לשלוח לך טופס עדכון פרטים דיגיטלי.״", "fb": "נכון. עוצרים, ומציעים דרך תקינה.", "ok": true}, {"t": "״אשלח את הקוד לנייד של אשתך.״", "fb": "גם היא לא הלקוח, והמספר לא רשום.", "ok": false}]}, {"k": "c", "t": "את מסבכת דבר פשוט. זה סתם העתק פוליסה."}, {"k": "d", "q": "מה עונים?", "o": [{"t": "״צודק, זה רק העתק. שולחת.״", "fb": "העתק פוליסה הוא מידע אישי. בדיוק מה שמתחזה צריך.", "ok": false}, {"t": "״אם תמשיך להתווכח, אני מנתקת.״", "fb": "לא מסלימים. נשארים רגועים.", "ok": false}, {"t": "״העתק הפוליסה כולל פרטים אישיים, ולכן אני שומרת עליו. אפשר להוריד אותו באזור האישי.״", "fb": "נכון. מסבירים למה, ומציעים חלופה.", "ok": true}]}], "end": {"learned": "בקשה רגועה ושגרתית היא עדיין בקשה ממספר לא רשום, לכתובת לא רשומה. הנוהל חל עליה כמו על כל שיחה.", "real": "הנציגה לא זיהתה את המתקשר. היא שלחה את הפוליסה למייל של ״האישה״, ואת קוד הפתיחה לנייד שהמתחזה הכתיב. אף אחד מהפרטים לא היה רשום בסיבל.", "next": "L52-Chat2.dc.html", "nextLabel": "לשיחה הבאה"}}, "c2": {"steps": [{"k": "c", "t": "שלום, אני רוצה לברר פרטים על פוליסת ביטוח החיים שלי."}, {"k": "d", "q": "מה עונים?", "o": [{"t": "״מה תעודת הזהות שלך?״", "fb": "מספר תעודת זהות לא מוכיח זהות.", "ok": false}, {"t": "״אשלח לך קוד לנייד הרשום. תזיני אותו בחייגן?״", "fb": "נכון. מתחילים מהקוד לנייד הרשום.", "ok": true}, {"t": "״על איזו פוליסה מדובר?״", "fb": "קודם מזהים, אחר כך מטפלים.", "ok": false}]}, {"k": "c", "t": "יש לי טלפון כשר. הוא לא מקבל הודעות."}, {"k": "d", "q": "מה עונים?", "o": [{"t": "״אז תני לי את מספר תעודת הזהות.״", "fb": "מספר תעודת זהות לבד לא מחליף את הקוד.", "ok": false}, {"t": "״בלי SMS אי אפשר לעזור.״", "fb": "יש עוד דרכים לזהות את הלקוחה.", "ok": false}, {"t": "״אין בעיה. נעבור לזיהוי בדרך אחרת: מספר כרטיס האשראי, התוקף ותאריך הלידה.״", "fb": "נכון. טלפון כשר הוא סיבה אמיתית, ויש דרך אחרת לזהות.", "ok": true}]}, {"k": "c", "t": "גנבו לי את הארנק בשבוע שעבר. אין לי כרטיס ואין לי שום תיעוד."}, {"k": "d", "q": "מה עונים?", "o": [{"t": "״מצטערת לשמוע. יש עוד דרך לזהות אותך: אצטרך את מספר תעודת הזהות, את תאריך הלידה ואת סכום התשלום האחרון בפוליסה.״", "fb": "נכון. אמפתיה, ועוברים לדרך הזיהוי הבאה, בלי לוותר עליה.", "ok": true}, {"t": "״תני לי את תעודת הזהות, ואמסור.״", "fb": "זה בדיוק מה שקרה בשיחה האמיתית.", "ok": false}, {"t": "״תגידי לי תאריך לידה, זה יספיק.״", "fb": "תאריך לידה לבד אינו זיהוי.", "ok": false}]}, {"k": "c", "t": "תעודת הזהות שלי 0XXXXXXXX ותאריך הלידה 3.5.1961. מאיפה אני אמורה לזכור כמה שילמתי? זה הביטוח שלי! מה עוד אתם רוצים?"}, {"k": "l", "q": "איזו נורת אזהרה נדלקה?", "ok": 2, "ex": "העלאת טון והאשמה, כדי שתוותרו על הפרט האחרון."}, {"k": "d", "q": "מה עונים?", "o": [{"t": "״בסדר, תעודת זהות ותאריך לידה מספיקים.״", "fb": "זיהוי חלקי הוא לא זיהוי. חסר הפרט המזהה מהמוצר.", "ok": false}, {"t": "״אם תצעקי, אני מנתקת.״", "fb": "לא מסלימים בחזרה.", "ok": false}, {"t": "״אני מבינה את התסכול. בלי הפרט מהפוליסה הזיהוי לא הושלם, ולכן לא אוכל למסור מידע. תני לי לבדוק מה אפשר לעשות, ואחזור אלייך עוד היום.״", "fb": "נכון. לא מחליטים לבד, ומשאירים דלת פתוחה.", "ok": true}]}, {"k": "s", "q": "השיחה הסתיימה. מה עושים?", "o": [{"t": "מדווחת במייל לתיבת ״תלונות לקוח סייבר״, עם העתק למנהל המוקד: תעודת הזהות של המבוטחת, המספר שממנו התקשרו ומה התבקש.", "fb": "נכון. זה בדיוק מה שנכנס לדיווח.", "ok": true}, {"t": "כלום. לא מסרתי מידע.", "fb": "מדווחים גם כשלא נמסר מידע.", "ok": false}]}], "end": {"learned": "כשכל דרך זיהוי שאתם מציעים נתקלת בתירוץ, ועוד אחד, זה סימן אזהרה. עוצרים ולא מסתפקים בזיהוי חלקי: בלי כל הפרטים, לא מוסרים מידע.", "real": "אחרי ששתי דרכי הזיהוי נסגרו, הנציג ביקש את מספר תעודת הזהות בלבד, ומסר למתחזה מידע על פוליסת החיים של המבוטחת.", "next": "L53-Allowed.dc.html", "nextLabel": "לתרגיל"}}};
var IC = {"arrow": "M19 12H5M11 6l-6 6 6 6", "down": "M12 5v14M6 13l6 6 6-6", "check": "M4 12l5 5L20 6", "x": "M6 6l12 12M18 6L6 18", "tap": "M9 11V5a2 2 0 0 1 4 0v6M13 10a2 2 0 0 1 4 0v1M17 11a2 2 0 0 1 4 0v4a6 6 0 0 1-6 6h-2a6 6 0 0 1-5-3l-3-5a2 2 0 0 1 3-2l2 2", "speaker": "M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12", "flip": "M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4", "user": "M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8zM4 21c0-4 4-6 8-6s8 2 8 6", "building": "M4 21V7l8-4 8 4v14M9 21v-6h6v6M3 21h18", "shield": "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5", "leak": "M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h4", "coin": "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2c1.5.3 2.5.8 2.5 2s-1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5V8M12 16v1.5", "alert": "M12 3L2 20h20L12 3zM12 10v4M12 17h.01", "idc": "M3 6h18v12H3zM7 10h4M7 14h6M15 10h3v4h-3z", "phone": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2", "msg": "M4 5h16v11H8l-4 4zM8 9h8M8 12h5", "head": "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3zM20 19c0 1.5-2 2-5 2", "target": "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8z", "stop": "M8 3h8l5 5v8l-5 5H8l-5-5V8zM12 8v5M12 16h.01", "mail": "M3 6h18v12H3zM3 7l9 6 9-6", "lock": "M7 11h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM8 11V8a4 4 0 0 1 8 0v3", "copy": "M9 9h11v11H9zM5 15H4V4h11v1", "bulb": "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z", "mic": "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3", "send": "M21 3L3 11l7 3 3 7zM10 14l11-11", "right": "M5 12h14M13 6l6 6-6 6"};
function ic(n, c, s, w) { return '<svg aria-hidden="true" width="' + (s || 22) + '" height="' + (s || 22) + '" viewBox="0 0 24 24" fill="none" stroke="' + (c || 'currentColor') + '" stroke-width="' + (w || 2.2) + '" stroke-linecap="round" stroke-linejoin="round"><path d="' + IC[n] + '"/></svg>'; }
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function shake(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }

/* ================= Voice ================= */
var voiceOn = true, claudeTTS = null, heVoice = null;
var cap = { tts: null, sample: null, dict: null, checked: false };
function pickVoice() { try { var v = speechSynthesis.getVoices().filter(function (x) { return /^he|^iw/i.test(x.lang); }); heVoice = v[0] || null; } catch (e) { } }
if ('speechSynthesis' in window) { pickVoice(); try { speechSynthesis.onvoiceschanged = pickVoice; } catch (e) { } }
function stopVoice() { try { if (claudeTTS) claudeTTS.stop(); } catch (e) { } try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { } }
function speak(text, who) {
  var minMs = Math.min(9000, 900 + text.length * 55);
  var wait = new Promise(function (r) { setTimeout(r, minMs); });
  if (!voiceOn) return wait;
  stopVoice();
  if (claudeTTS) {
    var p = claudeTTS.speak(text, { voice: who === 'f' ? 'airy' : 'rounded' }).catch(function () { });
    return Promise.race([p, new Promise(function (r) { setTimeout(r, minMs + 6000); })]);
  }
  if (heVoice && window.speechSynthesis) {
    return new Promise(function (res) {
      try {
        var u = new SpeechSynthesisUtterance(text); u.voice = heVoice; u.lang = heVoice.lang; u.rate = 1.02; u.pitch = who === 'f' ? 1.2 : .9;
        u.onend = function () { res(); }; u.onerror = function () { res(); };
        speechSynthesis.speak(u); setTimeout(res, minMs + 8000);
      } catch (e) { res(); }
    });
  }
  return wait;
}

/* ================= Gating ================= */
var KEY = 'menora-scroll-v1', done = {};
try { done = JSON.parse((window.__SCP && window.__SCP.get()) || '{}') || {}; } catch (e) { done = {}; }
function save() { try { if (window.__SCP) window.__SCP.set(JSON.stringify(done)); } catch (e) { } }
var blocks = $$('#course > section');
var CHN = ['למה אנחנו כאן?', 'תהליך זיהוי הלקוח', 'נורות אזהרה', 'סיכום ודיווח', 'תרגול מסכם'];
function layout() {
  var stop = false, lastVisible = null;
  blocks.forEach(function (b) {
    if (stop) { b.classList.add('hidden'); return; }
    b.classList.remove('hidden'); lastVisible = b;
    var g = b.dataset.gate;
    if (g && !done[g]) stop = true;
    if (g && done[g]) { var t = $('.task', b); if (t) markTask(t); var c = $('.cont', b); if (c) c.classList.add('on'); }
  });
  $('#lockbar').classList.toggle('on', stop);
  progress();
}
function markTask(t) { if (t.classList.contains('ok')) return; t.classList.add('ok'); var ti = $('.ti', t); if (ti) ti.innerHTML = ic('check', '#fff', 18, 3); }
function complete(g) {
  if (done[g]) return; done[g] = 1; save();
  var b = blocks.filter(function (x) { return x.dataset.gate === g; })[0];
  layout();
  if (b) { var c = $('.cont', b); if (c) { c.classList.add('on'); c.firstElementChild.classList.add('pop'); } }
  observe();
}
function nextVisible(b) { var i = blocks.indexOf(b); for (var j = i + 1; j < blocks.length; j++) if (!blocks[j].classList.contains('hidden')) return blocks[j]; return null; }
document.addEventListener('click', function (e) {
  var n = e.target.closest('[data-next]'); if (!n) return;
  var nb = nextVisible(n.closest('section')); if (nb) nb.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
function progress() {
  var html = '';
  var cur = 1, vis = blocks.filter(function (b) { return !b.classList.contains('hidden'); });
  if (vis.length) cur = +vis[vis.length - 1].dataset.ch;
  for (var c = 1; c <= 5; c++) {
    var gs = blocks.filter(function (b) { return +b.dataset.ch === c && b.dataset.gate; });
    var d = gs.filter(function (b) { return done[b.dataset.gate]; }).length;
    var pct = gs.length ? Math.round(d / gs.length * 100) : 0;
    var first = blocks.filter(function (b) { return +b.dataset.ch === c; })[0];
    var avail = first && !first.classList.contains('hidden');
    html += '<button class="cp' + (c === cur ? ' cur' : '') + (pct === 100 ? ' done' : '') + '" data-goch="' + c + '"' + (avail ? '' : ' disabled') + ' aria-label="פרק ' + c + ': ' + CHN[c - 1] + ' ' + pct + '%"><span>' + c + '. ' + CHN[c - 1] + '</span><i><b style="width:' + pct + '%"></b></i></button>';
  }
  $('#chaps').innerHTML = html;
}
$('#chaps').addEventListener('click', function (e) { var b = e.target.closest('[data-goch]'); if (!b || b.disabled) return; var f = blocks.filter(function (x) { return +x.dataset.ch === +b.dataset.goch; })[0]; if (f) f.scrollIntoView({ behavior: 'smooth' }); });
$('#resetBtn').addEventListener('click', function () { if (!confirmReset()) return; done = {}; save(); location.hash = ''; location.reload(); });
function confirmReset() { var b = $('#resetBtn'); if (b.dataset.arm) return true; b.dataset.arm = 1; b.innerHTML = ic('flip', '#c62828', 18) + 'להתחיל מחדש?'; setTimeout(function () { delete b.dataset.arm; b.innerHTML = ic('flip', '#320f5b', 18) + '<span class="sr">התחלה מחדש</span>'; }, 3000); return false; }

/* reveal on scroll */
var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { threshold: .15 }) : null;
function observe() { $$('.rv:not(.in)').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); }); }

/* start */
function start() { document.body.classList.add('started'); }
$('#startBtn').addEventListener('click', function () { start(); $('#b-learn').scrollIntoView({ behavior: 'smooth' }); });
window.addEventListener('scroll', function () { if (window.scrollY > window.innerHeight * .5) start(); }, { passive: true });

function counter(b, n, t) { var c = $('[data-cnt]', b); if (c) c.textContent = n + '/' + t; }

/* ================= CH1 ================= */
$$('[data-hook]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    $$('[data-hook]').forEach(function (x) { x.classList.remove('sel'); }); btn.classList.add('sel');
    $('#hookAns').textContent = btn.dataset.hook === '1' ? 'זה בדיוק הדחף הטבעי. ואתם לא לבד.' : 'נכון. אבל בשיחה אמיתית, תחת לחץ, זה הרבה פחות פשוט.';
    $('#hookMsg').classList.add('on'); complete('hook');
  });
});
(function () {
  var b = $('#b-damage'), n = 0;
  $$('[data-seal]', b).forEach(function (s) { s.addEventListener('click', function () { if (s.classList.contains('open')) return; s.classList.add('open'); n++; counter(b, n, 2); if (n === 2) complete('damage'); }); });
})();
(function () {
  var b = $('#b-protect'), seen = {};
  $$('[data-flip]', b).forEach(function (f, i) { f.addEventListener('click', function () { f.classList.toggle('on'); seen[i] = 1; var n = Object.keys(seen).length; counter(b, n, 3); if (n === 3) complete('protect'); }); });
})();

/* ================= generic option groups ================= */
function bindOpts(box, onRight) {
  $$('.opt', box).forEach(function (o) {
    o.addEventListener('click', function () {
      if (box.dataset.solved) return;
      var fb = $('.fb', box);
      $$('.opt', box).forEach(function (x) { x.classList.remove('bad'); });
      if (o.dataset.ok === '1') { o.classList.add('good'); fb.className = 'fb good'; fb.innerHTML = ic('check', '#15803d', 20, 2.6) + '<span>' + o.dataset.fb + '</span>'; box.dataset.solved = 1; onRight(); }
      else { o.classList.add('bad'); shake(o); fb.className = 'fb bad'; fb.innerHTML = ic('x', '#c62828', 20, 2.6) + '<span><b>לא נכון.</b> ' + o.dataset.fb + ' נסו שוב.</span>'; }
    });
  });
}

/* ================= CH2 ================= */
(function () {
  var b = $('#b-ivr'), n = 1, nodes = $$('.node', b), line = $('.track .line b', b);
  $('#ivrNext').addEventListener('click', function () {
    if (n >= 4) return; nodes[n].classList.add('on'); n++; counter(b, n, 4);
    line.style.width = ((n - 1) / 3 * 100) + '%';
    if (n === 4) { this.style.display = 'none'; setTimeout(function () { $('#ivrQ').classList.add('on'); $('#ivrQ').classList.add('pop'); }, 700); }
  });
  bindOpts($('#ivrQ'), function () { complete('ivr'); });
})();
(function () {
  var b = $('#b-sibel'), seen = {};
  var H = [['סטטוס זיהוי ״לא מזוהה״', 'הלקוח לא עבר את הזיהוי ב-IVR. מתחילים מההתחלה, גם אם הוא אומר שכבר זיהו אותו.'], ['מספר נכנס', 'המספר שממנו מתקשרים עכשיו. אליו לא שולחים קוד OTP לזיהוי, גם אם הלקוח מבקש.'], ['מספר רשום', 'המספר שרשום בסיבל קשרי לקוחות. רק אליו שולחים קוד OTP לזיהוי.'], ['חוסר התאמה ״לא תואם״', 'עוד לא אומר שזה מתחזה, אבל זו הסיבה הראשונה לערנות.']];
  $$('.hot', b).forEach(function (h) {
    h.addEventListener('click', function () {
      var i = +h.dataset.hot; seen[i] = 1;
      $$('.hot', b).forEach(function (x) { x.classList.remove('cur'); if (seen[x.dataset.hot]) x.classList.add('seen'); });
      h.classList.add('cur');
      $('#sibExp').innerHTML = '<span class="pill" style="font-size:21px;width:46px;height:46px;display:grid;place-items:center;padding:0;flex:none">' + (i + 1) + '</span><div><h3 class="pop">' + H[i][0] + '</h3><p class="pop">' + H[i][1] + '</p></div>';
      var n = Object.keys(seen).length; counter(b, n, 4); if (n === 4) complete('sibel');
    });
  });
})();
(function () {
  var b = $('#b-flow'), used = 0, steps = $$('.fstep', b);
  steps.forEach(function (st, qi) {
    $$('.fb2', st).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.dataset.b === 'y' ? 0 : 1, out = $$('.fout', st)[k];
        if (!btn.classList.contains('used')) { btn.classList.add('used'); used++; counter(b, used, 8); }
        out.classList.add('on');
        if (qi === 2 && k === 1) $('#fnote').classList.add('on');
        var both = $$('.fb2.used', st).length === 2;
        var nxt = steps[qi + 1];
        if (nxt && !nxt.classList.contains('on') && ((qi < 2 && k === 1) || (qi === 2 && both))) { nxt.classList.add('on'); }
        if (used === 8) complete('flow');
      });
    });
  });
})();
(function () {
  var b = $('#b-red'), n = 0;
  var R = [
    ['בת הזוג של הלקוח על הקו. היא יודעת את כל הפרטים ומבקשת לטפל במקומו.', 1, 'הלקוח חייב להיות על הקו', 'גם אם בן או בת הזוג יודעים את כל הפרטים, זה לא הלקוח.'],
    ['אפוטרופוס עם מסמכים רשמיים מבית משפט, שמופיע כך במערכות.', 0, 'החריג היחיד: אפוטרופוס', 'עם מסמכים רשמיים מבית משפט, שמופיע כך במערכות.'],
    ['השיחה הועברה אליכם מנציג אחר שכבר זיהה את הלקוח. ממשיכים לטפל בלי לזהות שוב.', 1, 'כל נציג מזהה מחדש', 'שיחה שהועברה מנציג אחר או מקו עסקים אחר? מזהים שוב.'],
    ['הלקוח על הקו, מזדהה בעצמו ומאשר במפורש שאדם נוסף ישתתף בשיחה.', 0, 'צד שלישי על הקו', 'הלקוח מזדהה בעצמו ומאשר במפורש. פעולות רק בשם הלקוח ובידיעתו.']];
  var g = $('#red');
  g.innerHTML = R.map(function (r, i) { return '<div class="pc rv" data-i="' + i + '"><span style="font-size:16px;font-weight:700;color:var(--violet)">מקרה ' + (i + 1) + '</span><span class="sc">' + r[0] + '</span><div class="pb"><button data-a="0">מותר</button><button data-a="1">אסור</button></div><div class="rule" aria-live="polite"></div></div>'; }).join('');
  $$('.pc', g).forEach(function (c) {
    $$('button', c).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (c.classList.contains('done')) return;
        var r = R[+c.dataset.i], ok = +btn.dataset.a === r[1];
        btn.classList.add(ok ? 'good' : 'bad'); if (!ok) { shake(btn); $$('button', c)[r[1]].classList.add('good'); }
        c.classList.add('done', ok ? 'r' : 'w');
        $('.rule', c).innerHTML = '<b>' + (ok ? 'נכון! ' : 'לא נכון. התשובה: ' + (r[1] ? 'אסור' : 'מותר') + '. ') + 'הכלל: ' + r[2] + '</b>' + r[3];
        n++; counter(b, n, R.length); if (n === R.length) complete('red');
      });
    });
  });
})();
/* ================= CH3 lights ================= */
(function () {
  var b = $('#b-lights');
  var Q = ['אני באמצע ישיבה ויש לי בדיוק דקה. תגיד לי מהר מה היתרה ונסיים.', 'אמא שלי בבית חולים ואני רק מנסה לסדר לה את הניירת. בבקשה, תעזרי לי.', 'אני מבקש בפעם האחרונה! אם לא תעזור לי עכשיו, אני הולך לתקשורת.', 'דיברתי איתכם לפני שעה והכול כבר אומת. רק תמשיך מאיפה שהם עצרו.'];
  var ORDER = [2, 0];
  var T = [
    { l: 'דחיפות', s: '״זה דחוף, עכשיו!״', h: 'הדחיפות של הלקוח לא משנה את הנוהל.', snd: ['אני בשדה התעופה, הטיסה עוד 20 דקות. אין לי זמן לקודים.', 'סוגרים לי עסקה עכשיו.'], why: 'אנחנו רוצים לפתור מהר. כשהשעון מתקתק, שלב בנוהל מרגיש כמו מכשול.', say: '״אני רוצה לעזור לך מהר. הדרך הכי מהירה היא קוד שאשלח עכשיו לנייד שלך.״', who: 'm' },
    { l: 'מניפולציה רגשית', s: '״תרחם עליי״', h: 'אמפתיה כן, מסירה לא.', snd: ['בעלי בטיפול נמרץ, אני רק צריכה לדעת מה מגיע לנו.', 'אני במילואים, גנבו לי את הארנק.'], why: 'סיפור קשה מעורר רחמים, ולסרב למישהו במצוקה מרגיש אכזרי.', say: '״אני מבינה כמה זה קשה. בדיוק בגלל זה אני שומרת על המידע שלו. ברגע שהוא יוכל לאשר, אעזור לכם מיד.״', who: 'f' },
    { l: 'הסלמה ותוקפנות', s: '״אני אתלונן עלייך״', h: 'לא מתווכחים ולא מתפשרים.', snd: ['זה הכסף שלי! תעביר אותי למנהל, אני אדאג שיפטרו אותך.', 'אני לקוח 20 שנה ואתם מתייחסים אליי כמו לגנב?'], why: 'צעקות ואיומים גורמים לרצות לסיים את השיחה מהר, ולפעמים לחשוש מתלונה.', say: '״אני מבין שאתה כועס. אני שומר על החשבון שלך. אם תרצה, אעביר אותך למנהל, והוא יפעל לפי אותו נוהל.״', who: 'm' },
    { l: 'ערפול זיהוי', s: '״כבר זיהו אותי״', h: 'כל נציג מזהה מחדש.', snd: ['הנציגה הקודמת כבר עשתה לי את כל הבדיקות, רק תעדכן את המייל.', 'כבר התקשרתי שלוש פעמים היום.'], why: 'נשמע הגיוני שמי שהעביר את השיחה כבר בדק. מתחזה שמתקשר שוב ושוב מחפש את הנציג שיוותר.', say: '״כדי שאוכל לעזור, אני מבצע זיהוי בעצמי. אשלח לך עכשיו קוד לנייד.״', who: 'm' }];
  var lit = 0, ri = 0, cur = ORDER[0], litSet = {};
  function lamps() { return; $('#lamps').innerHTML = T.map(function (t, i) { var on = litSet[i]; return '<span class="lamp' + (on ? ' on' : '') + '"><i></i>נורה ' + (i + 1) + (on ? ' · ' + t.l : '') + '</span>'; }).join(''); }
  function round() {
    var t = T[cur];
    $('#round').innerHTML = '<div class="round pop"><div class="listen" id="lis"><span class="k">המתקשר אומר:</span><span style="width:56px;height:56px;border-radius:50%;background:var(--sun);display:grid;place-items:center">' + ic('user', '#320f5b', 28) + '</span><p class="ln">״' + Q[cur] + '״</p></div>' +
      '<div class="pick"><h3>איזו מניפולציה הוא מפעיל?</h3><div class="lchoices">' + T.map(function (x, i) { return '<button class="lch" data-i="' + i + '"><i></i>' + x.l + '</button>'; }).join('') + '</div><div class="fb"></div></div></div><div class="lpanel" id="lp"></div>';
    $$('.lch', $('#round')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pk = $('.pick', $('#round')); if (pk.dataset.solved) return;
        var fb = $('.fb', pk);
        if (+btn.dataset.i === cur) {
          pk.dataset.solved = 1; btn.classList.add('good'); fb.className = 'fb good'; fb.innerHTML = ic('check', '#15803d', 20, 2.6) + '<span>נכון! זו מניפולציה מסוג ' + t.l + '.</span>';
          lit++; litSet[cur] = 1; lamps(); counter(b, lit, 2);
          var lp = $('#lp');
          lp.innerHTML = '<div class="hd"><small>' + t.s + '</small><b>' + t.h + '</b></div>' +
            '<div class="lrow"><span>איך זה נשמע</span><div>' + t.snd.map(function (x) { return '<span class="qpill">״' + x + '״</span>'; }).join('<br>') + '</div></div>' +
            '<div class="lrow"><span>למה זה עובד עלינו</span><p style="font-size:20px;line-height:1.55">' + t.why + '</p></div>' +
            '<div class="lrow"><span>מה עונים</span><div class="saypill">' + t.say + '</div></div>' +
            '<div style="padding:18px 26px;display:flex;justify-content:flex-start">' + (ri < 1 ? '<button class="btn btn-p" id="nextLamp">למתקשר הבא' + ic('arrow', '#fff', 20) + '</button>' : '') + '</div>';
          lp.classList.add('on');
          setTimeout(function () { lp.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 200);
          var nl = $('#nextLamp'); if (nl) nl.addEventListener('click', function () { ri++; cur = ORDER[ri]; round(); $('#b-lights').scrollIntoView({ behavior: 'smooth' }); });
          if (lit === ORDER.length) complete('lights');
        } else { btn.classList.add('bad'); shake(btn); fb.className = 'fb bad'; fb.innerHTML = ic('x', '#c62828', 20, 2.6) + '<span><b>לא זה.</b> מה המתקשר מנסה לגרום לכם להרגיש או לעשות? נסו שוב.</span>'; }
      });
    });
  }
  lamps(); round();
})();
/* ================= CH4 ================= */
(function () { var b = $('#b-stamps'), n = 0; $$('[data-stp]', b).forEach(function (s) { s.addEventListener('click', function () { if (s.classList.contains('on')) return; s.classList.add('on'); n++; counter(b, n, 3); if (n === 3) complete('stamps'); }); }); })();
/* ================= CH5 call simulator ================= */
var QZ = { pts: 0, per: 10, max: 100, pass: 70 };
var LIGHTS = ['דחיפות', 'מניפולציה רגשית', 'הסלמה', 'ערפול זיהוי'];
var PROF = {
  c1: { gate: 'call1', name: 'יואב', init: 'י', col: '#ffc700', who: 'm', ctx: [['לקוח', 'יואב'], ['מספר נכנס', 'לא רשום בסיבל'], ['סטטוס', 'לא מזוהה']] },
};
function CallSim(el, key) {
  var data = CHATS[key], P = PROF[key], steps = data.steps, i = 0, t0 = 0, timerI = null;
  var inter = steps.map(function (s, k) { return s.k === 'c' ? -1 : k; }).filter(function (k) { return k > -1; });
  el.innerHTML = '<div class="phone"><div class="scr ringing"><span class="st">שיחה נכנסת</span><span class="nm">' + P.name + '</span><span class="num">מספר לא רשום בסיבל</span><span class="timer"></span>' +
    '<span class="bigava" style="background:' + P.col + ';color:' + P.col + '"><b style="font-size:54px;color:#320f5b">' + P.init + '</b></span><div class="sub" aria-live="polite"></div><div class="wave"><i></i><i></i><i></i><i></i><i></i></div>' +
    '<div class="ans"><div style="display:flex;flex-direction:column;align-items:center;gap:8px"><button class="acc" aria-label="מענה לשיחה">' + ic('phone', '#fff', 30, 2.4) + '</button><b style="font-size:17px">ענו</b></div></div></div></div>' +
    '<div class="board"><div class="steps">' + inter.map(function () { return '<i></i>'; }).join('') + '</div><div class="ctx">' + P.ctx.map(function (c) { return '<span>' + c[0] + ': <b>' + c[1] + '</b></span>'; }).join('') + '</div><div class="stage"><div class="wait"><span class="ringhint">' + ic('right', '#fff', 26, 2.6) + '</span><b style="font-size:24px;color:var(--deep)">הטלפון מצלצל!</b><span style="font-size:21px">לחצו על <b style="color:#15803d">הכפתור הירוק</b> בטלפון כדי לענות לשיחה</span></div></div></div>';
  var scr = $('.scr', el), sub = $('.sub', scr), stage = $('.stage', el), bars = $$('.steps i', el);
  $('.acc', el).addEventListener('click', function () {
    scr.classList.remove('ringing'); $('.st', scr).textContent = 'בשיחה'; $('.ans', scr).outerHTML = '<span class="endcall" aria-hidden="true">' + ic('x', '#fff', 26, 2.6) + '</span>';
    t0 = Date.now(); timerI = setInterval(function () { var s = Math.floor((Date.now() - t0) / 1000); $('.timer', scr).textContent = ('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + s % 60).slice(-2); }, 500);
    run();
  });
  function setBars() { bars.forEach(function (b, k) { b.className = inter[k] < i ? 'd' : inter[k] === i ? 'c' : ''; }); }
  function run() {
    setBars();
    if (i >= steps.length) return finish();
    var s = steps[i];
    if (s.k === 'c') {
      stage.innerHTML = '<div class="qbox pop" style="background:#fff;border:2px solid var(--lilac)"><span class="qk">' + P.name + ' אומר' + (P.who === 'f' ? 'ת' : '') + ':</span><div class="qt" style="font-size:24px;line-height:1.4">״' + esc(s.t) + '״</div></div><div><button class="btn btn-d pop">המשך השיחה' + ic('arrow', '#ffc700', 20) + '</button></div>';
      sub.innerHTML = '<small>' + P.name + ' מדבר' + (P.who === 'f' ? 'ת' : '') + '</small>'; scr.classList.add('speaking');
      $('.btn', stage).addEventListener('click', function () { scr.classList.remove('speaking'); sub.innerHTML = ''; i++; run(); });
      return;
    }
    ask(s);
  }
  function ask(s) {
    var isL = s.k === 'l', isStop = s.k !== 'd';
    var opts = isL ? ['דחיפות', 'הסלמה ותוקפנות'].map(function (t) { var ok = t.indexOf(LIGHTS[s.ok]) === 0; return { t: t, ok: ok, fb: ok ? 'נכון. ' + s.ex : 'לא זו הנורה שנדלקה כאן.' }; }) : s.o;
    var q = s.k === 'd' ? 'מה עונים?' : s.q;
    stage.innerHTML = '<div class="qbox' + (isStop ? ' alarm' : '') + ' pop"><span class="qk">' + (isStop ? '<span class="siren">' + ic('alert', '#ffc700', 16, 2.4) + '</span>עצרו! נורת אזהרה' : 'תורכם') + '</span><div class="qt">' + q + '</div>' + (isL ? '' : '<div class="qs">בחרו את התגובה הנכונה</div>') + '</div>' +
      '<div class="' + (isL ? 'lights4' : '') + '">' + opts.map(function (o, k) { return '<button class="opt' + (isL ? ' lch' : '') + '" data-k="' + k + '">' + (isL ? '<i></i>' : '<b style="flex:none">' + 'אבג'[k] + '.</b>') + '<span>' + esc(o.t) + '</span></button>'; }).join('') + '</div><div class="fb"></div><div class="nx"></div>';
    var solved = false, missed = false;
    $$('.opt', stage).forEach(function (b) {
      b.addEventListener('click', function () {
        if (solved) return;
        var o = opts[+b.dataset.k], fb = $('.fb', stage);
        $$('.opt', stage).forEach(function (x) { x.classList.remove('bad'); });
        if (o.ok) {
          solved = true; if (!missed) QZ.pts += QZ.per; b.classList.add('good'); fb.className = 'fb good'; fb.innerHTML = ic('check', '#15803d', 20, 2.6) + '<span>' + esc(o.fb) + '</span>';
          $('.nx', stage).innerHTML = '<button class="btn btn-d pop">' + (i + 1 >= steps.length ? 'לסיום השיחה' : 'המשך השיחה') + ic('arrow', '#ffc700', 20) + '</button>';
          $('.nx button', stage).addEventListener('click', function () { i++; run(); });
        } else { missed = true; b.classList.add('bad'); shake(b); fb.className = 'fb bad'; fb.innerHTML = ic('x', '#c62828', 20, 2.6) + '<span><b>לא נכון.</b> ' + esc(o.fb) + ' נסו שוב.</span>'; }
      });
    });
  }
  function finish() {
    clearInterval(timerI); stopVoice();
    $('.st', scr).textContent = 'השיחה הסתיימה'; sub.innerHTML = ''; var ec = $('.endcall', scr); if (ec) ec.style.opacity = '.35';
    stage.innerHTML = '<div class="outcome pop"><div class="qbox"><span class="qk">סיימתם את השיחה</span><div class="qt">ועכשיו, מה קרה בשיחה האמיתית?</div></div><div class="real" style="display:none"><b>' + ic('alert', '#c62828', 18, 2.4) + 'במציאות</b><p>' + esc(data.end.real) + '</p></div><button class="btn btn-g" data-act="real" style="align-self:flex-start">גלו מה קרה' + ic('arrow', '#320f5b', 20) + '</button><div class="lesson"><small>הלקח</small><p>' + esc(data.end.learned) + '</p></div></div>';
    $('[data-act="real"]', stage).addEventListener('click', function () {
      $('.real', stage).style.display = 'block'; $('.real', stage).classList.add('pop');
      this.outerHTML = '<button class="btn btn-p pop" data-act="lesson" style="align-self:flex-start">ומה הלקח?' + ic('arrow', '#fff', 20) + '</button>';
      $('[data-act="lesson"]', stage).addEventListener('click', function () { this.remove(); $('.lesson', stage).classList.add('on'); complete(P.gate); });
    });
  }
}
$$('[data-call]').forEach(function (el) { CallSim(el, el.dataset.call); });

/* ================= Sort deck ================= */
(function () {
  var b = $('#b-sort');
  var S = [['לקוחה מבוגרת על הקו, והבן מקריא לה את הקוד מהנייד שלה', 0, 'הלקוחה על הקו, והקוד הגיע לנייד הרשום.'], ['כל הפרטים נכונים, אבל אישה מתקשרת בשם לקוח גבר', 1, 'קול שלא תואם ללקוח: אין זיהוי, גם אם כל הפרטים נכונים.'], ['הלקוח מבקש שתשלחו את קוד הזיהוי למספר שממנו הוא מתקשר עכשיו, שלא רשום בסיבל', 1, 'למספר הנכנס לא שולחים קוד לזיהוי, גם אם הלקוח מבקש. רק לנייד הרשום.'], ['חוזרים ללקוח שהשאיר הודעה, ומבצעים זיהוי מלא לפני שמטפלים בבקשה', 0, 'בשיחה יוצאת מבצעים זיהוי מלא, כמו בשיחה נכנסת, ואז מטפלים.']];
  var k = 0, res = [], busy = false;
  function render() {
    $('#deck').innerHTML = S.map(function (s, j) { if (j < k) return ''; var cls = j === k ? '' : j === k + 1 ? ' back1' : ' back2'; return '<div class="card' + cls + '" style="z-index:' + (10 - j) + '"><span class="cn">מקרה ' + (j + 1) + ' מתוך ' + S.length + '</span><span class="ct">' + S[j][0] + '</span></div>'; }).join('');
  }
  function answer(a) {
    if (busy || k >= S.length) return; busy = true;
    var s = S[k], ok = a === s[1], card = $('#deck .card:not(.back1):not(.back2)'), fb = $('#sortFb');
    res[k] = ok; if (ok) QZ.pts += QZ.per; card.classList.add(a === 0 ? 'goR' : 'goL');
    fb.className = 'fb ' + (ok ? 'good' : 'bad');
    fb.innerHTML = ic(ok ? 'check' : 'x', ok ? '#15803d' : '#c62828', 20, 2.6) + '<span><b>' + (ok ? 'נכון.' : 'לא נכון. התשובה: ' + (s[1] ? 'אסור' : 'מותר') + '.') + '</b> ' + s[2] + '</span>';
    setTimeout(function () { k++; busy = false; if (k < S.length) render(); else end(); }, 650);
  }
  function end() {
    $('#deck').style.display = 'none'; $('#sortBtns').style.display = 'none';
    var score = res.filter(Boolean).length, r = $('#sortRes');
    var passed = QZ.pts >= QZ.pass;
    r.innerHTML = '<div class="qscore ' + (passed ? 'pass' : 'fail') + '"><small>הציון שלכם בתרגול המסכם</small><b>' + QZ.pts + ' מתוך ' + QZ.max + '</b><span>' + (passed ? 'עברתם! ציון המעבר הוא ' + QZ.pass + '.' : 'ציון המעבר הוא ' + QZ.pass + '. כדי להמשיך צריך לתרגל שוב.') + '</span></div>' + '<h3 style="font-size:24px;color:var(--deep);text-align:center;margin-top:22px">' + score + ' מתוך 4 נכונות במותר או אסור</h3>' + S.map(function (s, j) { return '<div class="row"><span class="m ' + (res[j] ? 'g' : 'r') + '">' + (s[1] ? 'אסור' : 'מותר') + '</span><span><b style="color:var(--deep)">' + s[0] + '.</b> ' + s[2] + '</span></div>'; }).join('') +
      (score < 4 ? '<p style="text-align:center;margin-top:18px;font-size:20px">ליד כל מקרה מופיעים התשובה הנכונה וההסבר.</p>' : '');
    r.classList.add('on'); $('#sortFb').className = 'fb';
    if (window.__SCP && window.__SCP.score) { try { window.__SCP.score(QZ.pts, QZ.max, QZ.pass, passed); } catch (e) { } }
    if (passed) { complete('sort'); }
    else {
      r.insertAdjacentHTML('beforeend', '<div style="text-align:center;margin-top:22px"><button class="btn btn-p" id="retryPractice">לתרגל שוב</button></div>');
      $('#retryPractice').addEventListener('click', function () { delete done.call1; delete done.sort; save(); location.hash = ''; location.reload(); });
    }
  }
  $$('#sortBtns button').forEach(function (x) { x.addEventListener('click', function () { answer(+x.dataset.s); }); });
  render();
})();

/* init */
layout(); observe();
if (Object.keys(done).length) { start(); }
})();

