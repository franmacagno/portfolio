/* Shared lightbox: wires up any element with class "js-lightbox" that
   carries data-full / data-alt / data-caption attributes. One shared
   #lightbox markup block (see the bottom of each page's <body>) is reused
   across every page. */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var backdrop = document.getElementById('lightbox');
    if (!backdrop) return;
    var imgEl = document.getElementById('lightbox-img');
    var capEl = document.getElementById('lightbox-caption');
    var closeBtn = document.getElementById('lightbox-close');

    function openLightbox(src, alt, caption) {
      imgEl.src = src;
      imgEl.alt = alt || '';
      capEl.textContent = caption || '';
      backdrop.hidden = false;
    }
    function closeLightbox() {
      backdrop.hidden = true;
      imgEl.src = '';
    }

    document.querySelectorAll('.js-lightbox').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        openLightbox(
          el.getAttribute('data-full'),
          el.getAttribute('data-alt'),
          el.getAttribute('data-caption')
        );
      });
    });

    backdrop.addEventListener('click', closeLightbox);
    imgEl.addEventListener('click', function (e) { e.stopPropagation(); });
    capEl.addEventListener('click', function (e) { e.stopPropagation(); });
    closeBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !backdrop.hidden) closeLightbox();
    });
  });
})();
