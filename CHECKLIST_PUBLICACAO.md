# Checklist de publicação — Observatório Prova Paraná 2026

## Antes de enviar ao servidor

- [ ] Publicar toda a pasta, preservando `assets/`, `css/`, `data/`, `docs/` e `js/`.
- [ ] Usar HTTPS.
- [ ] Abrir o site em janela anônima e percorrer as nove seções.
- [ ] Confirmar que o gráfico Escola × NRE × Rede mostra 46,58%, 48,76% e 48,56%.
- [ ] Testar os filtros de série, turma, componente e descritor.
- [ ] Na seção Comparação, testar a troca de série e os filtros da tabela de descritores.
- [ ] Confirmar que a outra instituição aparece apenas como **Escola de referência**.
- [ ] Abrir uma amostra dos links de materiais; alguns podem depender das permissões do Google Drive.
- [ ] Testar em desktop, tablet e celular.
- [ ] Verificar o modo apresentação e a impressão.
- [ ] Confirmar que nenhum arquivo nominal de estudantes foi enviado ao servidor.

## Dependência externa

Os gráficos carregam Apache ECharts 6.1.0 por CDN, com tentativa de dois provedores. Sem acesso à internet, os gráficos não são exibidos, mas as tabelas e interpretações permanecem disponíveis.

## Atualizações futuras

Ao acrescentar outra escola, usar o mesmo método de pré-processamento, anonimizar a identificação pública e repetir a auditoria de privacidade e conciliação.

- [ ] Confirmar que o heatmap exibe cores do vermelho ao azul, sem células brancas nos dados disponíveis.
- [ ] Confirmar que o tooltip dos descritores permanece inteiramente dentro do painel em desktop e tablet.
