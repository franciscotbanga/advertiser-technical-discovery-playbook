# Templates de E-mail para Clientes — pt-BR

> **Quando usar:** Comunicação dia-a-dia com anunciantes brasileiros. Escolha o template que combina com a situação, customize os campos entre colchetes, envie. Tom acolhedor mas preciso. Nunca copie e cole sem revisar.

---

## 1. Call de descoberta — agendamento

**Assunto:** Kickoff técnico rápido para a configuração do seu pixel TikTok

> Oi [Nome],
>
> Bem-vindo aos anúncios TikTok — sou seu contato técnico daqui pra frente.
>
> Pra deixar seu pixel e a Events API rodando com qualidade máxima, gostaria de marcar uma call técnica de 30 minutos. Vamos passar pela sua stack atual de tracking, confirmar o que já está disparando, e identificar ganhos rápidos.
>
> Por favor, me responde com algumas opções de horário (horário de Brasília) nos próximos 5 dias úteis. Mando convite no calendário.
>
> Antes da call, se você puder me passar:
> - O ID do seu Pixel TikTok
> - Qual plataforma seu site usa (Shopify, custom, etc.)
> - Se já está usando a Events API server-side
>
> ...vamos andar mais rápido na conversa.
>
> Abraços,
> [Seu nome]
> Technical Product Specialist · TikTok For Business

---

## 2. Pós-descoberta — resumo dos achados

**Assunto:** Descoberta do pixel TikTok — achados e próximos passos

> Oi [Nome],
>
> Obrigado pela call de hoje. Recap do que cobrimos e o que vem a seguir:
>
> **Estado atual:**
> - Pixel ID: [ID]
> - Instalado via: [App Shopify / GTM / dev custom]
> - Eventos disparando: [PageView, AddToCart, CompletePayment]
> - Events API server-side: [Sim / Ainda não]
>
> **Quick wins identificados:**
> 1. [Achado específico — ex: "O parâmetro `currency` está faltando nos eventos de Purchase. Sem ele, a TikTok não consegue reportar ROAS com precisão. A correção é uma linha de código no snippet do checkout."]
> 2. [Achado 2]
> 3. [Achado 3]
>
> **Próximos passos:**
> - **Vocês / [dev deles]:** [Ação específica — ex: "Adicionar `currency: 'BRL'` ao evento Purchase até [data]"]
> - **Eu:** [Ação específica — ex: "Mandar o snippet pro dev até EOD amanhã"]
> - **Juntos:** Validar na aba Test Events da TikTok depois do deploy
>
> Faço follow-up em [data] pra confirmar progresso. Me avisa se tiver algo travando.
>
> Abraços,
> [Seu nome]

---

## 3. Problema identificado — correção necessária (o e-mail mais comum)

**Assunto:** [Crítico/Importante] Problema no pixel afetando seu reporting — correção rápida

> Oi [Nome],
>
> Heads-up rápido — identifiquei um problema no seu pixel TikTok que está afetando a precisão do seu reporting.
>
> **O que está acontecendo:**
> Os eventos de Purchase estão sem o parâmetro `currency`. Sem isso, a TikTok não consegue mostrar receita e ROAS em BRL — o que significa que a otimização da campanha está rodando às cegas.
>
> **Impacto:**
> Afeta cerca de [X%] dos eventos de Purchase desde [data]. Gap estimado de reporting: [se souber].
>
> **A correção (pro seu dev):**
> Na página de checkout, encontrar a linha:
> ```js
> ttq.track('CompletePayment', { value: orderTotal, content_ids: [...] });
> ```
> Mudar pra:
> ```js
> ttq.track('CompletePayment', { value: orderTotal, currency: 'BRL', content_ids: [...] });
> ```
>
> **Como validar que funcionou:**
> 1. Depois do deploy, fazer uma compra de teste
> 2. Abrir TikTok Events Manager → seu pixel → aba Test Events
> 3. Procurar o campo `currency: 'BRL'` no payload do evento
>
> Se preferir, posso entrar numa call rápida com seu dev pra passar junto. É só me responder com um horário.
>
> Abraços,
> [Seu nome]

---

## 4. Confirmação de implementação — fechando o loop

**Assunto:** Confirmado: correção do pixel está no ar ✓

> Oi [Nome],
>
> Confirmado: a correção de [currency / event_id / dedup] está no ar e funcionando como esperado.
>
> Validei no TikTok Events Manager → aba Diagnostics — o warning que vimos semana passada sumiu. Os últimos [N] eventos todos mostram o campo correto, e o reporting já está preciso desde [data].
>
> **O que mudou:**
> - [O que o dev fez, em uma frase]
>
> **O que você deve ver:**
> - ROAS mais preciso nos relatórios da campanha a partir de [data]
> - [Qualquer outro efeito downstream]
>
> Da sua parte, nada mais necessário pra esse aqui. Vou ficar de olho na semana que vem pra garantir que continua limpo.
>
> Abraços,
> [Seu nome]

