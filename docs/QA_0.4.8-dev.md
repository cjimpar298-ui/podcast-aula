# Podcast Aula · 0.4.8-dev · 17/12/2026

## Alcance
Primera intervención visual: mesa Depusheng PA-8 DSP256. Se aplica una máscara de contorno no destructiva a la foto real `assets/images/mesa.webp` (1200 × 900), tanto en las fotografías HTML como en los mapas SVG interactivos. Fondo blanco en los mapas. Se oculta el exterior del chasis, sin reconstruir conectores, letras, escalas ni mandos. No se altera ni se aumenta artificialmente la resolución del archivo original. El recorte de contorno es manual aproximado; requiere comprobación visual en los bordes. Se mantienen los encuadres de los mapas, coordenadas y 49 fichas. No se usa la imagen generada por IA ni las referencias de catálogo de autorización pendiente.

## Pruebas
- Compilación JS y manifiesto válidos.
- 11 vistas generadas en DOM simulado.
- Comparación literal de las zonas pulsables del mapa general y seis zonas: iguales a 0.4.7-dev.
- Identificadores de clipPath únicos en la pantalla de mesa.
- WebP original intacto. Caché independiente 048, mismos 14 recursos locales.
- Pendiente: inspección real del contorno, galería, mapas y ampliaciones en Safari; modo sin conexión tras la primera carga. No se ha comprobado el resultado visual en navegador real.
- Pendiente: tratamiento de las otras fotografías, copia de originales en Drive y permisos documentales. No se modifica la versión estable.

## Procedencia
Fotografía del equipo del centro, conservada desde 0.4.7-dev; autoría y autorización documental pendientes como en QA_0.4.7-dev.md. La máscara es un recurso de presentación de la aplicación, no una nueva fotografía.
