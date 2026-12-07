// BIOISLAS: eventos propios disponibles para las etiquetas de Google Tag Manager.
(function () {
  window.dataLayer = window.dataLayer || [];

  window.bioislasTrack = function (eventName, parameters) {
    window.dataLayer.push({ event: eventName, ...parameters });
  };

  document.addEventListener('click', function (event) {
    const target = event.target.closest('button, a');
    if (!target) return;
    window.bioislasTrack('bioislas_click', {
      element_id: target.id || '(sin_id)',
      element_text: (target.textContent || '').trim().slice(0, 100),
      element_href: target.getAttribute('href') || '',
      page_path: window.location.pathname
    });
  });
})();
