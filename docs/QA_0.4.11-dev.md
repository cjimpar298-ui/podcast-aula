# Podcast Aula · 0.4.11-dev · 17/12/2026

## Alcance
Primera incorporación del reto visual aprobado por la usuaria: tres canales representados mediante SVG y seis botones reales, con las entradas XLR superiores y LINE inferiores. Pulsación directa, etiquetas accesibles y respuesta inmediata. Cualquier entrada XLR es correcta para este ejercicio; LINE no. El dibujo es esquemático y no sustituye la fotografía ni la verificación física. Se mantienen los otros cinco retos, el progreso local y la exploración de los 49 controles.

Se corrige el singular de «1 reto superado», el color del progreso tras acertar y la indicación de reto ya superado al volver. Se permite avanzar libremente; al finalizar aparece el resumen con etapas superadas/pendientes y acceso para repasarlas. Se elimina la nota repetitiva de cada paso y se conserva la distinción entre aprendizaje y comprobación física al final.

Las fotografías técnicas, la galería privada y la comprobación eléctrica pendiente no cambian. Las imágenes de catálogo siguen sin publicarse por defecto. No se han añadido todavía los restantes retos visuales propuestos (GAIN, phantom, orientación, fader, auriculares y Audacity).

## Pruebas
Compilación JS y manifiesto válidos. 11 vistas y seis etapas generadas mediante DOM simulado; seis botones XLR/LINE; respuesta incorrecta no suma; respuesta correcta suma una vez, actualiza color y singular; repetición no duplica; resumen parcial y completo; coordenadas y 49 fichas conservadas, bloqueo de puesta en marcha física intacto, importación privada disponible. Pendiente comprobar pulsación táctil, navegación del resumen, lectura visual y almacenamiento en Safari real y funcionamiento sin conexión. No se afirma validación en navegador real.
