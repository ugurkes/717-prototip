/* 717 Grup — "Sonrası" versiyonu etkileşimleri
   Bağımlılık yok. Tüm modüller kendi elemanı yoksa sessizce çıkar. */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- 1. Sticky header gölgesi ---- */
  (function stickyHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    var sentinel = document.createElement('div');
    sentinel.setAttribute('aria-hidden', 'true');
    header.parentNode.insertBefore(sentinel, header);
    new IntersectionObserver(function (entries) {
      header.classList.toggle('is-stuck', !entries[0].isIntersecting);
    }, { rootMargin: '0px' }).observe(sentinel);
  })();

  /* ---- 2. Mobil drawer ---- */
  (function drawer() {
    var burger = document.querySelector('.burger');
    var panel = document.querySelector('.drawer');
    if (!burger || !panel) return;
    var closeBtn = panel.querySelector('.drawer__close');
    var lastFocus = null;

    function open() {
      lastFocus = document.activeElement;
      panel.classList.add('is-open');
      burger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      var first = panel.querySelector('a, button');
      if (first) first.focus();
    }
    function close() {
      panel.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    }
    burger.addEventListener('click', function () {
      panel.classList.contains('is-open') ? close() : open();
    });
    if (closeBtn) closeBtn.addEventListener('click', close);
    panel.addEventListener('click', function (e) {
      if (e.target.closest('a')) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('is-open')) close();
    });
    // odak tuzağı — Tab drawer içinde dolaşsın
    panel.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = panel.querySelectorAll('a[href], button:not([disabled])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  })();

  /* ---- 3. Scroll reveal ----
     Üç katmanlı güvence: (a) gizleme sadece <html class="js"> ile uygulanır,
     (b) IntersectionObserver yoksa hepsi anında açılır,
     (c) 2.5 sn sonra hâlâ gizli kalan varsa zorla açılır.
     Hiçbir senaryoda kullanıcı boş ekran görmez. */
  (function reveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    function showAll() {
      items.forEach(function (el) { el.classList.add('is-in'); });
    }
    if (reduced || !('IntersectionObserver' in window)) { showAll(); return; }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -5% 0px' });
    items.forEach(function (el) { io.observe(el); });

    // (c) son güvence — bir şeyler ters giderse içerik yine de görünür olsun
    setTimeout(showAll, 2500);
  })();

  /* ---- 4. Sayaçlar ---- */
  (function counters() {
    var nodes = document.querySelectorAll('[data-count]');
    if (!nodes.length) return;

    function run(el, animate) {
      var target = parseFloat(el.dataset.count);
      var dec = (el.dataset.decimals | 0);
      // animate=false veya hareket azaltma tercihi → doğrudan son değeri yaz.
      // requestAnimationFrame'e bağlı kalmaz; arka plan sekmesinde bile doğru sonuç verir.
      if (reduced || animate === false) { el.textContent = target.toFixed(dec); return; }
      var dur = 1100, t0 = null;
      function frame(t) {
        if (t0 === null) t0 = t;
        var p = Math.min((t - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(dec);
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }
    if (!('IntersectionObserver' in window)) { nodes.forEach(run); return; }

    var done = [];
    function runOnce(el, animate) {
      if (done.indexOf(el) !== -1) return;
      done.push(el);
      run(el, animate);
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        runOnce(en.target, true);
        io.unobserve(en.target);
      });
    }, { threshold: 0.5 });
    nodes.forEach(function (el) { el.textContent = '0'; io.observe(el); });

    // Güvence: observer tetiklenmediyse rakamlar "0" kalmasın —
    // animasyonsuz, doğrudan son değere yazılır.
    setTimeout(function () {
      nodes.forEach(function (el) { runOnce(el, false); });
    }, 2500);
  })();

  /* ---- 5. Accordion (SSS) ---- */
  (function accordion() {
    var btns = document.querySelectorAll('.faq__q');
    if (!btns.length) return;
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq__item');
        var open = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  })();

  /* ---- 6. İçindekiler scrollspy ---- */
  (function scrollspy() {
    var links = document.querySelectorAll('.toc__list a');
    if (!links.length) return;
    var map = {};
    var targets = [];
    links.forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      var sec = document.getElementById(id);
      if (sec) { map[id] = a; targets.push(sec); }
    });
    if (!targets.length) return;

    function setActive(a) {
      links.forEach(function (l) { l.classList.toggle('is-active', l === a); });
      // mobil chip menüde aktif olanı görünür alana kaydır
      if (window.innerWidth < 1000 && a) {
        var list = a.parentElement;
        if (list.scrollWidth > list.clientWidth) {
          list.scrollTo({ left: a.offsetLeft - 16, behavior: reduced ? 'auto' : 'smooth' });
        }
      }
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) setActive(map[en.target.id]);
      });
    }, { rootMargin: '-20% 0px -70% 0px', threshold: 0 });
    targets.forEach(function (t) { io.observe(t); });
    setActive(map[targets[0].id]);
  })();

  /* ---- 7. İletişim formu — GÖRSEL doğrulama (gönderim yok) ---- */
  (function contactForm() {
    var form = document.querySelector('[data-demo-form]');
    if (!form) return;
    var success = document.querySelector('[data-form-success]');

    var rules = {
      ad:       function (v) { return v.trim().length >= 2 || 'Lütfen adınızı girin.'; },
      soyad:    function (v) { return v.trim().length >= 2 || 'Lütfen soyadınızı girin.'; },
      eposta:   function (v) { return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(v.trim()) || 'Geçerli bir e-posta adresi girin.'; },
      telefon:  function (v) { return v.replace(/\D/g, '').length >= 10 || 'Telefon numarası eksik görünüyor.'; }
    };

    function validate(input) {
      var wrap = input.closest('.field');
      var rule = rules[input.name];
      if (!wrap || !rule) return true;
      var res = rule(input.value);
      var ok = res === true;
      wrap.classList.toggle('is-invalid', !ok);
      wrap.classList.toggle('is-valid', ok && input.value.trim() !== '');
      var err = wrap.querySelector('.err span');
      if (err && !ok) err.textContent = res;
      return ok;
    }

    // TR telefon maskesi görünümü: 0(5xx) xxx xx xx
    var tel = form.querySelector('input[name="telefon"]');
    if (tel) {
      tel.addEventListener('input', function () {
        var d = tel.value.replace(/\D/g, '').slice(0, 11);
        if (d.length && d[0] !== '0') d = '0' + d.slice(0, 10);
        var out = '';
        if (d.length > 0) out = d.slice(0, 1);
        if (d.length > 1) out += '(' + d.slice(1, 4);
        if (d.length >= 4) out += ') ' + d.slice(4, 7);
        if (d.length >= 7) out += ' ' + d.slice(7, 9);
        if (d.length >= 9) out += ' ' + d.slice(9, 11);
        tel.value = out;
      });
    }

    form.querySelectorAll('input[name], textarea[name]').forEach(function (el) {
      el.addEventListener('blur', function () { validate(el); });
      el.addEventListener('input', function () {
        if (el.closest('.field').classList.contains('is-invalid')) validate(el);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault(); // demo — hiçbir yere gönderilmiyor
      var ok = true, firstBad = null;
      form.querySelectorAll('input[name], textarea[name]').forEach(function (el) {
        if (!validate(el)) { ok = false; if (!firstBad) firstBad = el; }
      });
      var consent = form.querySelector('input[type="checkbox"][required]');
      var cWrap = consent && consent.closest('.consent');
      if (consent && !consent.checked) {
        ok = false;
        if (cWrap) cWrap.style.outline = '2px solid #dc2626';
        if (!firstBad) firstBad = consent;
      } else if (cWrap) {
        cWrap.style.outline = '';
      }
      if (!ok) { if (firstBad) firstBad.focus(); return; }
      if (success) {
        form.style.display = 'none';
        success.classList.add('is-shown');
        success.setAttribute('tabindex', '-1');
        success.focus();
        success.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' });
      }
    });
  })();
})();
