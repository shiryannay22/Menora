
/* הורדת הסיכום כקובץ PDF */
(function () {
  
  var btn = document.getElementById('pdfBtn'); if (!btn) return;
  btn.addEventListener('click', function () {
    var a = document.createElement('a'); a.href = 'pdf/summary.pdf'; a.download = 'קו ההגנה הראשון - סיכום.pdf';
    document.body.appendChild(a); a.click(); a.remove();
  });
})();