---

## 5. Manutenção contínua — check-in proativo

**Assunto:** Seu pixel TikTok — check-up mensal

> Oi [Nome],
>
> Check-in mensal rápido na sua configuração de tracking TikTok.
>
> **Resumo de saúde:**
> - Eventos do pixel entregues: [X.XXX] — [percentual]% do esperado
> - Qualidade do match: [percentual]% — [saudável / precisa atenção]
> - Match rate da Events API server-side: [percentual]%
> - Issues abertas: [número — link se tiver alguma]
>
> **Recomendações pro mês:**
> 1. [Se houver: ex: "Adicionar ViewContent nas páginas de categoria — melhoraria o catalog matching em ~15%"]
> 2. [Opcional: ex: "Considerar implementar evento Search pra busca interna do site"]
>
> Nada urgente. Me responda se quiser aprofundar em algo.
>
> Abraços,
> [Seu nome]

---

## 6. Alerta crítico — eventos pararam de fluir

**Assunto:** 🚨 URGENTE — Eventos TikTok pararam pra [Nome do Anunciante]

> Oi [Nome],
>
> Heads-up — a TikTok parou de receber eventos do seu pixel desde [data/hora]. As campanhas continuam gastando mas a otimização está voando às cegas no momento.
>
> **O que estou vendo:**
> - Último evento bem-sucedido: [timestamp]
> - Eventos afetados: [todos / só Purchase / etc.]
> - Causa provável: [hipótese baseada em investigação inicial]
>
> **O que preciso de você ASAP:**
> 1. Mudou alguma coisa no site nas últimas [X] horas? (Deploy, atualização de plugin, mudança de tema, mudança no GTM)
> 2. Você tem 15 minutos hoje pra investigar comigo?
>
> Estou disponível [horários] — escolha o que funciona melhor e resolvemos isso no mesmo dia.
>
> [Seu nome]
> [Telefone / WhatsApp para contato urgente]

---

## 7. Update de escalação — quando esperando engineering

**Assunto:** Atualização do seu ticket [tipo do problema] — review da engenharia

> Oi [Nome],
>
> Status update rápido sobre o problema de [eventos duplicados / match rate baixo / dedup] que estamos resolvendo.
>
> **Onde estamos:**
> - Escalei pra engenharia da TikTok em [data]
> - Eles confirmaram o ticket e estão investigando
> - Resposta esperada deles até [data]
>
> **O que fiz nesse meio tempo:**
> - [Workaround 1 se houver]
> - [Confirmei que o problema não está do seu lado — lista do que verifiquei]
>
> **O que você pode fazer:**
> - [Ou "Nada do seu lado por enquanto" ou ação específica]
>
> Te dou novo update em [data] independente de eu ter resolução. Se mudar algo do seu lado (novo problema, mudança de prioridade), me avisa e re-escalo.
>
> Abraços,
> [Seu nome]

---

## 8. Resolução — fechando ticket escalado

**Assunto:** Resolvido: [tipo do problema] — recap completo

> Oi [Nome],
>
> O [problema] foi resolvido. Recap completo:
>
> **O que estava acontecendo:**
> [Explicação em linguagem simples]
>
> **Causa raiz:**
> [O que estava errado de verdade, técnico-mas-acessível]
>
> **O que foi mudado:**
> - [Do lado da TikTok: o que engenharia corrigiu]
> - [Do seu lado: o que seu dev precisou fazer, se algo]
>
> **Validação:**
> [Como confirmamos que está corrigido — aba Test Events, event_ids específicos, etc.]
>
> **Daqui pra frente:**
> [Qualquer monitoramento ou follow-up necessário]
>
> Tempo total de resolução: [X dias]. Obrigado pela paciência e pelos detalhes ao longo do caminho — facilitaram muito o diagnóstico.
>
> Abraços,
> [Seu nome]

---

## Notas de tom & voz

- **Liderar com o "o quê" antes do "por quê".** Anunciantes batem o olho — entrega o headline primeiro.
- **Ser específico.** "Afeta ~12% dos eventos desde 1º de junho" é melhor do que "pode estar afetando alguns eventos."
- **Mostrar o trabalho.** Mencionar o que verificou, não só o que achou.
- **Nunca prometer prazo que não pode cumprir.** "Te atualizo em [data]" — e atualize de verdade.
- **Pular jargão quando der.** "ROAS" é OK; "deduplicação via matching de event_id" precisa de contexto.
- **Sem aberturas com floreio.** "Espero que esteja bem" — pula. Eles querem o headline.
