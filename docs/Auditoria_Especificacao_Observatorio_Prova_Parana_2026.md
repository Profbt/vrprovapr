# Auditoria estatística e especificação funcional
## Observatório Prova Paraná 2026 — 1ª edição
**Colégio Estadual Vicente Rijo**

## 1. Conclusão executiva

As duas planilhas são estruturalmente consistentes e suficientes para construir um dashboard forte de participação, desempenho por estudante, série e turma, além de diagnóstico por componente, descritor e item. Elas não permitem atribuir descritores a estudantes ou turmas específicas, nem comparar NRE/Rede por componente.

### Indicadores oficiais

| Indicador | Valor |
|---|---:|
| Turmas previstas/avaliadas | 25 / 25 |
| Estudantes previstos | 858 |
| Provas realizadas | 802 |
| Participação | 93,47% |
| Acertos da escola | 46,58% |
| Acertos do NRE | 48,76% |
| Acertos da Rede Estadual | 48,56% |
| Gap Escola × NRE | −2,18 p.p. |
| Gap Escola × Rede | −1,98 p.p. |

### Indicadores calculados a partir dos estudantes presentes

| Indicador | Valor |
|---|---:|
| Média simples | 46.69% |
| Mediana | 45.58% |
| Q1 / Q3 | 32.93% / 58.23% |
| Intervalo interquartil | 25.30 p.p. |
| Desvio-padrão | 16.70 p.p. |
| Menor / maior resultado | 0.00% / 90.54% |
| Abaixo de 30% | 144 (18.0%) |
| Abaixo de 40% | 296 (36.9%) |
| Abaixo de 50% | 462 (57.6%) |
| 70% ou mais | 89 (11.1%) |
| 80% ou mais | 20 (2.5%) |

## 2. Auditoria das bases

### Base de estudantes

- 858 linhas e 25 turmas.
- 858 CGMs únicos; nenhuma linha duplicada.
- 857 nomes únicos; há duas pessoas distintas com o mesmo nome, identificadas por CGMs e turmas diferentes na base restrita.
- 802 presenças possuem resultado; os 56 ausentes são exatamente os 56 registros sem resultado.
- A coluna `percAcertosGeral` contém 48,56 em todas as linhas e não deve ser usada como média da escola.
- As colunas `notas`, `codNre` e `descNre` estão integralmente vazias e devem ser removidas do conjunto preparado para o frontend.
- CGM deve permanecer texto e nunca ser convertido em número.
- O resultado 0% de estudante presente é válido e não deve ser tratado como ausência.

### Base de itens e descritores

- 544 itens únicos, sem itens duplicados ou campos vazios.
- 24 componentes curriculares.
- 250 descritores textuais únicos no arquivo.
- 362 agrupamentos `série + componente + descritor`.
- 371 links únicos de materiais.
- 19 códigos possuem `HD` incorporado no meio do código; o parser deve localizar o primeiro dígito após o prefixo inicial, sem depender de um formato numérico rígido.
- Evidência por descritor: 215 agrupamentos com 1 item (59.4%), 112 com 2 itens e 35 com 3 itens.
- Resultados de descritores avaliados por apenas um item devem ser exibidos com alerta de evidência limitada.

## 3. Resultado por série

| Série | Prev. | Part. | Participação | Média | Mediana | <30% | <40% | ≥70% |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 6º ano | 74 | 70 | 94.6% | 57.84% | 59.46% | 5.7% | 15.7% | 37.1% |
| 7º ano | 101 | 92 | 91.1% | 51.27% | 51.35% | 4.3% | 21.7% | 9.8% |
| 8º ano | 91 | 85 | 93.4% | 49.75% | 45.95% | 20.0% | 36.5% | 17.6% |
| 9º ano | 100 | 94 | 94.0% | 43.86% | 41.89% | 16.0% | 42.6% | 7.4% |
| 1ª série | 124 | 118 | 95.2% | 43.89% | 43.04% | 20.3% | 44.1% | 6.8% |
| 2ª série | 191 | 177 | 92.7% | 40.24% | 37.80% | 33.3% | 53.1% | 6.2% |
| 3ª série | 177 | 166 | 93.8% | 48.34% | 48.61% | 12.7% | 28.9% | 7.8% |

### Leitura prioritária

