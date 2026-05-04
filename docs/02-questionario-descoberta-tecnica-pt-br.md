# Questionário de Descoberta Técnica (pt-BR)

> **Quando usar:** Primeira call técnica com um anunciante novo, OU quando você herdar uma conta existente e precisar mapear o que está realmente configurado vs o que ele acha que está.
>
> **Formato:** Faça as perguntas na ordem ou adapte. Anote as respostas seção por seção. Toda resposta marcada com *red flag* abaixo merece follow-up.
>
> **Tempo:** ~30 minutos para o questionário completo. As seções 1–4 cobrem o mínimo essencial.

---

## Seção 1. Stack & CMS

1. **Em qual plataforma seu site é construído?** (Shopify, WooCommerce, Vtex, Magento, Nuvemshop, Webflow, custom?)
  - *red flag* *"Custom" sem contato técnico = a implementação vai ser lenta*
2. **Você usa um gerenciador de tags?** (Google Tag Manager, Tealium, Adobe Launch, nenhum)
  - *red flag* *"Nenhum" + necessidades não-triviais de pixel = recomendar GTM antes de qualquer coisa*
3. **Quem instalou seu Pixel TikTok?** (Dev interno, agência, você usando ferramenta no-code, veio pré-instalado pelo app da plataforma)
4. **Quando foi instalado?** (Data aproximada)
5. **Foi alterado recentemente?** (Últimos 30/60/90 dias)

## Seção 2. Estado atual do pixel

1. **Qual é o ID do seu Pixel TikTok?** (Formato: 20 caracteres alfanuméricos, ex: `D7AJ10BC77UFKKV38KNG`)
2. **O pixel está instalado em todas as páginas ou só em algumas específicas?**
  - *red flag* *"Só no checkout" = sem PageView e ViewContent para atribuição de funil*
3. **Você tem múltiplos pixels TikTok?** (Alguns anunciantes rodam um pixel "teste" e outro "produção" simultaneamente)
  - *red flag* *Múltiplos pixels disparando ao mesmo tempo = eventos duplicados, atribuição quebrada*
4. **Quais eventos padrão você está disparando?** (PageView, ViewContent, AddToCart, InitiateCheckout, CompletePayment, CompleteRegistration, etc.)
5. **Os eventos disparam só pelo front-end (pixel) ou também server-side (Events API)?**

## Seção 3. Taxonomia de eventos & parâmetros

1. **Para os eventos de Purchase, você está enviando: `value`, `currency`, `content_ids`?**
  - *red flag* *Sem `currency` = ROAS reportado vai estar errado*
  - *red flag* *Sem `content_ids` = sem atribuição em nível de produto*
2. **O `value` representa receita bruta, líquida, ou subtotal do pedido?** (Anunciantes usam padrões diferentes)
3. **Você está enviando `content_type` e `content_name` por item?** (Recomendado para matching de catálogo)
4. **Você está disparando um `event_id` único por evento?** (Crítico para deduplicação se também usa server-side)
5. **Para eventos de Lead, o que conta como Lead no seu modelo?** (Submit de formulário, cadastro de e-mail, request de demo, etc.)

## Seção 4. Server-side / Events API

1. **Você está usando a TikTok Events API (server-side)?**
2. **Se sim, o que gera o evento server-side?** (Webhook do CMS, backend custom, gateway tipo Stape?)
3. **O `event_id` server-side é o MESMO valor que o `event_id` do pixel?** (Se forem diferentes, dedup falha)
  - *red flag* *event_ids diferentes = contagem dupla, o ticket #1 de dedup*
4. **Você está usando um `test_event_code` enquanto desenvolve?** (Deve estar setado em dev, removido em produção)
5. **Você está hasheando PII (e-mail, telefone) com SHA-256 antes de enviar?**
  - *red flag* *Enviar e-mail/telefone em texto puro = ou rejeitado pela TikTok ou violação de compliance*
6. **Você normaliza o e-mail e telefone antes de hashear?** (E-mail em minúsculas + sem espaços; telefone só dígitos com código do país)

