(function () {
  'use strict';

  function loadScript(src, timeoutMs) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        script.remove();
        reject(new Error(`Tempo excedido: ${src}`));
      }, timeoutMs || 8000);
      script.src = src;
      script.async = false;
      script.onload = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve();
      };
      script.onerror = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        script.remove();
        reject(new Error(`Falha ao carregar: ${src}`));
      };
      document.head.appendChild(script);
    });
  }

  const VERSION = '1.5.0';

  async function start() {
    const providers = [
      'https://cdn.jsdelivr.net/npm/echarts@6.1.0/dist/echarts.min.js',
      'https://unpkg.com/echarts@6.1.0/dist/echarts.min.js'
    ];
    for (const source of providers) {
      try {
        await loadScript(source, 7000);
        if (window.echarts) break;
      } catch (_error) {}
    }
    await loadScript(`js/charts.js?v=${VERSION}`, 5000);
    await loadScript(`js/app.js?v=${VERSION}`, 5000);
  }

  start().catch(error => {
    document.body.innerHTML = `<main style="padding:40px;font-family:system-ui"><h1>Não foi possível iniciar o Observatório</h1><p>${String(error.message || error)}</p></main>`;
  });
})();