- A **2ª série** é o principal foco institucional: média de 40,24%, um terço dos participantes abaixo de 30% e 53,1% abaixo de 40%.
- O **9º ano** e a **1ª série** apresentam médias praticamente iguais, em torno de 43,9%, mas distribuições diferentes.
- O **6º ano** possui o maior resultado médio, porém a turma 6º A tem participação de apenas 83,3%, o que exige cautela.
- O **8º ano** é a série com maior dispersão relativa entre os estudantes, com IQR de 31,08 p.p.

## 4. Resultado por turma

| Série | Turma | Participação | Média | Mediana | IQR | <30% | ≥70% |
|---|---|---:|---:|---:|---:|---:|---:|
| 6º ano | 6º A | 83.3% | 59.65% | 66.86% | 32.64 | 10.0% | 45.0% |
| 6º ano | 6º B | 100.0% | 55.82% | 55.41% | 30.61 | 4.0% | 28.0% |
| 6º ano | 6º C | 100.0% | 58.40% | 62.16% | 25.91 | 4.0% | 40.0% |
| 7º ano | 7º A | 97.1% | 50.51% | 51.35% | 17.57 | 6.1% | 9.1% |
| 7º ano | 7º B | 88.2% | 52.10% | 52.70% | 19.14 | 3.3% | 10.0% |
| 7º ano | 7º C | 87.9% | 51.28% | 51.35% | 16.22 | 3.4% | 10.3% |
| 8º ano | 8º A | 96.8% | 54.22% | 56.08% | 26.69 | 13.3% | 23.3% |
| 8º ano | 8º B | 96.7% | 46.80% | 41.89% | 32.43 | 27.6% | 17.2% |
| 8º ano | 8º C | 86.7% | 47.86% | 45.00% | 26.05 | 19.2% | 11.5% |
| 9º ano | 9º A | 87.5% | 43.36% | 41.53% | 20.88 | 21.4% | 10.7% |
| 9º ano | 9º B | 100.0% | 44.63% | 41.22% | 12.16 | 9.4% | 6.2% |
| 9º ano | 9º C | 94.4% | 43.54% | 43.24% | 20.57 | 17.6% | 5.9% |
| 1ª série | 1ª A — Ensino Médio IFA LGG/CHS | 90.9% | 43.90% | 40.89% | 23.41 | 25.0% | 10.0% |
| 1ª série | 1ª A — Técnico em Administração | 97.6% | 44.72% | 43.67% | 24.68 | 20.0% | 5.0% |
| 1ª série | 1ª B — Técnico em Desenvolvimento de Sistemas | 97.4% | 43.03% | 44.30% | 18.67 | 15.8% | 5.3% |
| 2ª série | 2ª A — Ensino Médio IFA LGG/CHS | 85.0% | 36.15% | 34.15% | 17.07 | 44.1% | 2.9% |
| 2ª série | 2ª B — Ensino Médio IFA LGG/CHS | 90.2% | 35.05% | 31.58% | 20.73 | 43.2% | 2.7% |
| 2ª série | 2ª A — Técnico em Administração | 94.4% | 46.53% | 49.39% | 23.31 | 20.6% | 8.8% |
| 2ª série | 2ª B — Técnico em Desenvolvimento de Sistemas | 97.1% | 44.83% | 39.02% | 29.27 | 20.6% | 14.7% |
| 2ª série | 2ª C — Ensino Médio IFA MAT/CNT | 97.4% | 39.22% | 34.20% | 25.30 | 36.8% | 2.6% |
| 3ª série | 3ª A — Ensino Médio Profissional | 97.1% | 46.97% | 48.15% | 18.94 | 14.7% | 5.9% |
| 3ª série | 3ª B — Ensino Médio Profissional | 100.0% | 49.32% | 48.15% | 20.37 | 3.6% | 10.7% |
| 3ª série | 3ª A — Ensino Médio FGB | 92.7% | 43.33% | 42.36% | 19.45 | 18.4% | 5.3% |
| 3ª série | 3ª B — Ensino Médio FGB | 85.0% | 53.69% | 54.87% | 15.53 | 8.8% | 11.8% |
| 3ª série | 3ª C — Ensino Médio FGB | 97.0% | 49.19% | 50.00% | 18.01 | 15.6% | 6.2% |

### Alertas de participação

- **6º A**: 83.3% de participação e média calculada de 59.65%.
- **2ª A — Ensino Médio IFA LGG/CHS**: 85.0% de participação e média calculada de 36.15%.
- **3ª B — Ensino Médio FGB**: 85.0% de participação e média calculada de 53.69%.
- **8º C**: 86.7% de participação e média calculada de 47.86%.
- **9º A**: 87.5% de participação e média calculada de 43.36%.
- **7º C**: 87.9% de participação e média calculada de 51.28%.
- **7º B**: 88.2% de participação e média calculada de 52.10%.

