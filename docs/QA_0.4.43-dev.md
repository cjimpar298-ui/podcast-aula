# QA · Podcast Aula 0.4.43-dev · 20/12/2026

## Auditoría de enlaces

Se revisaron las direcciones literales y las construidas dinámicamente por los renderizadores de fichas, tareas y créditos. La revisión web permite confirmar que las páginas consultadas ofrecen el contenido esperado, pero no certifica que un navegador concreto o una red escolar permita abrirlas. Se conservaron los enlaces que devolvieron contenido relevante; no se cambia la atribución de las capturas.

| Referencia | Resultado y decisión |
|---|---|
| https://www.depushengaudio.com/depusheng-pa8-professional-audio-mixer.html | Contenido de PA8 localizado. Se conserva como referencia de serie; la usuaria comunica error al abrir enlaces. |
| https://univertia.es/techcomputer/mesa-mezclas-depusheng-pa8/ | Ficha española localizada; alternativa identificada como distribuidor. Su enlace interno a MANUAL_PA8.pdf no pudo abrirse en la revisión, por lo que no se incorpora directamente. |
| https://ien.takstar.com/upload/downloadFile/SM-10%20Professional%20Recording%20Microphone%20User%20Manual.pdf | PDF de SM-10 recuperado por consulta web; previsualización no disponible. Sustituye la página cuyo título mostraba SM-9 pese a incluir SM-10. |
| https://en.takstar.com/news/672.html | Presentación oficial inequívoca del SM-10 localizada; alternativa. |
| https://www.behringer.com/en/products/0835-AAF | Página inglesa con contenido HA400 localizada. La ruta /es/ no pudo abrirse con la herramienta de consulta. |
| https://mediadl.musictribe.com/media/PLM/data/docs/P0386/M_BE_0835-AAF_HA400_WW.pdf#page=34 | Manual multilingüe localizado con contenido en español. La URL sin fragmento no pudo abrirse en la revisión; se usa el destino con página 34 y se conserva la ficha inglesa como alternativa. |
| https://en.superlux.com.tw/data-194681 | Ficha HD671 localizada. |
| https://manual.audacityteam.org/ | Manual 3.7 localizado; las nueve páginas de tareas existentes devuelven contenido correspondiente. |
| https://www.audacityteam.org/manual/getting-started/ | Manual 4 localizado; se evita el redireccionamiento de la portada antigua. Se comprobaron los destinos de las nueve tareas (ocho únicos) y el historial de versiones. Se elige el manual de la versión seleccionada y se precisan los enlaces de configuración y pista mono. |
| Capturas Audacity 3 | 14 rutas de imagen comprobadas en el árbol GitHub de audacity/audacity-manual, commit 92794e43861704433b0af65dbe503ef9253ff4e4; enlaces fijados a ese commit para evitar cambios en master. |
| https://creativecommons.org/licenses/by/3.0/ | Licencia localizada; se conservan atribuciones. |

## Comprobaciones

Sintaxis JS, SW y manifiesto válidos; 19 pruebas simuladas de enlaces y renderizadores. Comparación estática de fichas, seguridad, efectos, inicio y retos. Pendiente comprobar los enlaces desde Safari real, en la red utilizada por el centro. No se han modificado los contenidos didácticos ni se han descargado manuales al repositorio.
