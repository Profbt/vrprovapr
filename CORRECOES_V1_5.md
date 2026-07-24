# Correções da versão 1.5

- A navegação é vinculada antes da renderização dos gráficos.
- Uma falha isolada do ECharts não interrompe os demais módulos.
- O heatmap usa explicitamente a terceira dimensão (`dimension: 2`) para a escala de cores.
- O tooltip de descritores é confinado e reposicionado dentro da área visível.
- A base da comparação entre escolas é carregada explicitamente.
- CSS, dados e JavaScript usam versão na URL para impedir mistura de arquivos antigos em cache.

## Atualização correta

Substitua **todos os arquivos e pastas** da versão anterior, e não apenas `index.html` ou `charts.js`. Depois faça uma atualização forçada no navegador (`Ctrl + F5`).