Turmas com 100% de participação: **6º B, 6º C, 9º B e 3ª B — Ensino Médio Profissional**.

## 5. Componentes por série

### 6º ano

| # | Componente | Itens | Média dos itens | Mediana | Itens <30% |
|---:|---|---:|---:|---:|---:|
| 1 | LINGUA ESTRANGEIRA - INGLÊS | 8 | 71.43% | 69.84% | 0 |
| 2 | HISTÓRIA | 8 | 67.86% | 63.49% | 0 |
| 3 | MATEMÁTICA | 20 | 58.99% | 54.69% | 1 |
| 4 | LÍNGUA PORTUGUESA | 20 | 57.35% | 58.59% | 0 |
| 5 | CIÊNCIAS NATURAIS-EF | 10 | 50.80% | 49.21% | 0 |
| 6 | GEOGRAFIA | 8 | 46.43% | 43.65% | 2 |

### 7º ano

| # | Componente | Itens | Média dos itens | Mediana | Itens <30% |
|---:|---|---:|---:|---:|---:|
| 1 | LINGUA ESTRANGEIRA - INGLÊS | 8 | 59.69% | 65.17% | 1 |
| 2 | GEOGRAFIA | 8 | 55.48% | 52.25% | 0 |
| 3 | HISTÓRIA | 8 | 53.23% | 52.25% | 1 |
| 4 | CIÊNCIAS NATURAIS-EF | 10 | 50.79% | 52.25% | 0 |
| 5 | LÍNGUA PORTUGUESA | 20 | 49.77% | 47.67% | 2 |
| 6 | MATEMÁTICA | 20 | 47.32% | 41.28% | 3 |

### 8º ano

| # | Componente | Itens | Média dos itens | Mediana | Itens <30% |
|---:|---|---:|---:|---:|---:|
| 1 | LINGUA ESTRANGEIRA - INGLÊS | 8 | 61.04% | 67.53% | 2 |
| 2 | CIÊNCIAS NATURAIS-EF | 10 | 57.01% | 61.04% | 1 |
| 3 | LÍNGUA PORTUGUESA | 20 | 50.06% | 50.65% | 1 |
| 4 | HISTÓRIA | 8 | 48.70% | 48.70% | 0 |
| 5 | MATEMÁTICA | 20 | 45.52% | 44.16% | 3 |
| 6 | GEOGRAFIA | 8 | 42.37% | 44.80% | 1 |

### 9º ano

| # | Componente | Itens | Média dos itens | Mediana | Itens <30% |
|---:|---|---:|---:|---:|---:|
| 1 | LINGUA ESTRANGEIRA - INGLÊS | 8 | 58.99% | 61.80% | 1 |
| 2 | LÍNGUA PORTUGUESA | 20 | 50.36% | 52.44% | 2 |
| 3 | GEOGRAFIA | 8 | 49.16% | 51.12% | 1 |
| 4 | HISTÓRIA | 8 | 37.92% | 42.13% | 3 |
| 5 | MATEMÁTICA | 20 | 37.62% | 39.02% | 6 |
| 6 | CIÊNCIAS NATURAIS-EF | 10 | 33.26% | 34.84% | 3 |

### 1ª série

| # | Componente | Itens | Média dos itens | Mediana | Itens <30% |
|---:|---|---:|---:|---:|---:|
| 1 | EDUCAÇÃO FINANCEIRA | 6 | 63.33% | 64.35% | 0 |
| 2 | PENSAMENTO COMPUTACIONAL | 3 | 54.20% | 50.43% | 0 |
| 3 | BIOLOGIA | 6 | 47.25% | 50.44% | 1 |
| 4 | LÍNGUA PORTUGUESA | 22 | 46.94% | 44.69% | 1 |
| 5 | GEOGRAFIA | 6 | 45.07% | 43.92% | 0 |
| 6 | QUÍMICA | 6 | 40.43% | 36.09% | 2 |
| 7 | LINGUA ESTRANGEIRA - INGLÊS | 8 | 40.22% | 35.22% | 0 |
| 8 | MATEMÁTICA | 22 | 36.16% | 34.51% | 6 |

### 2ª série

