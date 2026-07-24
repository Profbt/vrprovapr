(function () {
  'use strict';

  const data = window.OBSERVATORIO_DATA;
  const comparison = window.COMPARACAO_ESCOLAS_DATA;
  const charts = window.OBSCharts;
  if (!data) {
    document.body.innerHTML = '<main style="padding:40px;font-family:system-ui"><h1>Dados não encontrados</h1><p>Verifique o arquivo data/observatorio-publico.js.</p></main>';
    return;
  }

  const state = {
    view: 'overview',
    classesSeries: String(data.series[0].serie_ordem),
    classesSort: 'media-desc',
    learningSeries: String(data.series[0].serie_ordem),
    descriptorSeries: '11',
    descriptorComponent: 'MATEMÁTICA',
    descriptorPriority: 'all',
    descriptorEvidence: 'all',
    descriptorSearch: '',
    histogramSeries: 'all',
    comparisonSeries: '11',
    comparisonDescriptorSeries: '11',
    comparisonDescriptorComponent: 'all',
    comparisonDescriptorEvidence: '2plus',
    comparisonDescriptorSearch: '',
    presenting: false
  };

  const viewOrder = ['overview','participation','performance','classes','learning','descriptors','priorities','comparison','methodology'];
  const titles = Object.fromEntries(viewOrder.map(v => [v, document.getElementById(`view-${v}`).dataset.title]));
  const fmtNumber = new Intl.NumberFormat('pt-BR', {maximumFractionDigits: 2});
  const fmtInt = new Intl.NumberFormat('pt-BR', {maximumFractionDigits: 0});
  const pct = (value, digits = 2) => `${Number(value).toLocaleString('pt-BR', {minimumFractionDigits: digits, maximumFractionDigits: digits})}%`;
  const pp = value => `${Number(value).toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})} p.p.`;
  const esc = value => String(value ?? '').replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  const share = (count, total) => total ? (count / total) * 100 : 0;
  const byOrder = (a,b) => a.serie_ordem-b.serie_ordem;
  const safeChart = (method, ...args) => {
    if (!charts || typeof charts[method] !== 'function') return null;
    try {
      return charts[method](...args);
    } catch (error) {
      console.error(`[Observatório] Falha ao executar o gráfico ${method}:`, error);
      return null;
    }
  };

  function kpiCard(label, value, foot, kind='calculated') {
    return `<article class="kpi-card ${kind}"><span class="kpi-label">${esc(label)}</span><strong class="kpi-value">${esc(value)}</strong><span class="kpi-foot">${esc(foot)}</span></article>`;
  }
  function narrative(index, title, text) {
    return `<div class="narrative-item"><span class="narrative-number">${index}</span><div><strong>${esc(title)}</strong><p>${esc(text)}</p></div></div>`;
  }
  function tag(text, type='info') { return `<span class="tag tag-${type}">${esc(text)}</span>`; }
  function seriesByOrder(order) { return data.series.find(s => String(s.serie_ordem) === String(order)); }
  function seriesOptions(includeAll=false) {
    const items = [...data.series].sort(byOrder).map(s => `<option value="${s.serie_ordem}">${esc(s.serie)}</option>`).join('');
    return includeAll ? `<option value="all">Todas as séries</option>${items}` : items;
  }

  function populateSelects() {
    const hist = document.getElementById('histogramSeriesSelect');
    hist.innerHTML = `<option value="all">Escola inteira</option>${seriesOptions()}`;
    hist.value = state.histogramSeries;
    document.getElementById('classesSeriesSelect').innerHTML = seriesOptions();
    document.getElementById('classesSeriesSelect').value = state.classesSeries;
    document.getElementById('learningSeriesSelect').innerHTML = seriesOptions();
    document.getElementById('learningSeriesSelect').value = state.learningSeries;
    document.getElementById('descriptorSeriesSelect').innerHTML = seriesOptions(true);
    document.getElementById('descriptorSeriesSelect').value = state.descriptorSeries;
    updateDescriptorComponents();
    if (comparison) {
      const options = [...comparison.series].sort((a,b)=>a.serie_ordem-b.serie_ordem)
        .map(s => `<option value="${s.serie_ordem}">${esc(s.serie)}</option>`).join('');
      document.getElementById('comparisonSeriesSelect').innerHTML = options;
      document.getElementById('comparisonSeriesSelect').value = state.comparisonSeries;
      document.getElementById('comparisonDescriptorSeriesSelect').innerHTML = `<option value="all">Todas as séries</option>${options}`;
      document.getElementById('comparisonDescriptorSeriesSelect').value = state.comparisonDescriptorSeries;
      updateComparisonDescriptorComponents();
    }
  }

  function updateDescriptorComponents() {
    const select = document.getElementById('descriptorComponentSelect');
    const components = [...new Set(data.descritores
      .filter(d => state.descriptorSeries === 'all' || String(d.serie_ordem) === state.descriptorSeries)
      .map(d => d.componente))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
    select.innerHTML = `<option value="all">Todos os componentes</option>${components.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}`;
    if (!components.includes(state.descriptorComponent)) state.descriptorComponent = components.includes('MATEMÁTICA') ? 'MATEMÁTICA' : 'all';
    select.value = state.descriptorComponent;
  }


  function updateComparisonDescriptorComponents() {
    if (!comparison) return;
    const select = document.getElementById('comparisonDescriptorComponentSelect');
    const components = [...new Set(comparison.descritores_comuns
      .filter(d => state.comparisonDescriptorSeries === 'all' || String(d.serie_ordem) === state.comparisonDescriptorSeries)
      .map(d => d.componente))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
    select.innerHTML = `<option value="all">Todos os componentes</option>${components.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('')}`;
    if (!components.includes(state.comparisonDescriptorComponent)) state.comparisonDescriptorComponent = 'all';
    select.value = state.comparisonDescriptorComponent;
  }

  function filteredComparisonDescriptors() {
    if (!comparison) return [];
    const search = state.comparisonDescriptorSearch.trim().toLocaleLowerCase('pt-BR');
    return comparison.descritores_comuns.filter(d => {
      if (state.comparisonDescriptorSeries !== 'all' && String(d.serie_ordem) !== state.comparisonDescriptorSeries) return false;
      if (state.comparisonDescriptorComponent !== 'all' && d.componente !== state.comparisonDescriptorComponent) return false;
      if (state.comparisonDescriptorEvidence === '2plus' && d.itens < 2) return false;
      if (['1','2','3'].includes(state.comparisonDescriptorEvidence) && d.itens !== Number(state.comparisonDescriptorEvidence)) return false;
      if (search && !`${d.codigo} ${d.texto} ${d.componente} ${d.serie}`.toLocaleLowerCase('pt-BR').includes(search)) return false;
      return true;
    }).sort((a,b)=>a.gap-b.gap || b.itens-a.itens);
  }

  function renderComparison() {
    if (!comparison) return;
    const r = comparison.resumo;
    const common = comparison.itens_comuns;
    document.getElementById('comparisonKpis').innerHTML = [
      kpiCard('Participantes — VR', fmtInt.format(r.vicente.participantes), `${r.turmas_vicente} turmas`, 'calculated'),
      kpiCard('Participantes — referência', fmtInt.format(r.referencia.participantes), `${r.turmas_referencia} turmas`, 'calculated'),
      kpiCard('Participação — VR', pct(r.vicente.participacao), `Referência: ${pct(r.referencia.participacao)}`, 'warning'),
      kpiCard('Média simples — VR', pct(r.vicente.media), `Referência: ${pct(r.referencia.media)}`, 'warning'),
      kpiCard('Gap da média', pp(r.gap_media), 'VR − escola de referência', 'warning'),
      kpiCard('Itens idênticos', fmtInt.format(common.quantidade), `${common.itens_vicente_superior} com resultado superior no VR`, 'calculated')
    ].join('');

    const recurringWins = comparison.descritores_comuns.filter(d=>d.itens>=2 && d.min_gap>0).length;
    const largestSeriesGap = [...comparison.series].sort((a,b)=>a.gap_media-b.gap_media)[0];
    document.getElementById('comparisonNarratives').innerHTML = [
      narrative('01','Participação mais alta na referência',`A diferença de participação é de ${pp(Math.abs(r.gap_participacao))}; a referência teve apenas ${r.referencia.ausentes} ausentes.`),
      narrative('02','Distância em todas as séries',`${largestSeriesGap.serie} apresenta o maior gap de média simples: ${pp(largestSeriesGap.gap_media)}.`),
      narrative('03','Comparação curricular direta',`${common.quantidade} itens possuem exatamente o mesmo código; neles, o gap médio é de ${pp(common.gap)}.`),
      narrative('04','Pontos de apoio',`${common.itens_vicente_superior} itens tiveram resultado superior no Vicente Rijo. Há ${recurringWins} descritor(es) de 2 ou 3 itens com superioridade em todos os itens.`)
    ].join('');

    const rows = filteredComparisonDescriptors();
    document.getElementById('comparisonDescriptorCount').textContent = `${fmtInt.format(rows.length)} descritor(es)`;
    document.getElementById('comparisonDescriptorTableBody').innerHTML = rows.map(d => {
      const gapType = d.gap >= 0 ? 'good' : d.gap <= -20 ? 'risk' : 'watch';
      const gapText = `${d.gap > 0 ? '+' : ''}${pp(d.gap)}`;
      return `<tr><td>${esc(d.serie)}</td><td>${esc(d.componente)}</td><td><strong>${esc(d.codigo||'—')}</strong></td><td>${esc(d.texto)}</td><td class="num">${d.itens}</td><td class="num">${pct(d.vicente)}</td><td class="num">${pct(d.referencia)}</td><td class="num">${tag(gapText,gapType)}</td><td>${esc(d.consistencia)}<br><span class="muted">${esc(d.evidencia)}</span></td></tr>`;
    }).join('');
  }

  function renderOverview() {
    const o = data.indicadores_oficiais;
    const c = data.indicadores_calculados_escola;
    const gapNre = o.acertos_escola - o.acertos_nre;
    const gapRede = o.acertos_escola - o.acertos_rede;
    document.getElementById('overviewKpis').innerHTML = [
      kpiCard('Turmas avaliadas', `${o.turmas_avaliadas}/${o.turmas_previstas}`, 'Cobertura integral das turmas', 'official'),
      kpiCard('Estudantes previstos', fmtInt.format(o.alunos_previstos), 'Base de estudantes', 'official'),
      kpiCard('Provas realizadas', fmtInt.format(o.provas_realizadas), `${fmtInt.format(c.ausentes)} ausentes`, 'official'),
      kpiCard('Participação', pct(o.participacao), 'Indicador oficial', 'official'),
      kpiCard('Acertos da escola', pct(o.acertos_escola), 'Resultado oficial', 'official'),
      kpiCard('Gap para o NRE', pp(gapNre), `Gap para a Rede: ${pp(gapRede)}`, 'warning')
    ].join('');

    const prioritySeries = [...data.series].sort((a,b)=>a.media-b.media)[0];
    const dispersionSeries = [...data.series].sort((a,b)=>b.iqr-a.iqr)[0];
    const fullClasses = data.turmas.filter(t=>t.participacao===100);
    document.getElementById('overviewNarratives').innerHTML = [
      narrative('01','Participação elevada',`${o.participacao.toLocaleString('pt-BR')}% dos estudantes previstos realizaram a prova; ${fullClasses.length} turmas atingiram 100%.`),
      narrative('02','Desafio institucional',`A escola ficou ${Math.abs(gapNre).toLocaleString('pt-BR',{minimumFractionDigits:2})} p.p. abaixo do NRE e ${Math.abs(gapRede).toLocaleString('pt-BR',{minimumFractionDigits:2})} p.p. abaixo da Rede Estadual.`),
      narrative('03','Foco prioritário',`${prioritySeries.serie} apresenta a menor média calculada (${pct(prioritySeries.media)}) e ${pct(share(prioritySeries.abaixo_40,prioritySeries.participantes),1)} dos participantes abaixo de 40%.`),
      narrative('04','Heterogeneidade',`${dispersionSeries.serie} possui o maior intervalo interquartil (${pp(dispersionSeries.iqr)}), indicando maior dispersão entre estudantes.`)
    ].join('');
  }

  function renderParticipationInsights() {
    const full = data.turmas.filter(t=>t.participacao===100);
    const lowest = [...data.turmas].sort((a,b)=>a.participacao-b.participacao)[0];
    const highestAbsence = [...data.turmas].sort((a,b)=>b.ausentes-a.ausentes)[0];
    document.getElementById('participationInsights').innerHTML = [
      `<article class="insight-card"><span class="value">${full.length}</span><strong>turmas com 100%</strong><p>${esc(full.map(t=>t.turma).join(', '))}.</p></article>`,
      `<article class="insight-card"><span class="value">${pct(lowest.participacao,1)}</span><strong>menor participação</strong><p>${esc(lowest.turma)} teve ${lowest.ausentes} ausentes.</p></article>`,
      `<article class="insight-card"><span class="value">${highestAbsence.ausentes}</span><strong>maior número de ausentes</strong><p>${esc(highestAbsence.turma)}; a média deve ser lida com menor representatividade.</p></article>`
    ].join('');
  }

  function renderPerformance() {
    const c = data.indicadores_calculados_escola;
    document.getElementById('performanceKpis').innerHTML = [
      kpiCard('Média simples', pct(c.media), '802 estudantes presentes'),
      kpiCard('Mediana', pct(c.mediana), 'Metade acima e metade abaixo'),
      kpiCard('Primeiro quartil', pct(c.q1), '25% até este resultado'),
      kpiCard('Terceiro quartil', pct(c.q3), '75% até este resultado'),
      kpiCard('Abaixo de 40%', pct(share(c.abaixo_40,c.participantes),1), `${c.abaixo_40} estudantes`, 'warning')
    ].join('');

    const highest = [...data.series].sort((a,b)=>b.media-a.media)[0];
    const lowest = [...data.series].sort((a,b)=>a.media-b.media)[0];
    const disperse = [...data.series].sort((a,b)=>b.iqr-a.iqr)[0];
    document.getElementById('performanceInsights').innerHTML = [
      `<article class="insight-card"><span class="value">${pct(highest.media)}</span><strong>maior média por série</strong><p>${esc(highest.serie)}, com mediana de ${pct(highest.mediana)}.</p></article>`,
      `<article class="insight-card"><span class="value">${pct(lowest.media)}</span><strong>menor média por série</strong><p>${esc(lowest.serie)} concentra ${lowest.abaixo_30} estudantes abaixo de 30%.</p></article>`,
      `<article class="insight-card"><span class="value">${pp(disperse.iqr)}</span><strong>maior heterogeneidade</strong><p>${esc(disperse.serie)} possui o maior intervalo entre Q1 e Q3.</p></article>`
    ].join('');
  }

  function classReading(turma, series) {
    const highParticipation = turma.participacao >= data.indicadores_oficiais.participacao;
    const aboveMean = turma.media >= series.media;
    if (highParticipation && aboveMean) return ['Destaque interno','good'];
    if (!highParticipation && aboveMean) return ['Média alta, participação menor','watch'];
    if (highParticipation && !aboveMean) return ['Prioridade pedagógica','risk'];
    return ['Atenção combinada','risk'];
  }

  function renderClasses() {
    const series = seriesByOrder(state.classesSeries);
    let rows = data.turmas.filter(t=>String(t.serie_ordem)===state.classesSeries);
    const [field,direction] = state.classesSort.split('-');
    rows = [...rows].sort((a,b)=>(direction==='desc'?b[field]-a[field]:a[field]-b[field]));
    document.getElementById('classesTableTitle').textContent = `Turmas da ${series.serie}`;
    document.getElementById('seriesProfile').innerHTML = [
      kpiCard('Participação',pct(series.participacao),'Série selecionada','official'),
      kpiCard('Média',pct(series.media),'Média simples dos presentes'),
      kpiCard('Mediana',pct(series.mediana),'Centro da distribuição'),
      kpiCard('IQR',pp(series.iqr),'Heterogeneidade interna',series.iqr>28?'warning':'calculated')
    ].join('');

    document.querySelector('#classesTable tbody').innerHTML = rows.map(t=>{
      const reading=classReading(t,series);
      return `<tr><td><strong>${esc(t.turma)}</strong><br><span class="muted">${esc(t.programa)}</span></td><td><strong>${pct(t.participacao,1)}</strong><div class="progress"><span style="width:${Math.min(100,t.participacao)}%"></span></div></td><td class="num">${pct(t.media)}</td><td class="num">${pct(t.mediana)}</td><td class="num">${pp(t.iqr)}</td><td class="num">${pct(share(t.abaixo_30,t.participantes),1)}</td><td class="num">${pct(share(t.acima_ou_igual_70,t.participantes),1)}</td><td>${tag(reading[0],reading[1])}</td></tr>`;
    }).join('');

    document.getElementById('classBandGrid').innerHTML = rows.map(t=>{
      const bands=[t.faixas.abaixo_30,t.faixas['30_39'],t.faixas['40_49'],t.faixas['50_59'],t.faixas['60_69'],t.faixas['70_79'],t.faixas['80_mais']];
      const total=bands.reduce((a,b)=>a+b,0);
      return `<div class="class-band-card"><h4>${esc(t.turma)}</h4><div class="stacked-bar" title="Distribuição de ${total} participantes">${bands.map((v,i)=>`<span class="band-${i+1}" style="width:${share(v,total)}%"></span>`).join('')}</div><div class="band-legend"><span>&lt;30: ${bands[0]}</span><span>30–39: ${bands[1]}</span><span>40–49: ${bands[2]}</span><span>50–59: ${bands[3]}</span><span>60–69: ${bands[4]}</span><span>70–79: ${bands[5]}</span><span>80+: ${bands[6]}</span></div></div>`;
    }).join('');
  }

  function renderLearningNarratives() {
    const series = seriesByOrder(state.learningSeries);
    const rows = data.componentes.filter(c=>String(c.serie_ordem)===state.learningSeries).sort((a,b)=>b.media_itens-a.media_itens);
    const strongest=rows.slice(0,2), weakest=rows.slice(-2).reverse();
    const limited=rows.filter(c=>c.itens<=3);
    document.getElementById('componentRankingTitle').textContent = `Componentes da ${series.serie}`;
    document.getElementById('componentNarratives').innerHTML = [
      narrative('01','Maiores desempenhos relativos',`${strongest.map(c=>`${c.componente} (${pct(c.media_itens)})`).join(' e ')} aparecem no topo da própria série.`),
      narrative('02','Componentes prioritários',`${weakest.map(c=>`${c.componente} (${pct(c.media_itens)})`).join(' e ')} apresentam os menores resultados internos.`),
      narrative('03','Cuidado com a quantidade de itens',limited.length?`${limited.length} componente(s) possuem apenas três itens e precisam de leitura contextualizada.`:'Todos os componentes possuem mais de três itens.'),
      narrative('04','Próximo nível de análise','Clique em Descritores para verificar se a dificuldade é recorrente em diferentes itens da mesma habilidade.')
    ].join('');
  }

  function filteredDescriptors() {
    const q=state.descriptorSearch.trim().toLocaleLowerCase('pt-BR');
    return data.descritores.filter(d=>{
      if(state.descriptorSeries!=='all'&&String(d.serie_ordem)!==state.descriptorSeries)return false;
      if(state.descriptorComponent!=='all'&&d.componente!==state.descriptorComponent)return false;
      if(state.descriptorPriority!=='all'&&d.prioridade_analitica!==state.descriptorPriority)return false;
      if(state.descriptorEvidence!=='all'&&String(d.itens)!==state.descriptorEvidence)return false;
      if(q&&!`${d.codigo} ${d.texto} ${d.conteudo} ${d.componente} ${d.serie}`.toLocaleLowerCase('pt-BR').includes(q))return false;
      return true;
    }).sort((a,b)=>a.media_itens-b.media_itens||b.itens-a.itens);
  }

  function priorityTag(priority) {
    if(priority.includes('Crítica'))return tag(priority,'risk');
    if(priority.includes('Alta')||priority.includes('Alerta'))return tag(priority,'watch');
    if(priority==='Atenção')return tag(priority,'watch');
    if(priority==='Monitoramento')return tag(priority,'info');
    return tag(priority,'good');
  }

  function renderDescriptors() {
    const rows=filteredDescriptors();
    document.getElementById('descriptorResultCount').textContent=`${rows.length} resultado(s)`;
    const tableRows=rows.slice(0,120);
    document.querySelector('#descriptorTable tbody').innerHTML=tableRows.map(d=>{
      const materials=d.links.length?d.links.map((l,i)=>`<a class="material-link" href="${esc(l)}" target="_blank" rel="noopener noreferrer">Abrir${d.links.length>1?` ${i+1}`:''}</a>`).join(' '):'—';
      return `<tr><td>${esc(d.serie)}</td><td>${esc(d.componente)}</td><td><strong>${esc(d.codigo||'—')}</strong></td><td>${esc(d.texto)}</td><td class="num">${d.itens}</td><td class="num">${pct(d.media_itens)}</td><td class="num">${pct(d.min_item)}–${pct(d.max_item)}</td><td>${esc(d.evidencia)}</td><td>${priorityTag(d.prioridade_analitica)}</td><td>${materials}</td></tr>`;
    }).join('');

    const avg=rows.length?rows.reduce((s,d)=>s+d.media_itens,0)/rows.length:0;
    const limited=rows.filter(d=>d.itens===1).length;
    const recurring=rows.filter(d=>['Crítica recorrente','Alta recorrente'].includes(d.prioridade_analitica)).length;
    const links=new Set(rows.flatMap(d=>d.links)).size;
    document.getElementById('descriptorSummary').innerHTML=`<div class="panel-header"><div><span class="panel-kicker">Síntese do filtro</span><h3>Qualidade da evidência</h3></div></div><div class="descriptor-stat-grid"><div class="descriptor-stat"><strong>${rows.length}</strong><span>descritores</span></div><div class="descriptor-stat"><strong>${pct(avg)}</strong><span>média dos itens</span></div><div class="descriptor-stat"><strong>${limited}</strong><span>com 1 item</span></div><div class="descriptor-stat"><strong>${recurring}</strong><span>prioridades recorrentes</span></div><div class="descriptor-stat"><strong>${links}</strong><span>materiais únicos</span></div><div class="descriptor-stat"><strong>${rows.reduce((s,d)=>s+d.itens,0)}</strong><span>itens considerados</span></div></div><div class="descriptor-note"><strong>Leitura responsável:</strong> descritores com um item indicam alerta, mas não confirmam recorrência. Priorize inicialmente dificuldades repetidas em dois ou três itens.</div>`;
    if(state.view==='descriptors') safeChart('descriptorPriority',rows);
  }

  function componentAction(component) {
    if(component.includes('MATEMÁTICA')||component.includes('FINANCEIRA')) return 'Retomar conceitos em blocos curtos, modelar a resolução, usar exercícios graduados e finalizar com um item equivalente de verificação.';
    if(component.includes('PORTUGUESA')||component.includes('INGLE')) return 'Realizar leitura guiada, pedir justificativa das alternativas, comparar estratégias de compreensão e trabalhar textos de diferentes gêneros.';
    if(component.includes('CIÊNCIAS')||component.includes('BIOLOGIA')||component.includes('FÍSICA')||component.includes('QUÍMICA')) return 'Combinar representação visual, investigação orientada, explicitação do vocabulário científico e aplicação em situações concretas.';
    if(component.includes('HISTÓRIA')||component.includes('GEOGRAFIA')||component.includes('SOCIOLOGIA')||component.includes('FILOSOFIA')) return 'Trabalhar fontes, mapas, linhas do tempo e relações de causa e consequência, exigindo argumentação apoiada em evidências.';
    return 'Planejar retomada focalizada na habilidade, alternar explicação e prática e verificar a aprendizagem com item de estrutura equivalente.';
  }

  function renderPriorities() {
    const recurring=data.descritores.filter(d=>['Crítica recorrente','Alta recorrente'].includes(d.prioridade_analitica));
    const groups=new Map();
    recurring.forEach(d=>{
      const key=`${d.serie_ordem}|${d.componente}`;
      if(!groups.has(key))groups.set(key,{serie:d.serie,serie_ordem:d.serie_ordem,componente:d.componente,items:[]});
      groups.get(key).items.push(d);
    });
    const plans=[...groups.values()].map(g=>({
      ...g,
      count:g.items.length,
      avg:g.items.reduce((s,d)=>s+d.media_itens,0)/g.items.length,
      min:[...g.items].sort((a,b)=>a.media_itens-b.media_itens)[0],
      totalItems:g.items.reduce((s,d)=>s+d.itens,0)
    })).sort((a,b)=>a.avg-b.avg||b.count-a.count).slice(0,6);

    document.getElementById('actionPlanGrid').innerHTML=plans.map((p,index)=>`<article class="action-card"><div class="action-card-top"><div><span class="panel-kicker">Prioridade ${index+1}</span><h3>${esc(p.serie)} · ${esc(p.componente)}</h3></div>${tag(p.avg<25?'Muito alta':'Alta',p.avg<25?'risk':'watch')}</div><dl><div><dt>Evidência</dt><dd>${p.count} descritor(es) recorrente(s), ${p.totalItems} itens e média de ${pct(p.avg)}.</dd></div><div><dt>Habilidade mais crítica</dt><dd><strong>${esc(p.min.codigo)}</strong> — ${esc(p.min.texto)} (${pct(p.min.media_itens)}).</dd></div><div><dt>Intervenção sugerida</dt><dd>${esc(componentAction(p.componente))}</dd></div><div><dt>Indicador de acompanhamento</dt><dd>Reaplicar itens equivalentes e comparar média, distribuição e percentual abaixo de 40%.</dd></div></dl></article>`).join('');
  }

  function renderStatic() {
    populateSelects();
    renderOverview();
    renderParticipationInsights();
    renderPerformance();
    renderClasses();
    renderLearningNarratives();
    renderDescriptors();
    renderPriorities();
    renderComparison();
  }

  function renderChartsForView(view) {
    if(!charts)return;
    switch(view){
      case 'overview':
        safeChart('benchmark',data);
        break;
      case 'participation':
        safeChart('participationSeries',data);
        safeChart('participationClasses',data);
        safeChart('participationScatter',data);
        break;
      case 'performance':
        safeChart('histogram',data,state.histogramSeries);
        safeChart('performanceSeries',data);
        safeChart('boxplotSeries',data);
        break;
      case 'learning':
        safeChart('heatmap',data);
        safeChart('componentRanking',data,state.learningSeries);
        break;
      case 'descriptors':
        safeChart('descriptorPriority',filteredDescriptors());
        break;
      case 'priorities':
        safeChart('priorityMatrix',data);
        break;
      case 'comparison':
        if(comparison){
          safeChart('comparisonOverall',comparison);
          safeChart('comparisonSeries',comparison);
          safeChart('comparisonParticipation',comparison);
          safeChart('comparisonCommonItems',comparison);
          safeChart('comparisonComponents',comparison,state.comparisonSeries);
        }
        break;
    }
    setTimeout(()=>safeChart('resizeVisible'),80);
  }

  function showView(view) {
    if(!viewOrder.includes(view))return;
    state.view=view;
    document.querySelectorAll('.view').forEach(el=>el.classList.toggle('is-active',el.id===`view-${view}`));
    document.querySelectorAll('.nav-item').forEach(el=>el.classList.toggle('is-active',el.dataset.view===view));
    document.getElementById('pageTitle').textContent=titles[view];
    document.getElementById('presentationCounter').textContent=`${viewOrder.indexOf(view)+1} / ${viewOrder.length}`;
    window.scrollTo({top:0,behavior:'smooth'});
    renderChartsForView(view);
    closeMobileMenu();
  }

  function openMobileMenu(){document.getElementById('sidebar').classList.add('is-open');document.getElementById('mobileOverlay').classList.add('is-open');}
  function closeMobileMenu(){document.getElementById('sidebar').classList.remove('is-open');document.getElementById('mobileOverlay').classList.remove('is-open');}

  async function togglePresentation(forceExit=false) {
    state.presenting = forceExit ? false : !state.presenting;
    document.body.classList.toggle('is-presenting',state.presenting);
    document.getElementById('appShell').classList.toggle('presentation',state.presenting);
    document.getElementById('presentationButton').textContent=state.presenting?'Sair da apresentação':'Modo apresentação';
    if(state.presenting){
      try{if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();}catch(_e){}
    }else{
      try{if(document.fullscreenElement)await document.exitFullscreen();}catch(_e){}
    }
    setTimeout(()=>safeChart('resizeVisible'),120);
  }

  function moveView(delta){const index=viewOrder.indexOf(state.view);showView(viewOrder[(index+delta+viewOrder.length)%viewOrder.length]);}

  function bindEvents() {
    document.querySelectorAll('.nav-item').forEach(btn=>btn.addEventListener('click',()=>showView(btn.dataset.view)));
    document.getElementById('menuButton').addEventListener('click',openMobileMenu);
    document.getElementById('mobileOverlay').addEventListener('click',closeMobileMenu);
    document.getElementById('printButton').addEventListener('click',()=>window.print());
    document.getElementById('presentationButton').addEventListener('click',()=>togglePresentation());
    document.getElementById('exitPresentationButton').addEventListener('click',()=>togglePresentation(true));
    document.getElementById('previousViewButton').addEventListener('click',()=>moveView(-1));
    document.getElementById('nextViewButton').addEventListener('click',()=>moveView(1));

    document.getElementById('histogramSeriesSelect').addEventListener('change',e=>{state.histogramSeries=e.target.value;safeChart('histogram',data,state.histogramSeries);});
    document.getElementById('classesSeriesSelect').addEventListener('change',e=>{state.classesSeries=e.target.value;renderClasses();});
    document.getElementById('classesSortSelect').addEventListener('change',e=>{state.classesSort=e.target.value;renderClasses();});
    document.getElementById('learningSeriesSelect').addEventListener('change',e=>{state.learningSeries=e.target.value;renderLearningNarratives();safeChart('componentRanking',data,state.learningSeries);});
    document.getElementById('descriptorSeriesSelect').addEventListener('change',e=>{state.descriptorSeries=e.target.value;updateDescriptorComponents();renderDescriptors();});
    document.getElementById('descriptorComponentSelect').addEventListener('change',e=>{state.descriptorComponent=e.target.value;renderDescriptors();});
    document.getElementById('descriptorPrioritySelect').addEventListener('change',e=>{state.descriptorPriority=e.target.value;renderDescriptors();});
    document.getElementById('descriptorEvidenceSelect').addEventListener('change',e=>{state.descriptorEvidence=e.target.value;renderDescriptors();});
    document.getElementById('descriptorSearchInput').addEventListener('input',e=>{state.descriptorSearch=e.target.value;renderDescriptors();});
    if(comparison){
      document.getElementById('comparisonSeriesSelect').addEventListener('change',e=>{state.comparisonSeries=e.target.value;safeChart('comparisonComponents',comparison,state.comparisonSeries);});
      document.getElementById('comparisonDescriptorSeriesSelect').addEventListener('change',e=>{state.comparisonDescriptorSeries=e.target.value;updateComparisonDescriptorComponents();renderComparison();});
      document.getElementById('comparisonDescriptorComponentSelect').addEventListener('change',e=>{state.comparisonDescriptorComponent=e.target.value;renderComparison();});
      document.getElementById('comparisonDescriptorEvidenceSelect').addEventListener('change',e=>{state.comparisonDescriptorEvidence=e.target.value;renderComparison();});
      document.getElementById('comparisonDescriptorSearchInput').addEventListener('input',e=>{state.comparisonDescriptorSearch=e.target.value;renderComparison();});
    }

    window.addEventListener('resize',()=>safeChart('resizeAll'));
    document.addEventListener('keydown',e=>{
      if(!state.presenting)return;
      if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();moveView(1);}
      if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();moveView(-1);}
      if(e.key==='Escape'){togglePresentation(true);}
    });
    document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&state.presenting)togglePresentation(true);});
  }

  bindEvents();
  try {
    renderStatic();
  } catch (error) {
    console.error('[Observatório] Falha ao preparar os dados da interface:', error);
    const warning=document.getElementById('chartWarning');
    if(warning){
      warning.classList.remove('is-hidden');
      warning.textContent='Uma parte da interface encontrou um erro, mas a navegação permanece disponível. Recarregue a página após substituir todos os arquivos da versão.';
    }
  }
  if(!window.echarts)document.getElementById('chartWarning').classList.remove('is-hidden');
  showView('overview');
})();
