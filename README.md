# Observatório Prova Paraná 2026 — Vicente Rijo

Dashboard público agregado da 1ª edição da Prova Paraná de 2026.

## Como abrir

Abra `index.html` em um navegador moderno. A aplicação não usa backend e os dados públicos estão em:

- `data/observatorio-publico.js`
- `data/comparacao-escolas.js`

Os gráficos usam Apache ECharts por CDN. A primeira abertura exige acesso à internet. Em hospedagem pública, publique toda a pasta preservando a estrutura.

## Privacidade

Este pacote não contém nomes ou CGMs. A escola usada como referência também está anonimizada. A versão nominal de estudantes deve permanecer separada, para uso local ou ambiente autenticado.

## Arquivos principais

- `index.html`: aplicação
- `css/styles.css`: identidade visual e responsividade
- `js/charts.js`: gráficos
- `js/app.js`: filtros, tabelas, narrativas e navegação
- `data/observatorio-publico.json`: dados agregados do Vicente Rijo
- `data/comparacao-escolas.json`: comparação agregada e anonimizada
- `docs/`: auditorias e especificação metodológica

## Versão 1.4 — correções visuais e comparação entre escolas

- Adicionada a seção **Comparação entre escolas**.
- Resultados gerais comparados somente por métricas calculadas pelo mesmo método.
- Componentes e descritores comparados somente nos 501 itens com código idêntico.
- Filtros por série, componente, robustez da evidência e texto da habilidade.
- Escola de referência anonimizada.
- Avisos metodológicos contra ranking e interpretação causal.
- Mantida a correção do gráfico Escola × NRE × Rede Estadual.


## Correções da versão 1.4

- Heatmap do Mapa de Aprendizagem com dimensão numérica explícita no `visualMap`, escala de cores corrigida e contraste adaptado dos rótulos.
- Legenda contínua do heatmap corrigida para orientação horizontal.
- Tooltip de descritores limitado ao contêiner do gráfico, com largura máxima responsiva e quebra de linha para descrições longas.