| # | Componente | Itens | Média dos itens | Mediana | Itens <30% |
|---:|---|---:|---:|---:|---:|
| 1 | EDUCAÇÃO FINANCEIRA | 6 | 53.19% | 57.41% | 0 |
| 2 | HISTÓRIA | 6 | 47.33% | 49.08% | 0 |
| 3 | SOCIOLOGIA | 6 | 45.16% | 45.06% | 0 |
| 4 | FILOSOFIA | 6 | 42.70% | 41.66% | 1 |
| 5 | LINGUA ESTRANGEIRA - INGLÊS | 8 | 41.74% | 44.13% | 2 |
| 6 | LÍNGUA PORTUGUESA | 22 | 40.22% | 41.52% | 5 |
| 7 | FÍSICA | 6 | 40.02% | 42.59% | 2 |
| 8 | MATEMÁTICA | 22 | 31.16% | 28.79% | 14 |

### 3ª série

| # | Componente | Itens | Média dos itens | Mediana | Itens <30% |
|---:|---|---:|---:|---:|---:|
| 1 | TECNOLOGIA E QUÍMICA EM AÇÃO | 3 | 75.56% | 66.67% | 0 |
| 2 | SAÚDE E BEM ESTAR | 3 | 72.22% | 80.00% | 0 |
| 3 | LINGUA INGLESA I | 3 | 70.10% | 70.59% | 0 |
| 4 | MÍDIAS DIGITAIS E PROCESSOS CRIATIVOS II | 3 | 69.61% | 70.59% | 0 |
| 5 | LINGUA ESPANHOLA I | 3 | 67.16% | 69.12% | 0 |
| 6 | EDUCAÇÃO FINANCEIRA | 4 | 64.91% | 59.94% | 0 |
| 7 | GEOPOLÍTICA | 3 | 62.75% | 64.71% | 0 |
| 8 | LÍNGUA PORTUGUESA | 22 | 56.77% | 55.80% | 2 |
| 9 | GOVERNO E CIDADANIA | 3 | 48.04% | 41.18% | 0 |
| 10 | HISTÓRIA ECONÔMICA DO PARANÁ | 3 | 47.06% | 47.06% | 0 |
| 11 | ENERGIA E ASTRONOMIA | 3 | 44.45% | 56.67% | 1 |
| 12 | ROBÓTICA II | 3 | 44.44% | 40.00% | 0 |
| 13 | FÍSICA | 6 | 40.17% | 35.58% | 1 |
| 14 | MATEMÁTICA | 22 | 34.57% | 33.55% | 9 |
| 15 | PROGRAMAÇÃO II | 3 | 30.00% | 40.00% | 1 |

**Nota metodológica:** esses resultados são médias simples dos percentuais dos itens. Componentes com apenas três itens, especialmente na 3ª série, devem ser analisados separadamente dos componentes amplos e podem corresponder a grupos/ofertas específicos.

## 6. Descritores prioritários com evidência recorrente

