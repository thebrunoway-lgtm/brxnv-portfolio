# Concierge SulAmérica — Análise & Revisão de Site

**Site analisado:** Concierge | SulAmérica — `portal.sulamericaseguros.com.br/concierge`
**Público:** beneficiários dos planos Especial Mais, Especial Mais Vital, Executivo e Prestige (carteiras PME, PME Mais e Empresarial).
**Base da revisão:** DOM renderizado da home (Angular 12 / CMS Lumis) + observações de campo + boas práticas de UX/conversão/acessibilidade.

> Esta versão substitui a análise preliminar: agora está ancorada no código real da página, não em suposições.

---

## Estrutura real da página (ordem das seções)

1. **Header** — logo, menu (Sobre · Rede Referenciada · Serviços e Diferenciais · Conciergeria), botão "Área logada".
2. **Hero** — vídeo de fundo em loop (desktop + versão mobile), gradientes. **Sem headline e sem CTA.**
3. **Disclaimer** — texto pequeno sobre elegibilidade ao serviço.
4. **Vídeo institucional** — frase "A SulAmérica te convida a viver uma experiência diferenciada em saúde" + vídeo do YouTube.
5. **Websérie "1 ano"** — episódio 1 em destaque + episódios 2 a 5 em grade (embeds YouTube com `controls=0`).
6. **Serviços e Diferenciais** — 3 cards-teaser (Seguro Viagem, Vacinas, Check-up) → subpágina `/servicos-diferenciais`.
7. **Serviço de Conciergeria** — 4 cards-conceito (Canais de relacionamento · Propósito · Serviços oferecidos · Acolhimento).
8. **Sala VIP** — Albert Einstein/SP e Vila Nova Star/SP (fotos, vídeo, endereço, telefone, horário).
9. **Assessoria exclusiva** — Maternidade São Luiz Star/SP e Copa Star/RJ.
10. **Banner App** — download do app SulAmérica Saúde (Google Play / App Store).
11. **FAQ** — 4 perguntas em acordeão.
12. **Canais de Atendimento** — 2 cards cinza: 4004-3361 (Central Concierge) e 3004-9723 (WhatsApp).
13. **Footer** — institucional, central de atendimento (vários telefones), redes sociais, texto legal/ANS.

---

## Sumário das oportunidades

| # | Seção | Diagnóstico | Prioridade |
|---|-------|-------------|------------|
| 1 | Header / Menu | Funciona; refinar diagramação, centro óptico e estado sticky | Baixa |
| 2 | Hero | **Não tem frase nem CTA** — só vídeo. Adicionar headline + CTA | **Alta** |
| 3 | Vídeo institucional | Bom; ajustes finos de consistência visual | Baixa |
| 4 | Websérie | Grade de embeds YouTube; elevar produção e criar UI editorial | Alta |
| 5 | Serviços & Diferenciais | 3 teasers na home; a subpágina tem cards com tags de plano sem filtro → virar comparativo com upsell | **Alta** |
| 6 | Conciergeria | 4 cards-conceito; ilustrar visualmente e dar ação | Média |
| 7 | Sala VIP / Assessoria | Rico em conteúdo; padronizar e tornar acionável (mapa, agendar) | Média |
| 8 | FAQ | Bom; telefones embutidos deveriam ser clicáveis | Baixa |
| 9 | Canais de Atendimento | Texto puro, **sem clique** → ações de 1 toque (tel:/wa.me) | **Alta** |
| – | Técnico / A11y | Bug `arial-label`, telefones inconsistentes, peso de iframes/tracking | **Alta** |

---

## 1. Header / Menu

**O que existe.** Logo, menu desktop (Sobre · Rede Referenciada · Serviços e Diferenciais · Conciergeria), botão "Área logada" e botão de menu mobile. O header usa `transform: translateY` no scroll.

