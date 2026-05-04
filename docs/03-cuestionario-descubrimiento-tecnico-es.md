# Cuestionario de Descubrimiento Técnico (Español)

> **Cuándo usarlo:** Primera llamada técnica con un nuevo anunciante, O cuando heredas una cuenta existente y necesitas mapear lo que está realmente configurado vs lo que el cliente cree que está.
>
> **Formato:** Haz las preguntas tal cual o adapta. Captura las respuestas sección por sección. Toda respuesta marcada con *red flag* amerita follow-up.
>
> **Tiempo:** ~30 minutos para el cuestionario completo. Las secciones 1–4 cubren lo mínimo esencial.

---

## Sección 1. Stack & CMS

1. **¿En qué plataforma está construido tu sitio web?** (Shopify, WooCommerce, Vtex, Magento, Tiendanube, Webflow, custom?)
  - *red flag* *"Custom" sin contacto técnico = la implementación va a ser lenta*
2. **¿Usas un gestor de tags?** (Google Tag Manager, Tealium, Adobe Launch, ninguno)
  - *red flag* *"Ninguno" + necesidades no triviales de pixel = recomendar GTM antes que cualquier otra cosa*
3. **¿Quién instaló tu Pixel de TikTok?** (Dev interno, agencia, tú con herramienta no-code, vino preinstalado por la app de la plataforma)
4. **¿Cuándo fue instalado?** (Fecha aproximada)
5. **¿Ha sido modificado recientemente?** (Últimos 30/60/90 días)

## Sección 2. Estado actual del pixel

1. **¿Cuál es tu ID de Pixel TikTok?** (Formato: 20 caracteres alfanuméricos, ej: `D7AJ10BC77UFKKV38KNG`)
2. **¿El pixel está instalado en todas las páginas o solo en algunas específicas?**
  - *red flag* *"Solo en checkout" = sin PageView ni ViewContent para atribución de funnel*
3. **¿Tienes múltiples pixels TikTok?** (Algunos anunciantes corren un pixel "test" y otro "producción" simultáneamente)
  - *red flag* *Múltiples pixels disparando al mismo tiempo = eventos duplicados, atribución rota*
4. **¿Qué eventos estándar estás disparando?** (PageView, ViewContent, AddToCart, InitiateCheckout, CompletePayment, CompleteRegistration, etc.)
5. **¿Los eventos disparan solo desde el front-end (pixel) o también server-side (Events API)?**

## Sección 3. Taxonomía de eventos & parámetros

1. **Para los eventos de Purchase, ¿estás enviando: `value`, `currency`, `content_ids`?**
  - *red flag* *Sin `currency` = ROAS reportado va a estar mal*
  - *red flag* *Sin `content_ids` = sin atribución a nivel producto*
2. **¿`value` representa ingreso bruto, neto, o subtotal del pedido?** (Cada anunciante usa estándares distintos)
3. **¿Estás enviando `content_type` y `content_name` por ítem?** (Recomendado para matching de catálogo)
4. **¿Estás disparando un `event_id` único por evento?** (Crítico para deduplicación si también usas server-side)
5. **Para eventos de Lead, ¿qué cuenta como Lead en tu modelo?** (Submit de formulario, registro de email, request de demo, etc.)

## Sección 4. Server-side / Events API

1. **¿Estás usando la TikTok Events API (server-side)?**
2. **Si sí, ¿qué genera el evento server-side?** (Webhook del CMS, backend custom, gateway tipo Stape?)
3. **¿El `event_id` server-side es el MISMO valor que el `event_id` del pixel?** (Si son distintos, el dedup falla)
  - *red flag* *event_ids distintos = doble conteo, el ticket #1 de dedup*
4. **¿Estás usando un `test_event_code` mientras desarrollas?** (Debe estar puesto en dev, removido en producción)
5. **¿Estás hasheando PII (email, teléfono) con SHA-256 antes de enviar?**
  - *red flag* *Enviar email/teléfono en texto plano = o rechazado por TikTok o violación de compliance*
6. **¿Normalizas el email y teléfono antes de hashear?** (Email en minúsculas + sin espacios; teléfono solo dígitos con código de país)