| Série | Componente | Código | Itens | Média | Faixa dos itens | Descritor |
|---|---|---|---:|---:|---:|---|
| 2ª série | MATEMÁTICA | D31 | 2 | 11.82% | 7.88%–15.76% | Determinar a solução de um sistema linear associando-o à uma matriz. |
| 9º ano | HISTÓRIA | HD28 | 2 | 17.98% | 17.98%–17.98% | Identificar teorias e/ou ideologias que influenciaram os processos históricos em diferentes temporalidades. |
| 9º ano | CIÊNCIAS NATURAIS-EF | HD68 | 2 | 20.23% | 4.49%–35.96% | Identificar caráter ácido, básico e/ou neutro das substâncias. |
| 7º ano | MATEMÁTICA | D19 | 2 | 20.93% | 17.44%–24.42% | Resolver problema com números naturais, envolvendo diferentes significados das operações (adição, subtração, multiplicação, divisão, potenciação). |
| 2ª série | MATEMÁTICA | D17 | 2 | 21.81% | 19.39%–24.24% | Resolver problema envolvendo equação do 2º grau. |
| 3ª série | MATEMÁTICA | HD28 | 2 | 21.93% | 8.39%–35.48% | Aplicar as propriedades operatórias de logaritmo. |
| 2ª série | MATEMÁTICA | HD25 | 3 | 23.03% | 15.76%–29.09% | Resolver problema utilizando a soma dos termos de uma P.A |
| 7º ano | MATEMÁTICA | D36 | 2 | 23.84% | 17.44%–30.23% | Resolver problema envolvendo informações apresentadas em tabelas e/ou gráficos. |
| 9º ano | MATEMÁTICA | HD35 | 2 | 24.39% | 20.73%–28.05% | Fatorar expressões algébricas. |
| 3ª série | MATEMÁTICA | HD27 | 2 | 25.48% | 25.16%–25.81% | Identificar as propriedades e/ou condição de existência de logaritmos. |
| 7º ano | LÍNGUA PORTUGUESA | D20 | 2 | 25.58% | 20.93%–30.23% | Reconhecer diferentes formas de tratar uma informação na comparação de textos que tratam do mesmo tema, em função das condições em que ele foi produzido e daquelas em que será recebido. |
| 1ª série | MATEMÁTICA | D18 | 2 | 26.10% | 16.81%–35.40% | Reconhecer expressão algébrica que representa uma função a partir de uma tabela. |
| 9º ano | LÍNGUA PORTUGUESA | D08 | 2 | 26.21% | 14.63%–37.80% | Estabelecer relação entre a tese e os argumentos oferecidos para sustentá-la. |
| 3ª série | MATEMÁTICA | D28 | 2 | 26.45% | 18.06%–34.84% | Identificar a representação algébrica e/ou gráfica de uma função logarítmica, reconhecendo-a como inversa da função exponencial. |
| 2ª série | MATEMÁTICA | HD24 | 2 | 27.27% | 23.03%–31.52% | Identificar a expressão algébrica que expressa uma regularidade observada em sequências numéricas. |
| 2ª série | MATEMÁTICA | HD26 | 2 | 27.88% | 27.27%–28.48% | Resolver problema utilizando a soma dos termos de uma P.G. |
| 2ª série | MATEMÁTICA | D22 | 2 | 28.18% | 24.24%–32.12% | Resolver problema envolvendo P.A./P.G. dada a fórmula do termo geral. |
| 1ª série | MATEMÁTICA | D24 | 3 | 28.32% | 26.55%–31.86% | Reconhecer a representação algébrica de uma função do 1º grau dado o seu gráfico. |
| 1ª série | MATEMÁTICA | D23 | 3 | 29.20% | 20.35%–34.51% | Reconhecer o gráfico de uma função polinomial de 1º grau por meio de seus coeficientes. |
| 8º ano | MATEMÁTICA | D18 | 2 | 31.16% | 25.97%–36.36% | Efetuar cálculos com números inteiros, envolvendo as operações (adição, subtração, multiplicação, divisão, potenciação). |

## 7. Descritores com desempenho recorrente favorável

| Série | Componente | Código | Itens | Média | Faixa dos itens | Descritor |
|---|---|---|---:|---:|---:|---|
| 6º ano | MATEMÁTICA | D24 | 3 | 84.90% | 84.38%–85.94% | Reconhecer as representações decimais dos números racionais como uma extensão do sistema de numeração decimal, identificando a existência de “ordens” como décimos, centésimos e milésimos. |
| 3ª série | LÍNGUA PORTUGUESA | D03 | 2 | 81.94% | 75.48%–88.39% | Inferir o sentido de uma palavra ou expressão. |
| 6º ano | LINGUA ESTRANGEIRA - INGLÊS | D01 | 2 | 80.95% | 69.84%–92.06% | Localizar informações explícitas em um texto. |
| 7º ano | LINGUA ESTRANGEIRA - INGLÊS | D12 | 2 | 80.34% | 78.65%–82.02% | Identificar a finalidade de textos de diferentes gêneros. |
| 1ª série | EDUCAÇÃO FINANCEIRA | HD04 | 2 | 80.00% | 77.39%–82.61% | Analisar consequências de uma má gestão financeira. |
| 6º ano | LÍNGUA PORTUGUESA | D05 | 2 | 77.34% | 75.00%–79.69% | Interpretar texto com auxílio de material gráfico diverso (propagandas, quadrinhos, foto, etc.). |
| 7º ano | MATEMÁTICA | D02 | 3 | 76.74% | 67.44%–83.72% | Identificar propriedades comuns e diferenças entre figuras bidimensionais e tridimensionais, relacionando-as com as suas planificações. |
| 8º ano | LINGUA ESTRANGEIRA - INGLÊS | D06 | 2 | 74.67% | 67.53%–81.82% | Identificar o tema de um texto. |
| 7º ano | LÍNGUA PORTUGUESA | D16 | 2 | 74.42% | 61.63%–87.21% | Identificar efeitos de ironia ou humor em textos variados. |

## 8. O que os dados permitem e não permitem

