
/* SCORM 2004: דיווח סיום ל-LMS כשמגיעים למסך "כל הכבוד" */
(function () {
  var api = null, done = false, finished = false;
  function find(w) { var n = 0; while (w && !w.API_1484_11 && w.parent && w.parent !== w && n++ < 10) w = w.parent; return w && w.API_1484_11 ? w.API_1484_11 : null; }
  try { api = find(window) || (window.opener && find(window.opener)); } catch (e) { api = null; }
  function call(fn, a, b) { try { return api ? (b === undefined ? api[fn](a) : api[fn](a, b)) : ''; } catch (e) { return ''; } }
  if (api) {
    call('Initialize', '');
    var st = String(call('GetValue', 'cmi.completion_status'));
    if (st === 'completed') done = true;
    else { call('SetValue', 'cmi.completion_status', 'incomplete'); call('SetValue', 'cmi.exit', 'suspend'); call('Commit', ''); }
  }

  window.__SCP = {
    get: function () { return api ? String(call('GetValue', 'cmi.suspend_data') || '') : ''; },
    set: function (v) { if (api) { call('SetValue', 'cmi.suspend_data', v); call('Commit', ''); } }
  };
  window.__SCP.score = function (raw, max, pass, passed) {
    call('SetValue', 'cmi.score.min', '0'); call('SetValue', 'cmi.score.max', String(max)); call('SetValue', 'cmi.score.raw', String(raw)); call('SetValue', 'cmi.score.scaled', String(raw / max));
    call('SetValue', 'cmi.success_status', passed ? 'passed' : 'failed'); call('Commit', '');
  };
  function complete() {
    if (done) return; done = true;
    call('SetValue', 'cmi.completion_status', 'completed'); call('SetValue', 'cmi.exit', 'normal'); call('Commit', '');
  }
  function finish() { if (finished || !api) return; finished = true; call('Commit', ''); call('Terminate', ''); }
  var end = document.getElementById('b-end');
  if (end && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && e.intersectionRatio > .4 && !end.classList.contains('hidden')) complete(); }); }, { threshold: [.4, .6] }).observe(end);
  }
  window.addEventListener('beforeunload', finish); window.addEventListener('pagehide', finish);
})();