**Revisão.**
- Refinar **alinhamento e centro óptico** dos itens e padronizar espaçamentos.
- Garantir **contraste/legibilidade** do menu sobre o vídeo do hero (gradiente de apoio ao topo).
- Validar o comportamento *sticky*/translate ao rolar — evitar "pulos" do header.
- "Área logada" é o único CTA do topo; vale avaliar um CTA de **acionar o Concierge** sempre visível.

---

## 2. Hero  ⭐ prioridade

**O que existe.** Apenas vídeo de fundo (desktop + mobile) com gradientes. **Nenhum texto, headline ou CTA** dentro do banner. Logo abaixo, um disclaimer pequeno de elegibilidade.

**Revisão.**
- O hero hoje não comunica proposta de valor nem oferece ação. Adicionar **headline curta + subheadline + 1 CTA primário** (ex.: "Falar com meu Concierge").
- Criar uma faixa de **claims** logo abaixo (ex.: "24h, todos os dias" · "Atendimento dedicado" · "Sala VIP Einstein" · "Sem custo adicional").
- Pequeno detalhe técnico: as duas `<source>` do vídeo `.webm` estão com `type="video/mp4"` — corrigir para `video/webm`.

---

## 3. Vídeo institucional

**O que existe.** Frase "A SulAmérica te convida a viver uma experiência diferenciada em saúde" + vídeo do YouTube incorporado.

**Revisão.**
- Conteúdo bom; manter. Harmonizar **moldura, tipografia e paleta** com o novo sistema visual.
- Usar uma **fachada (lazy facade)** de YouTube (carregar o iframe só ao clicar) — ganho real de performance.

---

## 4. Websérie "1 ano"

**O que existe.** Texto de contexto + episódio 1 em destaque (com sinopse) + episódios 2 a 5 em grade. Todos são embeds do YouTube com `controls=0`.

**Revisão.**
- Tratar como **vitrine editorial**, não grade de iframes: capas com arte, episódio em destaque, "próximo episódio", duração.
- Player próprio/fachada para não carregar 5 iframes do YouTube de uma vez (performance + consistência visual).
- Tom de **convite ao cuidado**: chamada emocional + CTA suave ("Comece pelo episódio 1").
- `controls=0` sem player customizado prejudica usabilidade — repensar controles.

---

## 5. Serviços & Diferenciais  ⭐ prioridade

**O que existe.** Na home, 3 cards-teaser (Seguro Viagem Internacional, Vacinas, Check-up), cada um com botão "Confira" para subpáginas. O aviso "podem variar de acordo com plano e localidade" e o botão "Confira todos os serviços e diferenciais" levam à subpágina `/servicos-diferenciais` — onde estão os cards com **tags de plano, sem filtro** (ponto levantado na observação de campo).

**Revisão / proposta.**
- Na **subpágina**, transformar os cards em **grade comparativa entre os planos** (Prestige × Executivo × Especial Mais), tornando as *tags* funcionais.
- Adicionar **filtro** ("ver o que meu plano oferece" / "comparar planos").
- Desenhar trilha de **upsell**: deixar claro o ganho ao subir de plano + CTA de contato/simulação.
- Na home, os 3 teasers podem ganhar microcopy de **benefício** (o ganho, não só o nome).

---

## 6. Serviço de Conciergeria

**O que existe.** 4 cards com ícone: **Canais de relacionamento** (24h, central/email/WhatsApp), **Propósito**, **Serviços oferecidos** (reembolso, agendamento, vagas em hospital, indicação de médicos, importação de medicamentos), **Acolhimento**.

**Revisão.**
- Dar **identidade visual própria** a cada card (ilustração + cena de uso) em vez de ícone genérico.
- "Serviços oferecidos" concentra 5 serviços num parágrafo — vale **destrinchar** cada um (o que resolve → como acionar).
- Conectar cada item ao **canal certo de acionamento** (liga direto com a seção Canais).

---

## 7. Sala VIP / Assessoria exclusiva

**O que existe.** Blocos ricos para Albert Einstein/SP, Vila Nova Star/SP, Maternidade São Luiz Star/SP e Copa Star/RJ — fotos, vídeo, endereço, telefone e horário.

