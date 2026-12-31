const CACHE_NAME='podcast-aula-0488-shell-1';
const BASE=self.registration.scope;
const INDEX_URL=new URL('index.html',BASE).href;
const CORE=["assets/images/transparent/takstar-sm10-espuma-montada.png","assets/images/piezas/takstar-sm10-antipop-aislado.jpg","assets/images/piezas/takstar-sm10-espuma-aislada.jpg","assets/images/piezas/takstar-sm10-suspension-aislada.jpg","assets/images/transparent/auriculares-vista-lateral.webp","assets/images/transparent/takstar-sm10-pad-detalle.webp","assets/images/transparent/takstar-sm10-filtro-graves-detalle.webp","assets/images/transparent/mesa-vista-superior.webp","assets/images/transparent/mesa-panel-posterior.webp","assets/images/transparent/takstar-sm10-cuerpo-frontal.webp","assets/images/transparent/takstar-sm10-antipop-metalico.webp","assets/images/transparent/takstar-sm10-suspension-frontal.webp","assets/images/transparent/takstar-sm10-soporte-montado.webp","assets/images/transparent/takstar-sm10-conector-xlr.webp","assets/images/transparent/takstar-sm10-pie.webp","assets/images/transparent/ha400-panel-frontal.webp","assets/images/transparent/ha400-conexiones-panel.webp","assets/images/transparent/auriculares-vista-frontal.webp","assets/images/transparent/auriculares-jack-35.webp","assets/images/transparent/adaptador-jack-35-a-635.webp","assets/images/transparent/duplicador-auriculares-jack.webp","assets/images/transparent/cable-xlr-extremos-macho-hembra.webp","assets/images/transparent/cable-xlr-completo.webp","assets/images/transparent/cable-trs-dos-jacks-635.webp","assets/images/transparent/cable-usb-a-usb-a.webp","assets/images/transparent/cable-usb-conectores.webp","assets/images/transparent/ordenador-conexion-usb.webp","assets/images/transparent/ha400-conectado-conexiones.webp","assets/images/transparent/mesa-salida-phone-detalle.webp",'assets/images/selected/adaptador-jack-35-a-635.webp','assets/images/selected/aula-radio-contexto.webp','assets/images/selected/auriculares-conector-jack.webp','assets/images/selected/auriculares-vista-frontal.webp','assets/images/selected/auriculares-vista-lateral.webp','assets/images/selected/cable-trs-dos-jacks-635.webp','assets/images/selected/cable-usb-a-usb-a.webp','assets/images/selected/cable-usb-conectores.webp','assets/images/selected/cable-xlr-a-minijack-detalle.webp','assets/images/selected/cable-xlr-completo.webp','assets/images/selected/cable-xlr-extremos-macho-hembra.webp','assets/images/selected/duplicador-auriculares-jack.webp','assets/images/selected/ha400-auriculares-conectados.webp','assets/images/selected/ha400-cables-conectados.webp','assets/images/selected/ha400-conexiones-panel.webp','assets/images/selected/ha400-panel-frontal.webp','assets/images/selected/mesa-entrada-mic-xlr.webp','assets/images/selected/mesa-panel-posterior.webp','assets/images/selected/mesa-puerto-usb-otg.webp','assets/images/selected/mesa-salida-phone-conectada.webp','assets/images/selected/mesa-salida-phone-detalle.webp','assets/images/selected/mesa-vista-superior.webp','assets/images/selected/microfono-conexion-xlr.webp','assets/images/selected/ordenador-conexion-usb.webp','assets/images/selected/takstar-sm10-antipop-metalico.webp','assets/images/selected/takstar-sm10-conector-xlr.webp','assets/images/selected/takstar-sm10-controles-frontales.webp','assets/images/selected/takstar-sm10-controles-laterales.webp','assets/images/selected/takstar-sm10-espuma.webp','assets/images/selected/takstar-sm10-montado.webp','assets/images/selected/takstar-sm10-rejilla.webp','assets/images/selected/takstar-sm10-soporte-montado.webp','assets/images/selected/takstar-sm10-suspension-elastica.webp',"assets/images/microfono-frontal-sm10.svg","assets/images/microfono-antipop-metalico.svg","assets/images/microfono-espuma-antiviento.svg","assets/images/microfono-pad-detalle.svg","assets/images/microfono-filtro-graves-detalle.svg","assets/images/microfono-suspension-pie.svg","assets/images/microfono-xlr-inferior.svg","assets/images/microfono-pie-sobremesa.svg",'index.html','manifest.webmanifest','icon.svg',"assets/images/mesa.webp","assets/images/trasera.webp","assets/images/micro.webp","assets/images/frente.webp","assets/images/ha.webp","assets/images/ha_jacks.webp","assets/images/cascos.webp","assets/images/jack.webp","assets/images/usb.webp","assets/images/efectos.webp","assets/images/xlr.webp","assets/images/xlr-cable.webp","assets/images/adaptador-jack.webp","assets/images/cable-trs.webp","assets/images/usb-cable.webp","assets/audacity/recording-device.png","assets/audacity/recording-channels.png","assets/audacity/add-track.png","assets/audacity/mono-track.png","assets/audacity/transport.png","assets/audacity/meter.png","assets/audacity/selection.png","assets/audacity/import.png","assets/audacity/gain.png","assets/audacity/compressor.png","assets/audacity/noise.png","assets/audacity/save.png","assets/audacity/export.png","assets/audacity/recovery.png","assets/audacity/audacity-4-icon.png","assets/images/mesa-trasera.webp","assets/images/microfono-filtro-frontal.webp","assets/images/microfono-espuma-frontal.webp","assets/images/soporte-antivibracion-montado.webp","assets/images/ha400-frontal.webp","assets/images/ha400-conexiones-lateral.webp","assets/images/xlr-minijack-extremos.webp","assets/images/phone-duplicador-conectado.webp","assets/images/jack-adaptado-detalle.webp","assets/images/trs-cable-completo.webp","assets/images/cable-accesorio.webp","assets/images/minijack-detalle.webp","assets/images/cable-escucha-alternativo.webp","assets/images/microfono-base-2026.jpg"].map(path=>new URL(path,BASE).href);
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('podcast-aula-0481-shell-')&&key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin||!url.href.startsWith(BASE))return;
  if(request.mode==='navigate'){
    const networkResponse=fetch(request);
    event.waitUntil(networkResponse.then(response=>{
      if(!response.ok)return;
      const copy=response.clone();
      return caches.open(CACHE_NAME).then(cache=>cache.put(INDEX_URL,copy));
    }).catch(()=>{}));
    event.respondWith(networkResponse.catch(async()=>{
      const cache=await caches.open(CACHE_NAME);
      return (await cache.match(INDEX_URL))||new Response('Podcast Aula no está disponible sin conexión. Abre primero la aplicación con conexión.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }));
    return;
  }
  if(!CORE.includes(url.href))return;
  event.respondWith(caches.open(CACHE_NAME).then(async cache=>{
    const cached=await cache.match(url.href);
    if(cached)return cached;
    const response=await fetch(request);
    if(response.ok)await cache.put(url.href,response.clone());
    return response;
  }));
});
