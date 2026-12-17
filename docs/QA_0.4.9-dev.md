# Podcast Aula · 0.4.9-dev · 17/12/2026

## Cambios realizados
- Inicio con seis accesos principales e iconos. Mesa completa inicial y ampliación voluntaria; misma máscara, zonas pulsables y coordenadas. Recuadros más discretos.
- Nueva redacción de las 49 fichas: función, acción de aprendizaje, error frecuente y detalles desplegables. Corrección MIC; bloqueos eléctricos, +48 V y advertencias USB conservados.
- Retos con respuesta inmediata para orientación del micrófono, escucha HA400, auriculares y asociación de conexiones. Simulaciones anteriores conservadas.
- Separación lógica de fotos técnicas y presentación. Las rutas de los 11 WebP originales y los 14 recursos esenciales no se alteran. Máscara aproximada en presentación HA400; resto de fotos originales conservadas. No se aumenta artificialmente la resolución.
- Importación opcional del paquete JSON WebP de Takstar SM-10, HA400 perspectiva y frontal y Superlux HD671, aportadas por la usuaria. Solo en el navegador; localStorage, sin envío a servidores. No se incluyen las imágenes de catálogo en GitHub hasta acreditar permiso. El frontal HA400 se muestra como apoyo, no como mapa técnico. Se puede restaurar la galería del centro.
- Se conserva el aislamiento de cada versión y el service worker local.

## Control de calidad
Compilación JS y manifiesto correctos. 11 vistas generadas en DOM simulado; 49 fichas con nueva estructura. Rectángulos de mesa y panel posterior y datos de partes iguales a 0.4.8-dev. Bloqueo eléctrico activo. Comprobaciones estructurales de cuatro actividades, inicialización HA400 y galería privada con datos simulados correctas. Sin imágenes remotas en pantallas probadas. No se han ejecutado interacciones en un navegador real ni validación física. Safari, instalación PWA, modo avión e importación real pendientes de prueba.

## Pendientes
Acreditar procedencia y permisos de las imágenes de catálogo y del centro. Revisar visualmente máscaras y encuadres; tratamiento más preciso del micrófono, auriculares y panel posterior. Comprobar toques, ampliación, feedback, almacenamiento privado y modo avión en Safari. No se declara versión estable.
