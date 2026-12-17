# Podcast Aula · 0.4.14-dev · 17/12/2026

## Cambios
- Recalibración visual manual de MIC/XLR, GAIN, FADER, MUTE, PK y phantom a partir del WebP original 1200x900, convertida al espacio de coordenadas 1000x750. Se usa una única geometría para mapas y ayudas. Los 49 tipos de control siguen accesibles; los restantes mantienen sus coordenadas anteriores. El resaltado seleccionado no tiene relleno y mantiene el grosor.
- Paso 3: cinco tarjetas, textos más sencillos, ayudas con ubicación, uso y error. Prácticas con nombres específicos.
- Corrección del botón: se abre un diálogo de práctica en vez de intentar desplazar a un elemento inexistente. Ocho actividades conceptuales (GAIN, PK, FADER, MUTE, phantom, PAN, EQ, MAIN). Reinicio, feedback y retorno a la ficha o diálogo de ayuda original; sin navegación.
- XLR: comparación vectorial original de extremos macho y hembra, con explicación y fotografías de mesa ya existentes. No se dispone de foto autorizada del cable aislado; el esquema no se presenta como fotografía.
- Se conservan las imágenes de presentación recortadas de 0.4.13 y las fotografías originales en WebP. No se añaden fotos de catálogo sin autorización. No se afirma que sus bordes estén ya visualmente aprobados.
- Bloqueo de puesta en marcha física, versiones anteriores y caché independiente conservados.

## Pruebas
Compilación de ambos scripts y análisis de manifiesto, generación simulada de 11 pantallas y seis pasos. Inventario de 49 controles, 130 zonas rectangulares, comprobación de recuento de regiones recalibradas y 18 botones de fichas con destino válido. Ocho prácticas comprobadas mediante estados iniciales, acierto, reinicio y retorno simulado; retorno a ayuda comprobado. No se ha certificado el centrado de todos los 49 controles píxel a píxel ni la interacción en Safari real. Revisión de presentación, pulsaciones reales, foco, navegación y modo avión requieren prueba en navegador/dispositivo. 

## Revisión adicional
- Se inspeccionaron los tres WebP originales de micrófono, HA400 y auriculares; se ajustó el contorno de los auriculares para reducir la mano visible y se conservó el recorte del HA400. No se regeneran píxeles. La vista final debe revisarse visualmente.
- Se comprobaron los 18 botones, incluidos HI, MID, LOW, siete bandas gráficas y MAIN L/R: cada práctica indica el control seleccionado. Los 130 rectángulos tienen dimensiones positivas y quedan dentro de su fotografía. Simulación del service worker: 14 recursos precargados, navegación y foto desde caché al simular ausencia de red. No equivale a modo avión real ni a pruebas en Safari.
