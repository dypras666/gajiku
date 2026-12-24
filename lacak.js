/* Pelacakan opsional. Isi ID di <meta name="gajiku-pixel"> (Meta Pixel) dan
   <meta name="gajiku-ga4"> (Google Analytics 4) pada tiap halaman. Kosong = tidak ada yang dimuat. */
(function () {
  function isi(n) { var m = document.querySelector('meta[name="' + n + '"]'); return m ? (m.content || '').trim() : ''; }
  var px = isi('gajiku-pixel'), ga = isi('gajiku-ga4');
  if (px) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', px); fbq('track', 'PageView');
  }
  if (ga) {
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ga); document.head.appendChild(s);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', ga);
  }
  function kirim(meta, gaNama, data) { if (window.fbq && px) fbq('track', meta, data || {}); if (window.gtag && ga) gtag('event', gaNama, data || {}); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a'); if (!a) return;
    var h = a.getAttribute('href') || '';
    if (/\.apk$/.test(h)) kirim('Lead', 'unduh_apk', { content_name: h.split('/').pop() });
    else if (/\.pdf$/.test(h)) kirim('ViewContent', 'buka_pdf', { content_name: h.split('/').pop() });
    else if (/wa\.me|whatsapp/.test(h)) kirim('Contact', 'kontak_wa');
  });
  var v = document.querySelector('video'); if (v) v.addEventListener('play', function () { kirim('ViewContent', 'putar_video', { content_name: v.dataset.nama || 'simulasi' }); }, { once: true });
})();
