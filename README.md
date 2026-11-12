# Paraná Assessment Observatory 2026

**A privacy-aware public dashboard for aggregated educational assessment analysis.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-vrprovapr.vercel.app-22c55e?style=for-the-badge&logo=vercel&logoColor=white)](https://vrprovapr.vercel.app/)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![ECharts](https://img.shields.io/badge/Apache_ECharts-Visualization-AA344D?style=flat-square)

![Paraná Assessment Observatory public dashboard preview](docs/preview.png)

**English** | [Português](#português)

## Overview

The Paraná Assessment Observatory is a static analytics application for the first 2026 edition of *Prova Paraná*, a statewide educational assessment in Paraná, Brazil.

The dashboard turns aggregated results into interactive charts, filters, tables, and explanatory narratives. Its design emphasizes privacy, methodological transparency, resilient visualization, and responsible interpretation rather than student ranking.

## Highlights

- Aggregated public indicators with no student names or registration identifiers.
- Interactive filters by grade, subject, evidence robustness, and skill description.
- School, regional education office, and state-network comparisons.
- Descriptor-level heatmaps and responsive tooltips.
- Comparison restricted to indicators calculated with compatible methods.
- Reference-school anonymization.
- Methodological warnings against rankings and causal interpretations.
- Fault isolation so one chart failure does not interrupt other modules.
- Static deployment with no application backend.

## Privacy and methodology

This public repository contains only aggregated or anonymized datasets. Nominal student-level versions must remain separate and should only be used locally or within an authenticated environment.

The comparison module uses only metrics generated through the same method. Skill and descriptor comparisons are limited to items with matching identifiers. The dashboard is an exploratory and pedagogical tool, not a causal evaluation system.

## Run locally

Open `index.html` in a modern browser. Internet access is required on first load because Apache ECharts is loaded through a CDN.

Main files:

```text
index.html                    application shell
css/styles.css                visual identity and responsive layout
js/charts.js                  chart rendering
js/app.js                     filters, tables, narratives, and navigation
data/observatorio-publico.*   aggregated public data
data/comparacao-escolas.*     anonymized comparison data
docs/                         audits and methodology
```

## Stable release

Version 1.5 improves heatmap scaling, keeps descriptor tooltips inside the viewport, isolates chart failures, fixes comparison-page loading, and adds cache invalidation for updated assets.

---

<a id="português"></a>

# Observatório Prova Paraná 2026 — documentação em português

[English](#paraná-assessment-observatory-2026) | **Português**

🌐 **Aplicação:** [vrprovapr.vercel.app](https://vrprovapr.vercel.app/)

## Versão 1.5 estável

Esta revisão corrige o heatmap, mantém tooltips dentro da área visível e impede que uma falha isolada de gráfico interrompa a navegação do site.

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

## Versão 1.5 — estabilidade e correções visuais

- Corrigida a escala de cores do heatmap com uso explícito do percentual dos itens.
- Tooltip dos descritores limitado e reposicionado dentro da área visível.
- Navegação desacoplada da renderização dos gráficos.
- Erros isolados de um gráfico não interrompem os demais módulos.
- Adicionada invalidação de cache nos arquivos CSS, dados e JavaScript.
- Corrigido o carregamento efetivo da página **Comparação entre escolas**.
- A atualização deve substituir a pasta inteira; depois, use `Ctrl + F5`.

## Versão 1.3 — comparação entre escolas

- Adicionada a seção **Comparação entre escolas**.
- Resultados gerais comparados somente por métricas calculadas pelo mesmo método.
- Componentes e descritores comparados somente nos 501 itens com código idêntico.
- Filtros por série, componente, robustez da evidência e texto da habilidade.
- Escola de referência anonimizada.
- Avisos metodológicos contra ranking e interpretação causal.
- Mantida a correção do gráfico Escola × NRE × Rede Estadual.
