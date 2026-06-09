# Concierge SulAmérica — Análise & Revisão de Site

**Site analisado:** Concierge | SulAmérica — `portal.sulamericaseguros.com.br/concierge`
**Contexto:** serviço de atendimento premium para beneficiários dos planos Prestige, Executivo e Especial Mais (carteiras PME Mais e Empresarial). Atendimento 24/7 por central, e-mail e WhatsApp, Sala VIP no Hospital Albert Einstein e assessoria na Maternidade São Luiz Star.
**Objetivo do documento:** organizar as considerações iniciais e consolidar uma revisão por seção, com foco em consistência visual, clareza de UX e conversão (incluindo potencial de *upsell*).

> Nota: o portal bloqueia inspeção automatizada; a revisão cruza as observações de campo com a estrutura pública conhecida do serviço e boas práticas de UX/conversão.

---

## Sumário das oportunidades

| # | Seção | Diagnóstico | Prioridade |
|---|-------|-------------|------------|
| 1 | Cabeçalho / Menu | Manter, melhorar diagramação e centralização | Baixa |
| 2 | Banner / Hero | Reduzir a uma frase + CTA; mover o resto para claims | Média |
| 3 | Vídeo | Bom material, ajustes finos para consistência visual | Baixa |
| 4 | Websérie | Elevar produção e criar UI mais atrativa e convidativa | Alta |
| 5 | Serviços & Diferenciais | Cards sem função clara; transformar em comparativo de planos com upsell | **Alta** |
| 6 | Conciergeria | Ilustrar visualmente cada um dos 4 serviços | Média |
| 7 | Canais de Atendimento | Levar ao canal certo em 1 clique, não apenas listar dados | **Alta** |

---

## 1. Cabeçalho / Menu

**Observação.** O menu no cabeçalho funciona e pode ser mantido.

**Revisão.**
- Rever a **diagramação e o alinhamento** dos itens — encontrar o centro óptico ideal e padronizar espaçamentos.
- Garantir hierarquia clara entre marca, navegação e CTA principal (o CTA do Concierge deveria estar sempre visível no header).
- Validar estado *sticky* e contraste sobre o vídeo/hero (legibilidade ao rolar).

---

## 2. Banner / Hero

**Observação.** Manter o banner com **uma frase forte + CTA**. As demais informações que hoje se acumulam no banner devem migrar para uma seção logo abaixo, em formato de **claims**.

**Revisão.**
- Hero enxuto: headline + subheadline curta + 1 CTA primário (ex.: "Falar com meu Concierge").
- Criar uma faixa de **claims** abaixo (3–4 blocos curtos: "24h por dia", "Atendimento dedicado", "Sala VIP Einstein", "Sem custo adicional"), com ícones consistentes.
- Isso alivia a carga cognitiva do banner e melhora o ritmo de leitura da página.

---

## 3. Vídeo

**Observação.** Há um bom vídeo; pode ser reformulado, mas com **poucas mudanças** — o foco é consistência visual.

**Revisão.**
- Manter o conteúdo; ajustar **moldura, tipografia de legendas e paleta** para casar com o novo sistema visual.
- Padronizar capa/poster, controles e proporção em desktop e mobile.
- Considerar autoplay silencioso com *fallback* de poster para performance.

---

## 4. Websérie

**Observação.** A produção merece **mais glamour**. Criar uma **UI mais atrativa, intuitiva e convidativa**, que estimule o beneficiário a cuidar da própria saúde.

**Revisão.**
- Tratar a websérie como uma **vitrine editorial**, não uma lista de vídeos: capas com arte, episódio em destaque, progressão clara.
- UI de player mais sofisticada (miniaturas, títulos, duração, "próximo episódio").
- Tom **convite ao cuidado**: chamada emocional + CTA suave ("Comece pelo episódio 1").
- Consistência total com a direção de arte do hero e do vídeo.

---

## 5. Serviços & Diferenciais  ⭐ prioridade

**Observação.** Hoje os serviços e diferenciais aparecem como **cards soltos**, como se fossem produtos, mas **sem interação** — apenas *tags* indicando qual plano possui aquele serviço. **Não há filtro**, e a finalidade fica confusa.

**Hipótese.** A página tem potencial muito além de ilustrar benefícios: pode **levar à conversão**.

**Revisão / proposta.**
- Transformar a seção em uma **tabela/grade comparativa entre os planos** (Prestige × Executivo × Especial Mais), tornando as *tags* funcionais.
- Adicionar **filtro** ("ver o que meu plano oferece" / "comparar planos").
- Desenhar um caminho de **upsell**: deixar evidente o que o beneficiário ganharia ao subir de plano, com CTA de contato/simulação.
- Cada serviço com microcopy de benefício (o *ganho*, não só o nome).

---

## 6. Conciergeria (os 4 serviços)

**Observação.** Explorar melhor cada um dos **4 serviços** expostos, **ilustrando visualmente** cada um.

**Revisão.**
- Dar a cada serviço uma **identidade visual própria** (ícone/ilustração + cena de uso).
- Estrutura por serviço: título → o que resolve → como acionar.
- Conectar diretamente com a seção de **Canais** (cada serviço aponta para o canal certo de acionamento).

---

## 7. Canais de Atendimento  ⭐ prioridade

**Observação.** Hoje os dados estão "largados" na página. O ideal é **levar o beneficiário ao canal correto em um clique**, não apenas exibir informações de contato.

**Revisão.**
- Substituir a lista estática por **ações diretas**: botões "Abrir WhatsApp", "Ligar agora", "Enviar e-mail" com *deep links* (`wa.me`, `tel:`, `mailto:`).
- Opcional: um **roteador de intenção** ("Como podemos ajudar?" → reembolso, agendamento, vaga em hospital, 2ª opinião) que encaminha ao canal/serviço certo.
- Reforçar a disponibilidade **24h** e o tempo de resposta esperado em cada canal.
- Garantir que mobile abra app/discador nativamente.

---

## Notas técnicas (do código-fonte da página)

A inspeção do HTML revelou apenas o invólucro da página — o conteúdo é renderizado no cliente. Ainda assim, alguns pontos relevantes:

- **Stack:** SPA em **Angular** servida pelo CMS **Lumis Portal**. As seções são montadas via JavaScript após o carregamento → atenção a **SEO/indexação** (conteúdo não vem no HTML inicial) e a **performance percebida** (tempo até o conteúdo aparecer).
- **Tipografia da marca:** fonte **`Aestetico`** — referência para harmonizar o sistema visual da proposta.
- **SEO/Social frágil:** `meta description` genérica ("Uma experiência diferenciada em saúde") e Open Graph mínimo. Oportunidade de enriquecer título, descrição e imagem de compartilhamento.
- **Recomendação:** avaliar **SSR/pré-renderização** (ou *meta tags* dinâmicas) para que buscadores e prévias de link enxerguem o conteúdo das seções.

---

## Próximos passos sugeridos

1. **Quick wins:** transformar Canais em ações de 1 clique e enxugar o hero (impacto alto, esforço baixo).
2. **Estratégico:** redesenhar Serviços & Diferenciais como comparativo de planos com trilha de upsell.
3. **Branding/conteúdo:** elevar a UI da websérie e harmonizar vídeo/hero na nova direção de arte.
4. **Sistema:** padronizar ícones, espaçamentos e tipografia em todas as seções para consistência.