**Revisão.**
- Padronizar os cards (Copa Star está marcado `no-mobile` — alguns blocos não aparecem no mobile; revisar).
- Tornar acionável: **"Ver no mapa"** (link Maps), telefone clicável (`tel:`), e-mail `mailto:` (já há um na Copa Star).
- Corrigir os atributos `arial-label` (typo) nas imagens — ver Notas técnicas.

---

## 8. FAQ

**O que existe.** 4 acordeões: acessar serviços, reembolso, rede referenciada, autorizações.

**Revisão.**
- Bom recurso. Os **telefones dentro das respostas** (4004-3361, WhatsApp 3004-9723) deveriam ser **links clicáveis**.
- Marcação semântica: o conteúdo do acordeão está dentro de `<a>` sem `href` — trocar por elemento não interativo.

---

## 9. Canais de Atendimento  ⭐ prioridade

**O que existe.** 2 cards cinza com texto puro: **4004-3361** (Central de relacionamento Concierge) e **3004-9723** (WhatsApp). Sem nenhuma ação de clique.

**Revisão.**
- Transformar em **ações diretas**: "Ligar agora" (`tel:40043361`), "Abrir WhatsApp" (`wa.me/55...`), "Enviar e-mail" (`mailto:`).
- Opcional: **roteador de intenção** ("Como podemos ajudar?" → reembolso, agendamento, vaga em hospital, 2ª opinião) que encaminha ao canal certo.
- Reforçar **24h** e tempo de resposta por canal.

---

## 10. Consistência de contato (transversal)

Os mesmos contatos aparecem em **4 lugares** (card Conciergeria, FAQ, seção Canais e footer), em **formatos diferentes**: "3004-9723", "11 3004-9723", "WhatsApp 3004-9723". O footer ainda lista 4004-5900, 0800-970-0500, Ouvidoria e SAC.

**Revisão.** Definir uma **fonte única** de números/rotulagem e padronizar formato e ordem em todos os pontos. Todo telefone/WhatsApp deve ser clicável.

---

## Notas técnicas (do DOM renderizado)

- **Stack:** Angular **12.0.5** sobre CMS **Lumis**. Conteúdo renderizado no cliente → atenção a **SEO/indexação** e tempo até conteúdo visível.
- **Acessibilidade — bug real:** vários `<span>` de imagem usam **`arial-label`** (typo) em vez de `aria-label` — o leitor de tela ignora. Corrigir todas as ocorrências.
- **Semântica:** conteúdo de acordeões e alguns blocos dentro de `<a>` sem `href`; imagens são `<span>` com background — preferir `<img>`/`alt` ou `role`/`aria` corretos.
- **Performance:** ~7 iframes do YouTube carregando de imediato + **Microsoft Clarity (2 tags)**, **Datadog RUM**, **Google Analytics**, **GTM** e **Hotjar**. Avaliar fachadas de YouTube e revisar a quantidade de tags de tracking.
- **SEO/Social:** `meta description` genérica ("Uma experiência diferenciada em saúde") e OG mínimo — enriquecer título, descrição e imagem; avaliar SSR/pré-renderização.
- **Vídeo do hero:** `<source>` `.webm` declarada como `type="video/mp4"` — corrigir.
- **Tipografia da marca:** fonte **`Aestetico`** — referência para o sistema visual da proposta.

---

## Próximos passos sugeridos

1. **Quick wins (alto impacto, baixo esforço):** headline + CTA no hero · Canais e telefones clicáveis (`tel:`/`wa.me`/`mailto:`) · corrigir `arial-label`.
2. **Estratégico:** redesenhar a subpágina Serviços & Diferenciais como comparativo de planos com trilha de upsell.
3. **Branding/conteúdo:** elevar a UI da websérie e harmonizar vídeo/hero na nova direção de arte.
4. **Performance:** fachadas de YouTube e revisão das tags de tracking.
5. **Sistema:** padronizar ícones, espaçamentos, tipografia e a **fonte única de contatos** em todas as seções.
