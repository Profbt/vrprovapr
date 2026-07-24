# Observatório Prova Paraná 2026 — Vicente Rijo

Dashboard público agregado da 1ª edição da Prova Paraná de 2026.

## Como abrir

Abra `index.html` em um navegador moderno. A aplicação não usa backend e os dados públicos estão em `data/observatorio-publico.js`.

Os gráficos usam Apache ECharts por CDN. Portanto, a primeira abertura exige acesso à internet. Em hospedagem pública, basta publicar toda a pasta preservando a estrutura.

## Privacidade

Este pacote não contém nomes ou CGMs. A versão nominal deverá ser criada separadamente para uso local ou em ambiente autenticado.

## Arquivos principais

- `index.html`: aplicação
- `css/styles.css`: identidade visual e responsividade
- `js/charts.js`: gráficos
- `js/app.js`: filtros, tabelas, narrativas e navegação
- `data/observatorio-publico.json`: dados agregados em JSON
- `docs/`: auditoria e especificação metodológica

## Correção aplicada

- Corrigida a formatação dos rótulos do gráfico **Escola × NRE × Rede Estadual**, que exibia `Not a number` em alguns navegadores. Os valores são tratados explicitamente como números antes da formatação percentual.
