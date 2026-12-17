# Podcast Aula · 0.4.7-dev · 17/12/2026

## Alcance
Exclusivamente gestión de imágenes. Se conservan las fotografías WebP incorporadas el 16/12/2026 en la aplicación, sin recodificación, recorte ni cambio de coordenadas. Las cuatro imágenes de catálogo enlazadas en 0.4.6-dev se retiran; se mantienen enlaces a fichas oficiales. No se incorporan imágenes nuevas. No se alteran los bloqueos técnicos ni la versión estable.

## Inventario y procedencia
Banco de trabajo en Google Drive: Podcast Aula · Banco de imágenes (no se requiere compartirlo públicamente). Los archivos de esta versión se sirven desde el propio repositorio. La procedencia se basa en la documentación de la versión anterior, no en la inspección de los originales. Autoría individual y autorización documental de publicación: pendientes de acreditar para todas las fotografías del centro. Antes de declarar definitiva la publicación, registrar titular, permiso y alcance. No se atribuye una licencia abierta.

| Archivo | Procedencia | Bytes | Autorización |
|---|---|---:|---|
| assets/images/mesa.webp | Fotografías del centro, versión anterior · 16/12/2026 | 134482 | Pendiente de documentar |
| assets/images/trasera.webp | Fotografías del centro, versión anterior · 16/12/2026 | 32050 | Pendiente de documentar |
| assets/images/micro.webp | Fotografías del centro, versión anterior · 16/12/2026 | 33790 | Pendiente de documentar |
| assets/images/frente.webp | Fotografías del centro, versión anterior · 16/12/2026 | 11906 | Pendiente de documentar |
| assets/images/ha.webp | Fotografías del centro, versión anterior · 16/12/2026 | 26650 | Pendiente de documentar |
| assets/images/ha_jacks.webp | Fotografías del centro, versión anterior · 16/12/2026 | 27922 | Pendiente de documentar |
| assets/images/cascos.webp | Fotografías del centro, versión anterior · 16/12/2026 | 14302 | Pendiente de documentar |
| assets/images/jack.webp | Fotografías del centro, versión anterior · 16/12/2026 | 5222 | Pendiente de documentar |
| assets/images/usb.webp | Fotografías del centro, versión anterior · 16/12/2026 | 28534 | Pendiente de documentar |
| assets/images/efectos.webp | Fotografías del centro, versión anterior · 16/12/2026 | 36340 | Pendiente de documentar |
| assets/images/xlr.webp | Fotografías del centro, versión anterior · 16/12/2026 | 35382 | Pendiente de documentar |

### Catálogo retirado
| Equipo | Fuente histórica (no se carga la imagen) | Autorización |
|---|---|---|
| Depusheng PA-8 DSP256 | https://manuals.plus/ae/1005009883894083 | No acreditada; retirada de la app |
| Takstar SM-10 | https://en.takstar.com/product/type/3437.html | No acreditada; retirada de la app |
| Behringer MicroAMP HA400 | https://skymusic.com.au/products/behringer-ha400-microamp | No acreditada; retirada de la app |
| Superlux HD671 | https://www.teknosa.com/superlux-hd671-siyah-kulak-ustu-kulaklik-p-780293286 | No acreditada; retirada de la app |

## Pruebas
- Compilación de los scripts JavaScript: correcta.
- Simulación de generación de 11 vistas (inicio, instalar, grabar, sos, funciones, dispositivos, preparacion, micro, ha, cascos, cables): correcta, sin imágenes remotas en el HTML generado.
- 49 fichas de controles; definición de paMap, paFrontRects, paRect y paParts conservadas.
- 11 WebP extraídos sin modificar los bytes; caché de versión independiente con 14 recursos (HTML, manifiesto, icono, 11 WebP).
- Simulación del service worker: instalación con 14 recursos, navegación y las 11 imágenes recuperadas con red desactivada, caché anterior preservada.
- Pendiente: verificar carga, encuadre, ampliación, zonas interactivas, instalación y modo avión en Safari real (iOS/macOS). Esta simulación no acredita visualización real ni comportamiento PWA en Safari.
- Pendiente: recopilar originales en Drive y confirmar permisos.