## Sección 5. Manejo de PII & compliance (LGPD / GDPR)

1. **¿Tienes banner de consentimiento de cookies?** (Obligatorio bajo LGPD para usuarios brasileños y GDPR para europeos)
2. **¿El pixel dispara ANTES o DESPUÉS de que el usuario consienta?**
  - *red flag* *Disparar antes del consentimiento = violación de privacidad*
3. **¿Estás enviando identificadores hasheados del usuario (email, teléfono, external_id)?**
4. **¿Tienes un mecanismo de opt-out para usuarios que solicitan eliminación de datos?**

## Sección 6. Estrategia mobile

1. **¿Tienes app móvil?** (iOS, Android, ambos)
2. **Si sí, ¿estás trackeando instalaciones y compras in-app?**
3. **¿Qué MMP (Mobile Measurement Partner) usas?** (AppsFlyer, Adjust, Branch, Singular, ninguno)
4. **¿Configuraste TikTok en el dashboard de tu MMP?**
5. **¿SKAdNetwork está configurado para iOS 14.5+?**
6. **¿Usas deep links o deferred deep links desde los anuncios de TikTok?**

## Sección 7. Medición existente & fuente de verdad

1. **¿Qué otros pixels disparan en tu sitio?** (Meta, Google Ads, Pinterest, etc.)
2. **¿Cuál es tu fuente de verdad para revenue?** (Reportes Shopify, dashboard Stripe, data warehouse interno, GA4)
3. **¿Las conversiones reportadas por TikTok coinciden con tu fuente de verdad? ¿En qué rango?**
  - *red flag* *Diferencia >20% = señal de integración rota; <5% = saludable*
4. **¿Qué modelo de atribución usas?** (Last-click, multi-touch, custom)
5. **¿Qué ventana de atribución?** (1-day click, 7-day click, 28-day click, view-through?)

## Sección 8. Stakeholders

1. **¿Quién es el contacto principal para anuncios TikTok en tu equipo?** (Marketing manager, growth lead?)
2. **¿Quién efectivamente implementa cambios al pixel/API?** (Dev interno, agencia, herramienta no-code)
3. **¿Quién lee los reportes de campaña y decide presupuesto?**
4. **¿A quién escalo si un problema crítico bloquea el lanzamiento de una campaña?**
5. **¿Mejor canal de comunicación?** (Email, Slack, WhatsApp, Lark)

## Sección 9. Objetivos & métricas de éxito

1. **¿Cuál es tu KPI principal?** (ROAS, CPA, CPI, alcance de marca, volumen de conversiones)
2. **¿Cómo se ve "bueno" para ti?** (Meta numérica específica si es posible)
3. **¿Cuál es el objetivo de la campaña?** (Ventas, leads, instalación de app, awareness de marca)
4. **¿Cuál es tu inversión mensual en anuncios TikTok?** (Ayuda a priorizar tiempo de respuesta)
5. **¿Hay picos de estacionalidad que deba planear?** (Black Friday, Navidad, regreso a clases, El Buen Fin)

## Sección 10. Dolor conocido & intentos previos

1. **¿Qué no está funcionando hoy que más te gustaría resolver?**
2. **¿Qué ya intentaron?**
3. **¿Trabajaron antes con un TPS o partner de implementación?** (Ayuda a entender lo que ya se descartó)
4. **¿Hay algún ticket abierto con el soporte TikTok del que deba estar al tanto?**
5. **¿Algo que no cubrimos y quieras señalar?**

---

## Post-llamada, plantilla de notas internas

Capturar inmediatamente mientras está fresco:

```
ANUNCIANTE:
FECHA DE LA LLAMADA:
ASISTENTES:

HALLAZGOS CRÍTICOS:
- (cualquier cosa urgente)

PRÓXIMAS ACCIONES (con owner + plazo):
- [ ] [yo/ellos] acción, para [fecha]
- [ ] ...

PREGUNTAS ABIERTAS:
-

RED FLAGS A MONITOREAR:
-

PRIMER EMAIL A ENVIAR:
- Plantilla: (elegir de docs/10-client-email-templates-es.md)
- Enviar para: [fecha]
```
