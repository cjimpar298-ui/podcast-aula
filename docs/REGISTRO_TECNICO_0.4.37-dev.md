# Registro técnico de cuestiones pendientes · 0.4.37-dev

Fecha: 20/12/2026. Este documento de mantenimiento recoge las cuestiones ya registradas en 0.4.36-dev que dejan de aparecer en las fichas didácticas. No acredita nuevas comprobaciones ni sustituye el registro de validación del equipo. Las notas no constituyen una guía de uso.

| Elemento | Nota de la versión anterior |
|---|---|
| LINE | Entrada jack situada debajo de MIC; el uso simultáneo de ambas entradas no está documentado. |
| STEREO IN | Canales 7/8 y 9/10. El comportamiento exacto de L/MONO con una sola conexión no está verificado. |
| AUX | La relación de este envío con el fader del canal no está confirmada. |
| FX | La relación exacta entre el envío interno y FX OUT depende de la ruta de esta mesa. |
| AUX OUT | El nivel y el recorrido de esta salida no están confirmados. |
| FX OUT | Es una salida, no una entrada. Su ruta exacta no está confirmada. |
| TAPE | La relación con el fader TAPE/MP3 debe comprobarse en esta unidad. |
| REC | No está confirmada la dependencia del nivel de esta salida respecto a MAIN. |
| ML / MR | Las características eléctricas exactas de estas salidas no están documentadas. |
| DSP256 | La secuencia de selección y los mensajes exactos dependen del modo y no están confirmados. |
| Anterior | La acción exacta del botón en cada modo de esta unidad no está confirmada. |
| Siguiente | La acción exacta del botón en cada modo de esta unidad no está confirmada. |
| Play/Pause | La acción exacta del botón en cada modo de esta unidad no está confirmada. |
| MODE | Los modos disponibles y el efecto de cada pulsación no están documentados para esta unidad. |
| ENTER | La secuencia exacta de selección y confirmación no está verificada en esta unidad. |
| 63 Hz | 63 Hz; escala impresa ±12 dB. La ruta de aplicación a USB y auriculares no está confirmada. |
| 150 Hz | 150 Hz; escala impresa ±12 dB. La ruta de aplicación a USB y auriculares no está confirmada. |
| 400 Hz | 400 Hz; escala impresa ±12 dB. La ruta de aplicación a USB y auriculares no está confirmada. |
| 1 kHz | 1 kHz; escala impresa ±12 dB. La ruta de aplicación a USB y auriculares no está confirmada. |
| 2,5 kHz | 2,5 kHz; escala impresa ±12 dB. La ruta de aplicación a USB y auriculares no está confirmada. |
| 6,4 kHz | 6,4 kHz; escala impresa ±12 dB. La ruta de aplicación a USB y auriculares no está confirmada. |
| 15 kHz | 15 kHz; escala impresa ±12 dB. La ruta de aplicación a USB y auriculares no está confirmada. |
| Medidores L/R | La escala y el punto de medida exactos de los indicadores no están documentados. |
| AUX general | La relación exacta con AUX OUT no está confirmada. |
| FX general | La relación exacta con el procesador interno y la salida FX OUT no está confirmada. |
| TAPE/MP3 | La relación exacta con TAPE y el retorno USB no está confirmada. |
| EFFECTS | La ruta exacta de los efectos en USB y escucha no está confirmada. |

## Otras validaciones que se mantienen

- MUTE: efecto exacto sobre USB y AUX; PK: umbral y punto de medida; RETURN IN y RETURN: enrutamiento interno; PHONE: independencia respecto de MAIN y USB; MAIN L/R: influencia sobre USB y escucha.
- Compatibilidad eléctrica con red nominal de 230 V y alimentación phantom: las dos comprobaciones del objeto PA_SAFETY_GATE permanecen en false. El bloqueo de puesta en marcha no se modifica. La etiqueta de la mesa indica 110–220 V CA, 50/60 Hz.
- Las funciones de los botones de reproducción, MODE y ENTER se explican como convenciones habituales de sus símbolos, no como acciones confirmadas de esta unidad. Para DSP256 y TAPE/MP3 se conserva una explicación didáctica prudente sin describir rutas específicas no verificadas.
- Las frecuencias del ecualizador gráfico y la escala ±12 dB proceden de la serigrafía registrada. La compatibilidad de cables USB alternativos no está acreditada; se conserva la referencia al cable del centro.
