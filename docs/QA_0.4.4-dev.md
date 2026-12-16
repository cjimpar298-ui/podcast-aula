# Podcast Aula · Control de calidad 0.4.4-dev

## Estado de la versión

- Rama de trabajo: \`desarrollo-0.4.0-dev\`.
- Versión interna: \`0.4.4-dev\`.
- La rama \`main\` no se ha modificado.
- Esta versión no debe considerarse publicada ni validada para uso definitivo.

## Comprobaciones estáticas realizadas

- Sintaxis JavaScript de la aplicación: correcta.
- Sintaxis JavaScript del service worker: correcta.
- Manifiesto PWA: JSON válido.
- Icono SVG: presente.
- 49 controles de mesa.
- 46 incidencias en el catálogo.
- 16 registros de validación conservados, sin datos personales.
- 15 definiciones técnicas disponibles para ayuda contextual.
- 8 pasos del asistente de instalación.
- 8 diagnósticos iniciales más 3 diagnósticos específicos.
- Dos modos de trabajo en Audacity: «Mi primer pódcast» y «Tareas rápidas».
- Navegación inferior: Inicio, Mesa, Grabar y Ayuda.
- Glosario, fuentes y pruebas retirados como secciones independientes.
- Registro de service worker y caché del shell preparados para publicación HTTPS.

## Datos del centro incorporados

- Depusheng PA-8 DSP256: alimentación según etiqueta, AC 110–220 V, 50/60 Hz.
- Takstar SM-10: especificaciones descriptivas tomadas del embalaje; el manual se utiliza para instrucciones operativas.
- Superlux HD671: especificaciones tomadas del embalaje.
- Cuatro micrófonos grabados juntos en una única pista mono.
- Retorno de audio del ordenador a la mesa mediante USB, observado en el centro.
- Salida PHONE de la Depusheng hacia INPUT del HA400, confirmada en el centro.
- Tipo exacto de cable USB no acreditado; la aplicación no recomienda un sustituto ni generaliza esa conexión a otras variantes.

## Bloqueos y comprobaciones pendientes

### Seguridad eléctrica

La etiqueta de la Depusheng indica AC 110–220 V, mientras que la red española es nominalmente de 230 V. La compatibilidad no se da por acreditada. El asistente impide marcar este paso como completado y bloquea la puesta en marcha guiada hasta que exista comprobación técnica suficiente.

### Enrutamiento interno

Siguen pendientes las comprobaciones del efecto de MAIN, GAIN, EQ, PAN y otros controles sobre la señal USB y la escucha. La aplicación distingue estas cuestiones de los recorridos que sí se han comprobado localmente.

### Audacity

- La guía se basa en Audacity 4.0.2, versión estable publicada a 16/12/2026.
- El centro mantiene Audacity actualizado.
- Los diagramas incluidos son esquemas didácticos, no capturas del programa.
- Queda pendiente incorporar capturas reales en español del equipo del centro y revisarlas tras una actualización de Audacity.

### PWA y funcionamiento sin conexión

- Manifiesto, icono y service worker incorporados.
- La instalación requiere publicación mediante HTTPS.
- Pendiente comprobar en un navegador real la instalación, la primera carga, la apertura sin conexión y la actualización de la caché.
- Los enlaces a manuales externos necesitan conexión a internet.

### Revisión visual y funcional

Pendiente una pasada manual en ordenador, tableta y móvil para comprobar:
- legibilidad y ausencia de solapamientos;
- navegación por teclado de los 49 controles;
- funcionamiento de los cuadros de ayuda y los diálogos;
- recorrido completo del asistente de instalación;
- los dos modos de Audacity;
- los 11 diagnósticos, respuestas «Sí», «No» y «No lo sé», y su escalado;
- apertura de las 46 incidencias agrupadas;
- instalación PWA y comportamiento offline.

## Criterio de publicación

No fusionar esta rama con \`main\` hasta completar las comprobaciones manuales y resolver o mantener expresamente documentados los bloqueos técnicos. La publicación no certifica la compatibilidad eléctrica ni sustituye la validación física de los equipos.
