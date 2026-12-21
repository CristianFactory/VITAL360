# VITAL360 — Principios de producto y autonomía

**Estado:** especificación funcional inicial  
**Prioridad:** obligatoria para todas las fases de desarrollo

## 1. Modelo de producto

VITAL360 será una aplicación integral de salud y bienestar para adultos (18+), gratuita para el usuario en sus funciones esenciales y financiada mediante publicidad no intrusiva.

El objetivo es que la aplicación haga el trabajo de recopilar, organizar y analizar información con el mínimo esfuerzo del usuario. No debe convertirse en un diario que obligue a introducir datos constantemente.

## 2. Principio rector: automatización primero

Orden de preferencia para obtener información:

1. Importar automáticamente datos disponibles de fuentes del dispositivo autorizadas por el usuario.
2. Reutilizar información ya registrada y evitar preguntas repetidas.
3. Permitir registros rápidos con un toque, selección o fotografía.
4. Solicitar entrada manual detallada solo cuando sea necesaria y voluntaria.

Si no hay datos nuevos, la aplicación seguirá funcionando con la información disponible. Debe mostrar cuándo un dato está ausente o desactualizado y nunca inventarlo.

## 3. Experiencia de uso

- Configuración inicial breve, progresiva y editable.
- No exigir registros diarios ni cuestionarios recurrentes.
- No bloquear el uso por campos vacíos.
- Acciones frecuentes en uno o dos toques.
- Resumen principal comprensible en unos 30 segundos.
- Recomendaciones pequeñas, concretas y no culpabilizadoras.
- Notificaciones opcionales, configurables y poco frecuentes.
- Accesibilidad: tipografía escalable, contraste adecuado y controles cómodos.

La pantalla de inicio debe priorizar:
1. Cómo va la persona según los datos disponibles.
2. Evolución respecto a sus objetivos.
3. Una sugerencia útil, solo si hay evidencia suficiente.
4. Estado de sincronización y antigüedad de los datos.

## 4. Automatización e integraciones Android

La integración Android futura debe priorizar **Health Connect**, con permisos granulares y lectura solo de los tipos de datos necesarios.

Posibles datos, según permisos, fuente y disponibilidad:
- Pasos y distancia.
- Actividad y ejercicio.
- Peso y composición corporal, cuando exista.
- Frecuencia cardíaca y otras mediciones compatibles.
- Sueño.
- Hidratación y nutrición, si otra aplicación los comparte.

No asumir que Google Fit, Google Health, un reloj o una pulsera están instalados o conectados. No prometer que el móvil puede medir por sí solo métricas que requieren sensores o dispositivos específicos.

La aplicación debe funcionar plenamente sin reloj inteligente y sin Health Connect. La integración será opcional y no podrá ser requisito para usar las funciones esenciales.

## 5. Datos, estimaciones y cálculos

Cada dato debe conservar su procedencia y calidad:
- Medido o introducido por el usuario.
- Importado desde una fuente identificada.
- Estimado por una fórmula.
- Desconocido o no disponible.

Las estimaciones deben identificarse claramente y nunca presentarse como mediciones. Mostrar rangos o nivel de confianza cuando proceda. No calcular resultados cuando falten datos esenciales.

Los cálculos deben ejecutarse localmente siempre que sea posible, con fórmulas documentadas, unidades consistentes, validaciones y pruebas automatizadas. Los objetivos no deben ajustarse de forma agresiva ni producir recomendaciones médicas.

## 6. Privacidad y seguridad

- Offline-first y almacenamiento local por defecto.
- No enviar datos de salud a redes publicitarias ni utilizarlos para segmentación.
- No incluir datos personales o de salud en eventos analíticos publicitarios.
- Permisos claros, específicos, revocables y explicados.
- Exportar, restaurar y borrar datos debe ser posible.
- No incorporar backend, sincronización en nube ni IA remota sin una decisión explícita y una evaluación de privacidad.
- No realizar diagnósticos ni prescribir tratamientos.

## 7. Modelo económico: coste cero y aplicación completa

Condición del proyecto: no introducir costes obligatorios para desarrollar, mantener o utilizar las funciones esenciales.

Prioridades:
- Tecnologías y herramientas gratuitas.
- Cálculos locales y base de datos en el dispositivo.
- Sin API de pago ni servidores de pago como dependencia del núcleo.
- Sin suscripciones para el usuario.
- Sin bloquear estadísticas, historial, nutrición, objetivos o integraciones esenciales tras un pago.

La monetización futura será mediante AdMob y, si se decide, vídeos recompensados opcionales. La publicidad debe ser discreta, respetar el consentimiento aplicable y no interrumpir registros ni actividades. Los anuncios nunca se personalizarán con información de salud.

Los ingresos publicitarios no están garantizados; el diseño debe minimizar dependencias y costes aunque los ingresos sean bajos.

## 8. Arquitectura y orden de implementación

Mantener React 18, TypeScript, Vite 6, Dexie 4 y CSS propio mientras no exista una razón técnica demostrada para cambiarlos.

Orden recomendado:
1. Estabilizar configuración y pruebas reproducibles.
2. Perfil inicial y preferencias con introducción mínima.
3. Motor de cálculos local y tipado de procedencia/calidad de datos.
4. Panel principal que lea datos reales de Dexie y muestre estados vacíos honestos.
5. Registros rápidos de peso, hidratación, nutrición y actividad.
6. Importación Android mediante Health Connect en una fase Capacitor/nativa, validando compatibilidad real.
7. Sueño, salud, bienestar e informes.
8. Exportación, restauración, privacidad y accesibilidad.
9. Monetización AdMob, solo después de probar privacidad, consentimiento y experiencia de uso.

Cada fase debe incluir pruebas, criterios de aceptación y verificación de build. No realizar refactorizaciones generales ni actualizar dependencias mayores sin autorización.

## 9. Criterios de aceptación de autonomía

Una funcionalidad se considera alineada con VITAL360 si:
- No exige introducir información que ya está disponible y autorizada en el dispositivo.
- No obliga a completar todos los campos para continuar.
- Funciona con datos parciales y declara sus limitaciones.
- No inventa datos ni confunde estimaciones con mediciones.
- No necesita una suscripción, API o servidor de pago.
- Tiene pruebas para cálculos, permisos, datos ausentes y errores de sincronización.
