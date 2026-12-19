# QA · Podcast Aula 0.4.34-dev

- Mapa: consulta por zonas o por funciones; índice con 49 controles únicos, vista superior/posterior y ampliación mediante botones.
- Fichas en diálogo sin reconstruir el mapa al abrir, navegar o cerrar; retorno al elemento de origen. Navegación anterior/siguiente dentro de la zona o categoría.
- Recorte del canal representativo calculado desde las áreas calibradas, sin alterar coordenadas de la fotografía general. Botones alternativos para todos los controles de cada zona.
- Buscador y enlaces directos del recorrido llevan a la ficha superpuesta. Se reutilizan las fichas y prácticas, sin modificar sus textos. No se implementa zoom por gesto de pinza en esta revisión.
- Sintaxis JS y service worker, manifiesto JSON, 15 comprobaciones simuladas de marcado y navegación; comparación estática de los datos de las fichas. Sin prueba de navegador real: pendientes validación táctil, foco, diálogos anidados y desplazamiento en Safari, así como offline.
