# Plantillas de Email para Clientes — Español

> **Cuándo usar:** Comunicación día a día con anunciantes de habla hispana. Elige la plantilla que coincida con la situación, personaliza los campos entre corchetes, envía. Tono cálido pero preciso. Nunca copies y pegues sin revisar.

---

## 1. Llamada de descubrimiento — agendamiento

**Asunto:** Kickoff técnico rápido para la configuración de tu pixel TikTok

> Hola [Nombre],
>
> Bienvenido a anuncios TikTok — soy tu contacto técnico de aquí en adelante.
>
> Para que tu pixel y la Events API trabajen con calidad máxima, me gustaría agendar una llamada técnica de 30 minutos. Vamos a revisar tu stack actual de tracking, confirmar lo que ya está disparando, e identificar quick wins.
>
> Por favor, respóndeme con algunas opciones de horario en los próximos 5 días hábiles. Te envío invite por calendario.
>
> Antes de la llamada, si puedes compartirme:
> - El ID de tu Pixel TikTok
> - Qué plataforma usa tu sitio (Shopify, custom, etc.)
> - Si ya estás usando la Events API server-side
>
> ...avanzaremos más rápido en la conversación.
>
> Saludos,
> [Tu nombre]
> Technical Product Specialist · TikTok For Business

---

## 2. Post-descubrimiento — resumen de hallazgos

**Asunto:** Descubrimiento del pixel TikTok — hallazgos y próximos pasos

> Hola [Nombre],
>
> Gracias por la llamada de hoy. Recap de lo que cubrimos y lo que sigue:
>
> **Estado actual:**
> - Pixel ID: [ID]
> - Instalado vía: [App Shopify / GTM / dev custom]
> - Eventos disparando: [PageView, AddToCart, CompletePayment]
> - Events API server-side: [Sí / Aún no]
>
> **Quick wins identificados:**
> 1. [Hallazgo específico — ej: "El parámetro `currency` está faltando en los eventos de Purchase. Sin él, TikTok no puede reportar ROAS con precisión. La corrección es una línea de código en el snippet del checkout."]
> 2. [Hallazgo 2]
> 3. [Hallazgo 3]
>
> **Próximos pasos:**
> - **Ustedes / [su dev]:** [Acción específica — ej: "Agregar `currency: 'MXN'` al evento Purchase para [fecha]"]
> - **Yo:** [Acción específica — ej: "Mandar el snippet al dev para EOD mañana"]
> - **Juntos:** Validar en la pestaña Test Events de TikTok después del deploy
>
> Hago follow-up el [fecha] para confirmar progreso. Avísame si hay algo bloqueando.
>
> Saludos,
> [Tu nombre]

---

## 3. Problema identificado — corrección requerida (el email más común)

**Asunto:** [Crítico/Importante] Problema en el pixel afectando tu reporting — corrección rápida

> Hola [Nombre],
>
> Heads-up rápido — identifiqué un problema en tu pixel TikTok que está afectando la precisión de tu reporting.
>
> **Lo que está pasando:**
> Los eventos de Purchase no tienen el parámetro `currency`. Sin esto, TikTok no puede mostrar revenue ni ROAS en MXN — lo que significa que la optimización de la campaña está corriendo a ciegas.
>
> **Impacto:**
> Afecta aproximadamente [X%] de los eventos de Purchase desde [fecha]. Gap estimado de reporting: [si lo sabes].
>
> **La corrección (para tu dev):**
> En la página de checkout, encontrar la línea:
> ```js
> ttq.track('CompletePayment', { value: orderTotal, content_ids: [...] });
> ```
> Cambiar a:
> ```js
> ttq.track('CompletePayment', { value: orderTotal, currency: 'MXN', content_ids: [...] });
> ```
>
> **Cómo validar que funciona:**
> 1. Después del deploy, hacer una compra de prueba
> 2. Abrir TikTok Events Manager → tu pixel → pestaña Test Events
> 3. Buscar el campo `currency: 'MXN'` en el payload del evento
>
> Si prefieres, puedo entrar a una llamada rápida con tu dev para revisarlo juntos. Solo respóndeme con un horario.
>
> Saludos,
> [Tu nombre]

---

## 4. Confirmación de implementación — cerrando el loop

**Asunto:** Confirmado: corrección del pixel está en producción ✓

> Hola [Nombre],
>
> Confirmado: la corrección de [currency / event_id / dedup] está en producción y funcionando como se esperaba.
>
> Validé en TikTok Events Manager → pestaña Diagnostics — el warning que vimos la semana pasada desapareció. Los últimos [N] eventos todos muestran el campo correcto, y el reporting ya está preciso desde [fecha].
>
> **Lo que cambió:**
> - [Lo que el dev hizo, en una frase]
>
> **Lo que deberías ver:**
> - ROAS más preciso en los reportes de campaña a partir de [fecha]
> - [Cualquier otro efecto downstream]
>
> De tu lado, nada más necesario para este. Voy a estar pendiente la próxima semana para asegurarme que se mantiene limpio.
>
> Saludos,
> [Tu nombre]