| Análise | Situação |
|---|---|
| Participação por estudante, série e turma | Permitida |
| Resultado geral por estudante, série e turma | Permitida |
| Distribuição, quartis e dispersão | Permitida |
| Componente, descritor e item por série | Permitida como média simples dos itens |
| Descritor por turma | Não disponível |
| Descritor por estudante | Não disponível |
| NRE/Rede por componente | Não disponível |
| Associação causal entre participação e desempenho | Não permitida |

## 9. Arquitetura definitiva do dashboard

1. **Visão Geral** — indicadores oficiais, gaps globais e mensagem executiva.
2. **Participação** — barras por turma, ausentes e dispersão participação × desempenho.
3. **Radiografia dos Estudantes** — histograma, faixas, quartis e boxplots por série.
4. **Séries** — ficha diagnóstica, turmas da série e componentes avaliados.
5. **Turmas** — participação, média, mediana, IQR, faixas e comparação apenas com turmas da mesma série.
6. **Mapa de Aprendizagem** — heatmap série × componente.
7. **Componentes** — ranking interno, distribuição dos itens e diferença em relação à média dos componentes da própria série.
8. **Descritores** — prioridades, evidência, amplitude, itens e materiais de apoio.
9. **Estudantes — versão interna** — busca nominal, faixas, ranking na turma/série e ausentes.
10. **Prioridades Pedagógicas** — evidência, público-alvo, intervenção e indicador.
11. **Metodologia e Limitações** — distinção entre indicadores oficiais e calculados.

## 10. Filtros

- Etapa: EF / EM
- Série
- Programa/oferta
- Turma
- Componente
- Descritor
- Faixa de desempenho
- Situação: participante / ausente
- Robustez: 1, 2 ou 3 itens
- Prioridade analítica

## 11. Regras analíticas

- Rankings de turma sempre dentro da mesma série.
- Média de turma sempre apresentada ao lado da participação.
- Componentes comparados internamente dentro da mesma série.
- Descritores com 1 item recebem alerta explícito.
- Componentes específicos com 3 itens não devem dominar o ranking geral da série.
- Faixas e prioridades são classificações internas do dashboard, não níveis oficiais de proficiência.
- Textos automáticos devem ser baseados em regras e não em inferência livre.

### Classificação interna sugerida para descritores

- **Crítica recorrente:** 2 ou mais itens, média abaixo de 30% e todos os itens abaixo de 40%.
- **Alta recorrente:** 2 ou mais itens, média abaixo de 40% e todos os itens abaixo de 40%.
- **Alerta pontual:** 1 item abaixo de 20%.
- **Atenção:** média abaixo de 40%, sem recorrência suficiente.
- **Monitoramento:** média entre 40% e 49,99%.
- **Desempenho relativo favorável:** média de 50% ou mais.

## 12. Privacidade e publicação

- **Versão pública estática:** somente dados agregados; não incluir nomes ou CGMs em HTML, JavaScript ou JSON.
- **Versão pedagógica local:** mesmos painéis, acrescidos da base nominal; executada offline na escola.
- **Versão autenticada futura:** integração com Supabase/VR Presente, controle de perfil e RLS.
- Uma senha implementada apenas em JavaScript não protege dados incorporados ao site público.

## 13. Estrutura técnica

```text
observatorio-prova-parana/
├── index.html
├── css/
│   ├── tokens.css
│   ├── layout.css
│   ├── components.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── state.js
│   ├── filters.js
│   ├── formatters.js
│   ├── narratives.js
│   └── charts/
├── data/
│   ├── observatorio-publico.json
│   └── estudantes-privado.json   # somente versão local/restrita
└── assets/
```

O frontend será HTML5, CSS3, JavaScript ES6+ e Apache ECharts. As planilhas serão pré-processadas fora do navegador para JSON, preservando desempenho, consistência metodológica e privacidade.

## 14. Critério de aceite da primeira versão

- Totais conciliados: 858 previstos, 802 participantes, 56 ausentes e 25 turmas.
- Nenhum nome ou CGM no pacote público.
- Todos os gráficos respondem a uma pergunta pedagógica.
- Filtros funcionam sem recarregar a página.
- Comparações entre turmas permanecem dentro da mesma série.
- Links de materiais abrem em nova guia.
- Metodologia visível no próprio site.
- Layout adequado a telão, desktop e tablet.

## 15. Decisão de projeto

A primeira implementação deve priorizar a versão pública agregada e, em seguida, gerar uma versão pedagógica local com estudantes. O JSON agregado criado junto deste relatório já está pronto para servir como base da primeira versão do frontend.