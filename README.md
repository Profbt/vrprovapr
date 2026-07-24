# Observatório Prova Paraná 2026 — versão 1.5 estável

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
