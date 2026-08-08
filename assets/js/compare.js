/* Öncesi / Sonrası geçiş çubuğu.
   Her iki versiyonun en üstüne kendini yerleştirir ve aynı sayfanın
   diğer hâline link verir. Eşleştirme dosya adından otomatik yapılır. */
(function () {
  'use strict';

  var path = location.pathname;
  var file = (path.split('/').pop() || 'index.html');
  if (!file || file.indexOf('.') === -1) file = 'index.html';

  var isBefore = /\/oncesi\//.test(path);
  var isAfter = /\/sonrasi\//.test(path);
  if (!isBefore && !isAfter) return; // giriş sayfasında gösterme

  var titles = {
    'index.html': 'Anasayfa',
    'hakkimizda.html': 'Hakkımızda',
    'cozumlerimiz.html': 'Çözümlerimiz',
    'iletisim.html': 'İletişim',
    'kvkk.html': 'KVKK'
  };
  var pageName = titles[file] || 'Sayfa';

  var bar = document.createElement('div');
  bar.className = 'compare-bar';
  bar.innerHTML =
    '<div class="compare-bar__inner">' +
      '<div class="compare-bar__label">' +
        '<span class="compare-bar__dot compare-bar__dot--' + (isBefore ? 'before' : 'after') + '"></span>' +
        '<span>' + (isBefore ? 'ÖNCESİ' : 'SONRASI') + '</span>' +
        '<span style="font-weight:400;opacity:.6">· ' + pageName + '</span>' +
      '</div>' +
      '<nav class="compare-bar__switch" aria-label="Versiyon değiştir">' +
        '<a href="../oncesi/' + file + '"' + (isBefore ? ' aria-current="true"' : '') + '>Öncesi</a>' +
        '<a href="../sonrasi/' + file + '"' + (isAfter ? ' aria-current="true"' : '') + '>Sonrası</a>' +
      '</nav>' +
      '<a class="compare-bar__home" href="../index.html">← Kıyas ekranı</a>' +
    '</div>';

  document.body.insertBefore(bar, document.body.firstChild);

  // Sticky header, kıyas çubuğunun altında dursun
  var header = document.querySelector('.site-header');
  if (header) {
    requestAnimationFrame(function () {
      header.style.top = bar.offsetHeight + 'px';
      var toc = document.querySelector('.toc');
      if (toc && window.innerWidth < 1000) toc.style.top = (bar.offsetHeight + 48) + 'px';
    });
  }
})();