## Seção 5. Tratamento de PII & compliance (LGPD)

1. **Você tem banner de consentimento de cookies?** (Obrigatório pela LGPD para usuários brasileiros)
2. **O pixel dispara ANTES ou DEPOIS do usuário consentir?**
  - *red flag* *Disparar antes do consentimento = violação LGPD*
3. **Você está enviando identificadores hasheados do usuário (e-mail, telefone, external_id)?**
4. **Você tem um mecanismo de opt-out para usuários que pedem remoção dos dados?**

## Seção 6. Estratégia mobile

1. **Você tem app mobile?** (iOS, Android, ambos)
2. **Se sim, está rastreando instalações e compras in-app?**
3. **Qual MMP (Mobile Measurement Partner) você usa?** (AppsFlyer, Adjust, Branch, Singular, nenhum)
4. **Você configurou a TikTok no dashboard do seu MMP?**
5. **SKAdNetwork está configurado para iOS 14.5+?**
6. **Você usa deep links ou deferred deep links vindos dos anúncios da TikTok?**

## Seção 7. Mensuração existente & fonte da verdade

1. **Quais outros pixels disparam no seu site?** (Meta, Google Ads, Pinterest, etc.)
2. **Qual é sua fonte da verdade para receita?** (Relatórios Shopify, dashboard Stripe, data warehouse interno, GA4)
3. **As conversões reportadas pela TikTok batem com sua fonte da verdade? Em que faixa?**
  - *red flag* *Diferença >20% = sinal de integração quebrada; <5% = saudável*
4. **Qual modelo de atribuição você usa?** (Last-click, multi-touch, custom)
5. **Qual janela de atribuição?** (1-day click, 7-day click, 28-day click, view-through?)

## Seção 8. Stakeholders

1. **Quem é o ponto de contato principal para anúncios TikTok no seu time?** (Gerente de marketing, growth lead?)
2. **Quem efetivamente implementa mudanças no pixel/API?** (Dev interno, agência, ferramenta no-code)
3. **Quem lê os relatórios de campanha e decide o budget?**
4. **Para quem escalo se um problema crítico bloquear o lançamento de uma campanha?**
5. **Melhor canal de comunicação?** (E-mail, Slack, WhatsApp, Lark)

## Seção 9. Objetivos & métricas de sucesso

1. **Qual seu KPI principal?** (ROAS, CPA, CPI, alcance de marca, volume de conversões)
2. **Como é o "bom" pra vocês?** (Meta numérica específica se possível)
3. **Qual o objetivo da campanha?** (Vendas, leads, instalação de app, awareness de marca)
4. **Qual seu investimento mensal em anúncios na TikTok?** (Ajuda a priorizar prazo de resposta)
5. **Tem picos de sazonalidade que devo me planejar?** (Black Friday, Natal, volta às aulas)

## Seção 10. Dor conhecida & tentativas anteriores

1. **O que não está funcionando hoje que você mais gostaria de ver resolvido?**
2. **O que vocês já tentaram?**
3. **Vocês já trabalharam com um TPS ou parceiro de implementação antes?** (Ajuda a entender o que já foi descartado)
4. **Tem algum ticket aberto com o suporte TikTok que eu deveria saber?**
5. **Algo que não cobrimos e que você queira sinalizar?**

---

## Pós-call, template de notas internas

Capturar imediatamente enquanto está fresco:

```
ANUNCIANTE:
DATA DA CALL:
PARTICIPANTES:

ACHADOS CRÍTICOS:
- (qualquer coisa urgente)

PRÓXIMAS AÇÕES (com owner + prazo):
- [ ] [eu/eles] ação, até [data]
- [ ] ...

PERGUNTAS EM ABERTO:
-

RED FLAGS PRA MONITORAR:
-

PRIMEIRO E-MAIL PRA ENVIAR:
- Template: (escolher de docs/08-client-email-templates-pt-br.md)
- Enviar até: [data]
```