---

## 5. Mantenimiento continuo — check-in proactivo

**Asunto:** Tu pixel TikTok — chequeo mensual

> Hola [Nombre],
>
> Check-in mensual rápido sobre tu configuración de tracking TikTok.
>
> **Resumen de salud:**
> - Eventos del pixel entregados: [X,XXX] — [porcentaje]% de lo esperado
> - Calidad del match: [porcentaje]% — [saludable / necesita atención]
> - Match rate de la Events API server-side: [porcentaje]%
> - Issues abiertas: [número — link si hay alguna]
>
> **Recomendaciones para el mes:**
> 1. [Si hay: ej: "Agregar ViewContent en las páginas de categoría — mejoraría el catalog matching ~15%"]
> 2. [Opcional: ej: "Considerar implementar evento Search para la búsqueda interna del sitio"]
>
> Nada urgente. Respóndeme si quieres profundizar en algo.
>
> Saludos,
> [Tu nombre]

---

## 6. Alerta crítico — eventos dejaron de fluir

**Asunto:** 🚨 URGENTE — Eventos TikTok detenidos para [Nombre del Anunciante]

> Hola [Nombre],
>
> Heads-up — TikTok dejó de recibir eventos de tu pixel desde [fecha/hora]. Las campañas siguen gastando pero la optimización está volando a ciegas en este momento.
>
> **Lo que estoy viendo:**
> - Último evento exitoso: [timestamp]
> - Eventos afectados: [todos / solo Purchase / etc.]
> - Causa probable: [hipótesis basada en investigación inicial]
>
> **Lo que necesito de ti ASAP:**
> 1. ¿Cambió algo en el sitio en las últimas [X] horas? (Deploy, actualización de plugin, cambio de tema, cambio en GTM)
> 2. ¿Tienes 15 minutos hoy para investigar conmigo?
>
> Estoy disponible [horarios] — elige el que funciona mejor y resolvemos esto el mismo día.
>
> [Tu nombre]
> [Teléfono / WhatsApp para contacto urgente]

---

## 7. Update de escalación — cuando esperando engineering

**Asunto:** Actualización de tu ticket [tipo de problema] — review de ingeniería

> Hola [Nombre],
>
> Status update rápido sobre el problema de [eventos duplicados / match rate bajo / dedup] que estamos resolviendo.
>
> **Donde estamos:**
> - Escalé a ingeniería de TikTok el [fecha]
> - Ellos confirmaron el ticket y están investigando
> - Respuesta esperada de ellos para [fecha]
>
> **Lo que hice mientras tanto:**
> - [Workaround 1 si hay]
> - [Confirmé que el problema no está de tu lado — lista de lo que verifiqué]
>
> **Lo que tú puedes hacer:**
> - [O "Nada de tu lado por ahora" o acción específica]
>
> Te doy nuevo update el [fecha] independiente de tener resolución. Si cambia algo de tu lado (nuevo problema, cambio de prioridad), avísame y re-escalo.
>
> Saludos,
> [Tu nombre]

---

## 8. Resolución — cerrando ticket escalado

**Asunto:** Resuelto: [tipo de problema] — recap completo

> Hola [Nombre],
>
> El [problema] está resuelto. Recap completo:
>
> **Lo que estaba pasando:**
> [Explicación en lenguaje simple]
>
> **Causa raíz:**
> [Lo que realmente estaba mal, técnico-pero-accesible]
>
> **Lo que se cambió:**
> - [Del lado de TikTok: lo que ingeniería corrigió]
> - [De tu lado: lo que tu dev necesitó hacer, si algo]
>
> **Validación:**
> [Cómo confirmamos que está corregido — pestaña Test Events, event_ids específicos, etc.]
>
> **De aquí en adelante:**
> [Cualquier monitoreo o follow-up necesario]
>
> Tiempo total de resolución: [X días]. Gracias por la paciencia y los detalles a lo largo del camino — facilitaron mucho el diagnóstico.
>
> Saludos,
> [Tu nombre]

---

## Notas de tono & voz

- **Liderar con el "qué" antes del "por qué".** Anunciantes leen rápido — entrega el headline primero.
- **Ser específico.** "Afecta ~12% de los eventos desde el 1 de junio" es mejor que "puede estar afectando algunos eventos."
- **Mostrar el trabajo.** Mencionar lo que verificaste, no solo lo que encontraste.
- **Nunca prometer un plazo que no puedas cumplir.** "Te actualizo el [fecha]" — y hazlo.
- **Saltar jerga cuando se pueda.** "ROAS" está bien; "deduplicación vía matching de event_id" necesita contexto.
- **Sin aperturas con relleno.** "Espero estés bien" — sáltalo. Quieren el headline.
