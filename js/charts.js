(function (global) {
  'use strict';

  const instances = new Map();
  const COLORS = {
    navy: '#0b2748', blue: '#0878d1', sky: '#42a7e8', cyan: '#38d6c7',
    green: '#16865f', amber: '#d98a00', red: '#c84545', purple: '#6565b8',
    grid: '#dce6f0', text: '#40556d', muted: '#7a8da0'
  };
  const SERIES_COLORS = ['#0878d1','#38a8d8','#38bfae','#68ad67','#c4a43b','#d87c3f','#bb535a'];

  const esc = (value) => String(value ?? '').replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  const pct = value => {
    const raw = value && typeof value === 'object' && 'value' in value ? value.value : value;
    const numeric = Number(raw);
    return Number.isFinite(numeric) ? `${numeric.toFixed(2).replace('.', ',')}%` : '—';
  };
  const pp = value => {
    const numeric = Number(value);
    return Number.isFinite(numeric) ? `${numeric > 0 ? '+' : ''}${numeric.toFixed(2).replace('.', ',')} p.p.` : '—';
  };
  const shortComponent = value => String(value)
    .replace('CIÊNCIAS NATURAIS-EF','CIÊNCIAS')
    .replace('LINGUA ESTRANGEIRA - INGLÊS','INGLÊS')
    .replace('LÍNGUA PORTUGUESA','PORTUGUESA')
    .replace('EDUCAÇÃO FINANCEIRA','ED. FINANCEIRA')
    .replace('PENSAMENTO COMPUTACIONAL','PENS. COMPUTACIONAL')
    .replace('TECNOLOGIA E QUÍMICA EM AÇÃO','TEC. E QUÍMICA')
    .replace('MÍDIAS DIGITAIS E PROCESSOS CRIATIVOS II','MÍDIAS DIGITAIS')
    .replace('HISTÓRIA ECONÔMICA DO PARANÁ','HIST. ECON. PARANÁ')
    .replace('LINGUA INGLESA I','INGLÊS I')
    .replace('LINGUA ESPANHOLA I','ESPANHOL I');

  function fallback(el, message) {
    el.innerHTML = `<div style="height:100%;min-height:280px;display:grid;place-items:center;padding:24px;text-align:center;color:#687b90;background:#f7fafc;border-radius:12px"><div><strong style="display:block;color:#40556d;margin-bottom:6px">Visualização indisponível</strong>${esc(message || 'A biblioteca de gráficos não foi carregada.')}</div></div>`;
  }

  function chart(id, option) {
    const el = document.getElementById(id);
    if (!el) return null;
    if (!global.echarts) {
      fallback(el, 'Conecte o dispositivo à internet para carregar os gráficos interativos.');
      return null;
    }
    try {
      let instance = instances.get(id);
      if (!instance) {
        instance = global.echarts.init(el, null, {renderer: 'canvas'});
        instances.set(id, instance);
      }
      instance.setOption(option, true);
      return instance;
    } catch (error) {
      console.error(`[Observatório] Falha ao renderizar o gráfico ${id}:`, error);
      const stale = instances.get(id);
      if (stale) {
        try { stale.dispose(); } catch (_disposeError) {}
        instances.delete(id);
      }
      fallback(el, 'Este gráfico encontrou um erro de renderização. Os demais módulos continuam disponíveis.');
      return null;
    }
  }

  const toolbox = {
    right: 4,
    top: 0,
    itemSize: 15,
    feature: { saveAsImage: {title: 'Salvar gráfico', pixelRatio: 2}, restore: {title: 'Restaurar'} },
    iconStyle: {borderColor: COLORS.muted}
  };

  const common = {
    animationDuration: 650,
    textStyle: {fontFamily: 'Inter, system-ui, sans-serif', color: COLORS.text},
    toolbox
  };

  function benchmark(data) {
    const o = data.indicadores_oficiais;
    chart('chartBenchmark', {
      ...common,
      grid: {left: 102, right: 38, top: 35, bottom: 35},
      tooltip: {trigger: 'axis', axisPointer: {type:'shadow'}, valueFormatter: pct},
      xAxis: {type:'value', min: 0, max: 60, axisLabel:{formatter:'{value}%'}, splitLine:{lineStyle:{color:COLORS.grid}}},
      yAxis: {type:'category', data:['Escola','Rede Estadual','NRE'], axisTick:{show:false}, axisLine:{show:false}},
      series: [{type:'bar', barWidth:26, data:[
        {value:o.acertos_escola,itemStyle:{color:COLORS.blue,borderRadius:[0,8,8,0]}},
        {value:o.acertos_rede,itemStyle:{color:'#b2bd65',borderRadius:[0,8,8,0]}},
        {value:o.acertos_nre,itemStyle:{color:COLORS.cyan,borderRadius:[0,8,8,0]}}
      ], label:{show:true,position:'right',formatter:p=>pct(p.value),fontWeight:800,color:COLORS.navy}}]
    });
  }

  function participationSeries(data) {
    const series = [...data.series].sort((a,b)=>a.serie_ordem-b.serie_ordem);
    chart('chartParticipationSeries', {
      ...common,
      grid:{left:50,right:25,top:38,bottom:48},
      tooltip:{trigger:'axis',axisPointer:{type:'shadow'},formatter:p=>`${esc(p[0].name)}<br><strong>${pct(p[0].value)}</strong>`},
      xAxis:{type:'category',data:series.map(s=>s.serie),axisTick:{show:false},axisLabel:{interval:0}},
      yAxis:{type:'value',min:80,max:100,axisLabel:{formatter:'{value}%'},splitLine:{lineStyle:{color:COLORS.grid}}},
      series:[{type:'bar',barWidth:'52%',data:series.map((s,i)=>({value:s.participacao,itemStyle:{color:SERIES_COLORS[i],borderRadius:[7,7,0,0]}})),label:{show:true,position:'top',formatter:p=>pct(p.value),fontSize:10,fontWeight:800},markLine:{silent:true,symbol:'none',lineStyle:{type:'dashed',color:COLORS.navy},label:{formatter:`Escola ${pct(data.indicadores_oficiais.participacao)}`,color:COLORS.navy},data:[{yAxis:data.indicadores_oficiais.participacao}]}}]
    });
  }

  function participationClasses(data) {
    const rows=[...data.turmas].sort((a,b)=>a.participacao-b.participacao);
    chart('chartParticipationClasses', {
      ...common,
      grid:{left:190,right:45,top:36,bottom:28},
      tooltip:{trigger:'axis',axisPointer:{type:'shadow'},formatter:p=>`${esc(p[0].name)}<br>Participação: <strong>${pct(p[0].value)}</strong>`},
      xAxis:{type:'value',min:80,max:100,axisLabel:{formatter:'{value}%'},splitLine:{lineStyle:{color:COLORS.grid}}},
      yAxis:{type:'category',data:rows.map(t=>t.turma),axisTick:{show:false},axisLabel:{fontSize:10,width:172,overflow:'truncate'}},
      dataZoom:[{type:'inside',yAxisIndex:0,start:0,end:62},{type:'slider',yAxisIndex:0,right:4,width:11,start:0,end:62,showDetail:false}],
      series:[{type:'bar',barWidth:12,data:rows.map(t=>({value:t.participacao,itemStyle:{color:t.participacao<90?COLORS.amber:t.participacao===100?COLORS.green:COLORS.blue,borderRadius:[0,6,6,0]}})),markLine:{silent:true,symbol:'none',lineStyle:{type:'dashed',color:COLORS.navy},label:{show:false},data:[{xAxis:data.indicadores_oficiais.participacao}]}}]
    });
  }

  function participationScatter(data) {
    const rows=[...data.turmas].sort((a,b)=>a.serie_ordem-b.serie_ordem);
    chart('chartParticipationScatter', {
      ...common,
      grid:{left:62,right:34,top:42,bottom:58},
      tooltip:{formatter:p=>{const d=p.data;return `<strong>${esc(d[3])}</strong><br>${esc(d[4])}<br>Participação: ${pct(d[0])}<br>Média: ${pct(d[1])}<br>Participantes: ${d[2]}`;}},
      xAxis:{type:'value',name:'Participação',nameLocation:'middle',nameGap:34,min:80,max:101,axisLabel:{formatter:'{value}%'},splitLine:{lineStyle:{color:COLORS.grid}}},
      yAxis:{type:'value',name:'Média calculada',nameLocation:'middle',nameGap:45,min:30,max:65,axisLabel:{formatter:'{value}%'},splitLine:{lineStyle:{color:COLORS.grid}}},
      series:[{type:'scatter',data:rows.map((t,i)=>[t.participacao,t.media,t.participantes,t.turma,t.serie,i]),symbolSize:d=>Math.max(14,Math.min(34,8+Math.sqrt(d[2])*3)),itemStyle:{color:p=>SERIES_COLORS[rows[p.data[5]].serie_ordem===6?0:rows[p.data[5]].serie_ordem===7?1:rows[p.data[5]].serie_ordem===8?2:rows[p.data[5]].serie_ordem===9?3:rows[p.data[5]].serie_ordem===10?4:rows[p.data[5]].serie_ordem===11?5:6],opacity:.82,borderColor:'#fff',borderWidth:1.5},label:{show:true,formatter:p=>String(p.data[3]).split(' — ')[0],position:'top',fontSize:9,color:COLORS.text},markLine:{silent:true,symbol:'none',label:{fontSize:9},lineStyle:{type:'dashed',color:'#7d8ea0'},data:[{xAxis:data.indicadores_oficiais.participacao,name:'Participação da escola'},{yAxis:data.indicadores_calculados_escola.media,name:'Média calculada'}]}}]
    });
  }

  function histogram(data, seriesValue) {
    let counts=data.distribuicoes.escola;
    let title='Escola inteira';
    if(seriesValue && seriesValue!=='all'){
      const found=data.distribuicoes.series.find(s=>String(s.serie_ordem)===String(seriesValue));
      if(found){counts=found.contagens;title=found.serie;}
    }
    chart('chartHistogram', {
      ...common,
      grid:{left:48,right:25,top:38,bottom:45},
      tooltip:{trigger:'axis',axisPointer:{type:'shadow'},formatter:p=>`${esc(title)}<br>Faixa ${esc(p[0].name)}%: <strong>${p[0].value} estudantes</strong>`},
      xAxis:{type:'category',data:data.distribuicoes.faixas,axisTick:{show:false},name:'Percentual de acertos',nameLocation:'middle',nameGap:30},
      yAxis:{type:'value',name:'Estudantes',splitLine:{lineStyle:{color:COLORS.grid}}},
      series:[{type:'bar',barWidth:'72%',data:counts,itemStyle:{color:COLORS.blue,borderRadius:[6,6,0,0]},label:{show:true,position:'top',fontSize:10,color:COLORS.text}}]
    });
  }

  function performanceSeries(data) {
    const rows=[...data.series].sort((a,b)=>a.serie_ordem-b.serie_ordem);
    chart('chartPerformanceSeries', {
      ...common,
      legend:{top:2,data:['Média','Mediana'],textStyle:{fontSize:10}},
      grid:{left:50,right:28,top:52,bottom:45},
      tooltip:{trigger:'axis',valueFormatter:pct},
      xAxis:{type:'category',data:rows.map(s=>s.serie),axisTick:{show:false}},
      yAxis:{type:'value',min:30,max:65,axisLabel:{formatter:'{value}%'},splitLine:{lineStyle:{color:COLORS.grid}}},
      series:[{name:'Média',type:'bar',barWidth:23,data:rows.map((s,i)=>({value:s.media,itemStyle:{color:SERIES_COLORS[i],borderRadius:[6,6,0,0]}}))},{name:'Mediana',type:'line',data:rows.map(s=>s.mediana),symbol:'circle',symbolSize:8,lineStyle:{width:3,color:COLORS.navy},itemStyle:{color:COLORS.cyan,borderColor:COLORS.navy,borderWidth:2}}]
    });
  }

  function boxplotSeries(data) {
    const rows=[...data.series].sort((a,b)=>a.serie_ordem-b.serie_ordem);
    chart('chartBoxplotSeries', {
      ...common,
      grid:{left:58,right:30,top:38,bottom:48},
      tooltip:{trigger:'item',formatter:p=>{const d=p.data.value||p.data;return `<strong>${esc(rows[p.dataIndex].serie)}</strong><br>Mínimo: ${pct(d[0])}<br>Q1: ${pct(d[1])}<br>Mediana: ${pct(d[2])}<br>Q3: ${pct(d[3])}<br>Máximo: ${pct(d[4])}`;}},
      xAxis:{type:'category',data:rows.map(s=>s.serie),boundaryGap:true,axisTick:{show:false}},
      yAxis:{type:'value',min:0,max:100,axisLabel:{formatter:'{value}%'},splitLine:{lineStyle:{color:COLORS.grid}}},
      series:[{type:'boxplot',data:rows.map((s,i)=>({value:[s.minimo,s.q1,s.mediana,s.q3,s.maximo],itemStyle:{color:SERIES_COLORS[i],borderColor:COLORS.navy}})),boxWidth:[18,42]}]
    });
  }

  function heatmap(data) {
    const series=[...data.series].sort((a,b)=>a.serie_ordem-b.serie_ordem).map(s=>s.serie);
    const components=[...new Set(data.componentes.map(c=>c.componente))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
    const points=data.componentes.map(c=>[
      components.indexOf(c.componente),
      series.indexOf(c.serie),
      Number(c.media_itens),
      Number(c.itens),
      c.componente,
      c.serie
    ]);
    chart('chartHeatmap', {
      ...common,
      grid:{left:86,right:42,top:38,bottom:130},
      tooltip:{
        confine:true,
        renderMode:'html',
        extraCssText:'max-width:420px;white-space:normal;overflow-wrap:break-word;word-break:normal;line-height:1.45;',
        formatter:p=>`<strong>${esc(p.data[5])}</strong><br>${esc(p.data[4])}<br>Média dos itens: <strong>${pct(p.data[2])}</strong><br>Itens: ${p.data[3]}`
      },
      xAxis:{
        type:'category',
        data:components.map(shortComponent),
        axisLabel:{rotate:42,fontSize:9,interval:0,width:105,overflow:'truncate'},
        axisTick:{show:false},
        splitArea:{show:true,areaStyle:{color:['#f8fafc','#f1f5f9']}}
      },
      yAxis:{
        type:'category',
        data:series,
        axisTick:{show:false},
        splitArea:{show:true,areaStyle:{color:['#f8fafc','#f1f5f9']}}
      },
      visualMap:{
        type:'continuous',
        seriesIndex:0,
        dimension:2,
        min:20,
        max:80,
        calculable:true,
        orient:'horizontal',
        left:'center',
        bottom:8,
        itemWidth:250,
        itemHeight:16,
        precision:0,
        text:['Maior','Menor'],
        textGap:10,
        inRange:{color:['#b83e48','#e08a3d','#e8c562','#8abe82','#37a6b4','#1777bc']},
        outOfRange:{color:['#e9eef5']}
      },
      dataZoom:[
        {type:'inside',xAxisIndex:0,start:0,end:62},
        {type:'slider',xAxisIndex:0,bottom:62,height:12,start:0,end:62,showDetail:false}
      ],
      series:[{
        type:'heatmap',
        data:points,
        progressive:0,
        itemStyle:{borderColor:'#ffffff',borderWidth:2},
        label:{
          show:true,
          formatter:p=>Number(p.data[2]).toFixed(0),
          fontSize:9,
          fontWeight:700,
          color:'#ffffff',
          textBorderColor:'rgba(9,39,72,.55)',
          textBorderWidth:2
        },
        emphasis:{itemStyle:{shadowBlur:12,shadowColor:'rgba(0,0,0,.28)',borderColor:'#0b2748',borderWidth:2}}
      }]
    });
  }

  function componentRanking(data, seriesOrder) {
    const rows=data.componentes.filter(c=>String(c.serie_ordem)===String(seriesOrder)).sort((a,b)=>a.media_itens-b.media_itens);
    chart('chartComponentRanking', {
      ...common,
      grid:{left:205,right:48,top:34,bottom:30},
      tooltip:{trigger:'axis',axisPointer:{type:'shadow'},formatter:p=>`${esc(rows[p[0].dataIndex].componente)}<br>Média: <strong>${pct(p[0].value)}</strong><br>Itens: ${rows[p[0].dataIndex].itens}`},
      xAxis:{type:'value',min:0,max:85,axisLabel:{formatter:'{value}%'},splitLine:{lineStyle:{color:COLORS.grid}}},
      yAxis:{type:'category',data:rows.map(c=>shortComponent(c.componente)),axisTick:{show:false},axisLabel:{fontSize:10,width:188,overflow:'truncate'}},
      series:[{type:'bar',barWidth:18,data:rows.map((c,i)=>({value:c.media_itens,itemStyle:{color:i<2?COLORS.amber:i>=rows.length-2?COLORS.green:COLORS.blue,borderRadius:[0,7,7,0]}})),label:{show:true,position:'right',formatter:p=>pct(p.value),fontWeight:800,fontSize:10}}]
    });
  }

  function descriptorPriority(rows) {
    const values=[...rows].sort((a,b)=>a.media_itens-b.media_itens).slice(0,12).reverse();
    chart('chartDescriptorPriority', {
      ...common,
      grid:{left:72,right:52,top:34,bottom:28},
      tooltip:{
        trigger:'axis',
        axisPointer:{type:'shadow'},
        confine:true,
        renderMode:'html',
        enterable:true,
        extraCssText:'max-width:460px;white-space:normal;overflow-wrap:break-word;word-break:normal;line-height:1.5;',
        position:(point,_params,_dom,_rect,size)=>{
          const margin=12;
          const maxX=Math.max(margin,size.viewSize[0]-size.contentSize[0]-margin);
          const maxY=Math.max(margin,size.viewSize[1]-size.contentSize[1]-margin);
          return [Math.min(Math.max(point[0]+14,margin),maxX),Math.min(Math.max(point[1]-size.contentSize[1]/2,margin),maxY)];
        },
        formatter:p=>{const d=values[p[0].dataIndex];return `<strong>${esc(d.codigo||'Sem código')}</strong> · ${esc(d.componente)}<br><span style="display:block;margin-top:5px">${esc(d.texto)}</span><span style="display:block;margin-top:7px">Média: <strong>${pct(d.media_itens)}</strong><br>Itens: ${d.itens}<br>${esc(d.evidencia)}</span>`;}
      },
      xAxis:{type:'value',min:0,max:100,axisLabel:{formatter:'{value}%'},splitLine:{lineStyle:{color:COLORS.grid}}},
      yAxis:{type:'category',data:values.map(d=>d.codigo||'—'),axisTick:{show:false}},
      series:[{type:'bar',barWidth:17,data:values.map(d=>({value:d.media_itens,itemStyle:{color:d.prioridade_analitica.includes('Crítica')?COLORS.red:d.prioridade_analitica.includes('Alta')?COLORS.amber:COLORS.blue,borderRadius:[0,6,6,0]}})),label:{show:true,position:'right',formatter:p=>pct(p.value),fontSize:10,fontWeight:800}}]
    });
  }

  function priorityMatrix(data) {
    const rows=data.descritores.filter(d=>['Crítica recorrente','Alta recorrente'].includes(d.prioridade_analitica));
    chart('chartPriorityMatrix', {
      ...common,
      grid:{left:62,right:45,top:45,bottom:62},
      tooltip:{formatter:p=>{const d=p.data[4];return `<strong>${esc(d.codigo)}</strong> · ${esc(d.serie)}<br>${esc(d.componente)}<br>${esc(d.texto)}<br>Média: <strong>${pct(d.media_itens)}</strong><br>Itens: ${d.itens}<br>Amplitude: ${pct(d.amplitude)}`;}},
      xAxis:{type:'value',name:'Média dos itens',nameLocation:'middle',nameGap:36,min:0,max:45,inverse:true,axisLabel:{formatter:'{value}%'},splitLine:{lineStyle:{color:COLORS.grid}}},
      yAxis:{type:'value',name:'Quantidade de itens',nameLocation:'middle',nameGap:38,min:.5,max:3.5,interval:1,splitLine:{lineStyle:{color:COLORS.grid}}},
      series:[{type:'scatter',data:rows.map(d=>[d.media_itens,d.itens,Math.max(14,Math.min(34,12+d.amplitude/4)),d.prioridade_analitica,d]),symbolSize:d=>d[2],itemStyle:{color:p=>p.data[3]==='Crítica recorrente'?COLORS.red:COLORS.amber,opacity:.78,borderColor:'#fff',borderWidth:1.5},label:{show:true,formatter:p=>p.data[4].codigo,position:'top',fontSize:9,color:COLORS.text}}]
    });
  }


  function comparisonOverall(data) {
    const r=data.resumo;
    chart('chartComparisonOverall', {
      ...common,
      legend:{top:2,data:['Vicente Rijo','Escola de referência'],textStyle:{fontSize:10}},
      grid:{left:58,right:30,top:55,bottom:42},
      tooltip:{trigger:'axis',axisPointer:{type:'shadow'},valueFormatter:pct},
      xAxis:{type:'category',data:['Média simples','Mediana'],axisTick:{show:false}},
      yAxis:{type:'value',min:0,max:100,axisLabel:{formatter:'{value}%'},splitLine:{lineStyle:{color:COLORS.grid}}},
      series:[
        {name:'Vicente Rijo',type:'bar',barWidth:30,data:[r.vicente.media,r.vicente.mediana],itemStyle:{color:COLORS.blue,borderRadius:[7,7,0,0]},label:{show:true,position:'top',formatter:p=>pct(p.value),fontWeight:800,fontSize:10}},
        {name:'Escola de referência',type:'bar',barWidth:30,data:[r.referencia.media,r.referencia.mediana],itemStyle:{color:COLORS.cyan,borderRadius:[7,7,0,0]},label:{show:true,position:'top',formatter:p=>pct(p.value),fontWeight:800,fontSize:10}}
      ]
    });
  }

  function comparisonSeries(data) {
    const rows=[...data.series].sort((a,b)=>a.serie_ordem-b.serie_ordem);
    chart('chartComparisonSeries', {
      ...common,
      legend:{top:2,data:['Vicente Rijo','Escola de referência'],textStyle:{fontSize:10}},
      grid:{left:52,right:28,top:55,bottom:46},
      tooltip:{trigger:'axis',axisPointer:{type:'shadow'},valueFormatter:pct},
      xAxis:{type:'category',data:rows.map(r=>r.serie),axisTick:{show:false},axisLabel:{interval:0}},
      yAxis:{type:'value',min:20,max:90,axisLabel:{formatter:'{value}%'},splitLine:{lineStyle:{color:COLORS.grid}}},
      series:[
        {name:'Vicente Rijo',type:'bar',barWidth:18,data:rows.map(r=>r.vicente.media),itemStyle:{color:COLORS.blue,borderRadius:[5,5,0,0]}},
        {name:'Escola de referência',type:'bar',barWidth:18,data:rows.map(r=>r.referencia.media),itemStyle:{color:COLORS.cyan,borderRadius:[5,5,0,0]}}
      ]
    });
  }

  function comparisonParticipation(data) {
    const rows=[...data.series].sort((a,b)=>a.serie_ordem-b.serie_ordem);
    chart('chartComparisonParticipation', {
      ...common,
      legend:{top:2,data:['Vicente Rijo','Escola de referência'],textStyle:{fontSize:10}},
      grid:{left:52,right:28,top:55,bottom:46},
      tooltip:{trigger:'axis',axisPointer:{type:'shadow'},valueFormatter:pct},
      xAxis:{type:'category',data:rows.map(r=>r.serie),axisTick:{show:false},axisLabel:{interval:0}},
      yAxis:{type:'value',min:85,max:100,axisLabel:{formatter:'{value}%'},splitLine:{lineStyle:{color:COLORS.grid}}},
      series:[
        {name:'Vicente Rijo',type:'bar',barWidth:18,data:rows.map(r=>r.vicente.participacao),itemStyle:{color:COLORS.blue,borderRadius:[5,5,0,0]}},
        {name:'Escola de referência',type:'bar',barWidth:18,data:rows.map(r=>r.referencia.participacao),itemStyle:{color:COLORS.cyan,borderRadius:[5,5,0,0]}}
      ]
    });
  }

  function comparisonCommonItems(data) {
    const rows=[...data.itens_comuns_por_serie].sort((a,b)=>a.serie_ordem-b.serie_ordem);
    chart('chartCommonItemsSeries', {
      ...common,
      legend:{top:2,data:['Vicente Rijo','Escola de referência'],textStyle:{fontSize:10}},
      grid:{left:54,right:30,top:56,bottom:48},
      tooltip:{trigger:'axis',axisPointer:{type:'shadow'},formatter:p=>{const row=rows[p[0].dataIndex];return `<strong>${esc(row.serie)}</strong><br>Itens idênticos: ${row.itens}<br>Vicente Rijo: <strong>${pct(row.vicente)}</strong><br>Referência: <strong>${pct(row.referencia)}</strong><br>Gap: <strong>${pp(row.gap)}</strong>`;}},
      xAxis:{type:'category',data:rows.map(r=>r.serie),axisTick:{show:false},axisLabel:{interval:0}},
      yAxis:{type:'value',min:20,max:100,axisLabel:{formatter:'{value}%'},splitLine:{lineStyle:{color:COLORS.grid}}},
      series:[
        {name:'Vicente Rijo',type:'bar',barWidth:22,data:rows.map(r=>r.vicente),itemStyle:{color:COLORS.blue,borderRadius:[6,6,0,0]}},
        {name:'Escola de referência',type:'bar',barWidth:22,data:rows.map(r=>r.referencia),itemStyle:{color:COLORS.cyan,borderRadius:[6,6,0,0]}}
      ]
    });
  }

  function comparisonComponents(data, seriesOrder) {
    const rows=data.componentes_comuns
      .filter(r=>String(r.serie_ordem)===String(seriesOrder))
      .sort((a,b)=>a.gap-b.gap);
    const min=Math.min(-5,...rows.map(r=>r.gap))-5;
    const max=Math.max(5,...rows.map(r=>r.gap))+5;
    chart('chartComponentGap', {
      ...common,
      grid:{left:210,right:68,top:36,bottom:34},
      tooltip:{trigger:'axis',axisPointer:{type:'shadow'},formatter:p=>{const row=rows[p[0].dataIndex];return `<strong>${esc(row.componente)}</strong><br>Itens idênticos: ${row.itens}<br>Vicente Rijo: <strong>${pct(row.vicente)}</strong><br>Referência: <strong>${pct(row.referencia)}</strong><br>Gap VR − referência: <strong>${pp(row.gap)}</strong>`;}},
      xAxis:{type:'value',min,max,axisLabel:{formatter:'{value} p.p.'},splitLine:{lineStyle:{color:COLORS.grid}}},
      yAxis:{type:'category',data:rows.map(r=>shortComponent(r.componente)),axisTick:{show:false},axisLabel:{width:195,overflow:'truncate',fontSize:10}},
      series:[{type:'bar',barWidth:18,data:rows.map(r=>({value:r.gap,itemStyle:{color:r.gap>=0?COLORS.green:COLORS.red,borderRadius:r.gap>=0?[0,6,6,0]:[6,0,0,6]}})),label:{show:true,position:'insideLeft',formatter:p=>`${p.value>0?'+':''}${Number(p.value).toFixed(2).replace('.',',')} p.p.`,fontSize:9,fontWeight:800,color:'#fff'},markLine:{silent:true,symbol:'none',lineStyle:{color:COLORS.navy},label:{show:false},data:[{xAxis:0}]}}]
    });
  }

  function resizeAll() { instances.forEach(instance => instance.resize()); }
  function resizeVisible() { instances.forEach((instance,id)=>{const el=document.getElementById(id);if(el&&el.offsetParent!==null)instance.resize();}); }

  global.OBSCharts = {
    COLORS, benchmark, participationSeries, participationClasses, participationScatter,
    histogram, performanceSeries, boxplotSeries, heatmap, componentRanking,
    descriptorPriority, priorityMatrix, comparisonOverall, comparisonSeries,
    comparisonParticipation, comparisonCommonItems, comparisonComponents,
    resizeAll, resizeVisible
  };
})(window);
