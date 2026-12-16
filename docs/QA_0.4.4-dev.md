# Podcast Aula · Control de calidad 0.4.4-dev

## Estado de la versión

- Rama de trabajo: `desarrollo-0.4.0-dev`.
- Versión interna: `0.4.4-dev`.
- La rama `main` no se ha modificado.
- Los cambios de esta revisión se guardan únicamente en la rama de desarrollo.
- La candidata no debe considerarse publicada ni validada para uso definitivo.

## Comprobaciones estáticas de esta revisión

- Sintaxis JavaScript de la aplicación: correcta tras los cambios.
- Sintaxis JavaScript del service worker: correcta.
- Manifiesto PWA: JSON válido; se incorpora un identificador estable.
- Icono SVG: presente.
- 49 controles de mesa.
- 46 incidencias en el catálogo.
- 11 diagnósticos (8 iniciales y 3 específicos).
- 19 definiciones técnicas disponibles para ayuda contextual.
- 16 registros de validación conservados, todavía pendientes de prueba presencial.
- 8 pasos del asistente de instalación.
- Dos modos de trabajo en Audacity: «Mi primer pódcast» y «Tareas rápidas».
- Navegación inferior: Inicio, Mesa, Grabar y Ayuda.

## Correcciones aplicadas en la revisión

### Seguridad eléctrica y phantom

- Se establece un único bloqueo global, cerrado por defecto, mientras no exista acreditación técnica de compatibilidad de la Depusheng con la red nominal de 230 V.
- El asistente de instalación no permite completar los pasos de encendido ni iniciar la prueba de grabación.
- El asistente phantom permite consultar la fase inicial con el equipo apagado, pero bloquea el avance a activación y prueba.
- El simulador de recorrido no permite representar phantom como activo mientras el bloqueo siga vigente.
- La lista de preparación mantiene deshabilitada la comprobación de encendido.
- Se revisan los diagnósticos y las fichas para que no recomienden activar phantom ni energizar la mesa durante el bloqueo.
- El bloqueo solo podrá retirarse tras una verificación técnica documentada; no basta con marcar una casilla.

### Navegación y ayuda

- El buscador conserva los resultados al volver a renderizar las pantallas.
- Se corrige la clave de la definición contextual de dBFS para que coincida con la normalización del término.
- Se mantiene la navegación inferior de cuatro destinos.

### Audacity

- La versión estable 4.0.2 se identifica como consultada el 16/12/2026 y publicada el 2/11/2026.
- Se mantienen los dos modos de trabajo y las nueve tareas rápidas.
- Los diagramas siguen identificados como esquemas didácticos, no como capturas del programa.

### PWA y funcionamiento sin conexión

- El manifiesto incorpora un identificador estable.
- El service worker espera a que terminen las operaciones de caché durante instalación, activación y peticiones.
- La caché inicial contiene el HTML, el manifiesto y el icono.
- La navegación utiliza red primero y recurre al HTML almacenado cuando no hay conexión.
- El estado de la aplicación comprueba que los archivos principales estén realmente en la caché; no confunde el registro del service worker con una prueba offline.
- Los enlaces a manuales externos necesitan conexión a internet.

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

La etiqueta de la Depusheng indica AC 110–220 V, mientras que la red española es nominalmente de 230 V. La compatibilidad no se da por acreditada. El bloqueo global impide ofrecer instrucciones de energización o activación de phantom en los módulos revisados.

### Enrutamiento interno

Siguen pendientes las comprobaciones del efecto de MAIN, GAIN, EQ, PAN y otros controles sobre la señal USB y la escucha. La aplicación distingue estas cuestiones de los recorridos que sí se han comprobado localmente.

### Revisión visual y funcional

Pendiente una pasada manual en navegador y dispositivos reales para comprobar:

- legibilidad y ausencia de solapamientos;
- navegación por teclado de los 49 controles;
- funcionamiento de cuadros de ayuda y diálogos;
- recorrido completo del asistente de instalación, incluidos los bloqueos;
- los dos modos de Audacity;
- los 11 diagnósticos y las respuestas «Sí», «No» y «No lo sé»;
- apertura de las 46 incidencias agrupadas;
- instalación PWA, caché inicial y apertura sin conexión.

### Pruebas PWA

La presencia de HTTPS y el registro del service worker no certifican por sí solos la instalación ni el modo sin conexión. Deben probarse en un navegador real, con una primera carga conectada, recarga, desconexión y nueva apertura.

## Criterio de publicación

No fusionar esta rama con `main` hasta completar las comprobaciones manuales y resolver o mantener expresamente documentados los bloqueos técnicos. La publicación no certifica la compatibilidad eléctrica ni sustituye la validación física de los equipos.


## Incidencia de arranque detectada en Safari móvil · 17/12/2026

La cabecera y el buscador aparecían sin navegación ni contenido. Se reprodujo una excepción `ReferenceError: paHeadDoc is not defined` al ejecutar el script completo con un DOM simulado. Se declara la referencia documental del Superlux HD671 y se incrementa la versión de caché. Se comprobó la generación de contenido para Inicio, Mesa, Instalación, Takstar, HA400, Superlux, Cableado, Grabar, Ayuda, Preparación y Laboratorio con el DOM simulado. La comprobación visual en Safari y las pruebas interactivas y PWA siguen pendientes.
