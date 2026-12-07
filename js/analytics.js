// BIOISLAS: eventos propios disponibles para las etiquetas de Google Tag Manager.
(function () {
  const measurementId = 'G-1MMZSQE391';
  window.dataLayer = window.dataLayer || [];

  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, { send_page_view: true });

  if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);
  }

  window.bioislasTrack = function (eventName, parameters) {
    window.gtag('event', eventName, parameters || {});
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
