# Estadio Francisco Sánchez Rumoroso · Seat View

Explorador 3D independiente del estadio de Coquimbo Unido, en El Llano, Coquimbo. Permite elegir una ubicación, mirar la cancha desde ese punto y comparar perspectivas antes de visitar el recinto.

## Experiencia

- Explora la reconstrucción en vistas general, aérea, exterior y a nivel de cancha. Arrastra para girar, usa la rueda o pellizca para acercar y alterna entre día y noche.
- Abre el plano y elige tribuna, sector, fila y ubicación. Busca por un código del modelo, por ejemplo `P-B03-F01-A07` o `N-B03-F04-A07`. El código admite variaciones de espacios, guiones y mayúsculas.
- Pacífico y Andes ofrecen butacas referenciales. En las galerías Norte y Sur se eligen puntos de observación de pie, en línea con el retiro de butacas comunicado en 2026.
- La vista desde la ubicación muestra el rumbo inicial, la altura de observación sobre la cancha y la distancia horizontal al borde más cercano del terreno.
- El comparador permite alternar entre las dos últimas perspectivas y contrastar sus medidas en un mismo visor. La cámara permanece en su origen cuando se gira o se cambia el campo visual.

## Investigación arquitectónica

| Elemento | Base documental | Aplicación en el modelo |
| --- | --- | --- |
| Historia y proyecto | El recinto original abrió en julio de 1970. La reconstrucción se estrenó en noviembre de 2008. El diseño de referencia se atribuye a Iglesis y Prat y el desarrollo a Montealegre y Beach. | El modelo representa el recinto reconstruido, con algunos cambios documentados de 2026. |
| Plateas y cubierta | La ficha de obra describe dos plateas traslapadas, 12 filas abajo y 11 arriba, pilares de hormigón y 68 módulos de cubierta. | Dos niveles a distintas pendientes y membrana ondulada con nervaduras propias. Alturas, voladizos, soportes y zonas de edificios se aproximan a partir de documentación y fotografías. |
| Campo y pista | Las referencias secundarias dan un campo de 105 × 68 m. Las imágenes muestran césped natural y una pista roja que rodea el campo. | Campo de dimensiones referenciales, pista de ocho carriles y orientación estimada del eje longitudinal (337°/157°) a partir de la planta de OpenStreetMap. El plano esquemático identifica las cabeceras por nombre. |
| Localidades | Andes, Pacífico, Galería Norte y Galería Sur figuran en la documentación de partidos. En 2026 se comunicó el retiro de asientos en ambos codos y cambios en la iluminación. | Tribunas laterales con instancias de butacas, galerías con puntos de observación de pie, sectores internos, zonas de palco/prensa y colores aproximados. |
| Capacidad | La memoria del MOP registra 18.000 como capacidad del proyecto. El aforo comunicado para Copa Chile el 3 de diciembre de 2026 fue de 13.890. | Se presentan con contexto y fecha. Las ubicaciones generadas por el modelo representan puntos de vista referenciales. |

### Fuentes

- [Dirección de Arquitectura del MOP · Memoria de la obra](https://arquitectura.mop.gob.cl/uploads/sites/6/2024/11/memoria-arq-obras.pdf#page=20)
- [Dirección de Arquitectura del MOP · Exposición](https://arquitectura.mop.gob.cl/uploads/sites/6/2024/11/web-expo200.pdf#page=9)
- [Revista BiT / CChC · Geometría y construcción](https://catalogo.extension.cchc.cl/documentos/documentos/21233.pdf#page=3)
- [Municipalidad de Coquimbo · Aniversario del recinto reconstruido](https://www.youtube.com/watch?v=y36Dr_yhIFE)
- [El Día · Planta aérea y reseña de 2026](https://www.litoralpress.cl/SimbiuPDF/2026/04/29/6619951.pdf#page=1)
- [Maray · Renovación de butacas de palco y prensa, bancas y mantención del césped](https://www.maray.cl/deportes/26/06/2025/estadio-francisco-sanchez-rumoroso-tendra-nuevas-butacas-y-equipos-de-mantencion-de-cesped/)
- [En Cancha · Retiro de butacas en los codos y fotografías](https://www.encancha.cl/futbol-chileno/2026/07/12/celebran-en-coquimbo-el-nuevo-cambio-en-las-galerias-del-francisco-sanchez-rumoroso/)
- [Radio Riquelme · Galerías y renovación de luminarias](https://radioriquelme.cl/2026/08/18/a-estadio-lleno-y-con-nuevas-luces-coquimbo-unido-prepara-una-verdadera-fiesta-para-recibir-a-platense/)
- [Radio Riquelme · Aforo para el encuentro de Copa Chile](https://radioriquelme.cl/2026/11/30/habra-hinchada-azul-en-coquimbo-autorizan-2-000-entradas-para-la-semifinal-de-copa-chile/)
- [Diario La Región · Sectores en convocatoria de partido](https://www.diariolaregion.cl/coquimbo-unido-pone-a-la-venta-entradas-para-el-partido-que-jugara-ante-universitario/)
- [OpenStreetMap · Perímetro usado para estimar el eje](https://www.openstreetmap.org/way/225503724)
- [Bora · Dimensiones de referencia de la cancha](https://www.bora.fans/guias/estadios/sudamerica/chile/francisco-sanchez-rumoroso/)

La fotografía de portada, convertida a WebP, es [obra de MacLeod](https://commons.wikimedia.org/wiki/File:Estadio_Francisco_S%C3%A1nchez_Rumoroso.jpg), publicada bajo [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). El escudo identifica al club y procede de su [ficha en ANFP](https://www.anfp.cl/clubes/coquimbo-unido/).

## Arquitectura

React 19, TypeScript, Three.js, Vite y CSS. El plano y el catálogo se pueden usar mientras se carga el módulo WebGL 2. La escena reutiliza materiales y agrupa geometría, instancia las butacas y reduce la densidad del renderizado en pantallas pequeñas. Renderiza por demanda después de la carga.

- `src/model/` genera la cancha, pista, graderías, cubierta, fachada, iluminación y entorno.
- `src/model/layout.ts` define el sistema de coordenadas compartido. `src/data/locations.ts` genera los bloques, filas y ubicaciones con posición y orientación.
- `src/view/` conecta el catálogo y los controles con la cámara y el motor. En Seat View, la cámara se coloca ligeramente por delante de la posición de la butaca, a 1,14 m sobre su fila o 1,63 m si se observa de pie. La orientación por defecto apunta al centro de la cancha.
- `src/ui/` contiene el plano, la búsqueda, los controles, los detalles y la comparación.

## Desarrollo y pruebas

Requiere Node.js 24 y npm.

```powershell
npm ci
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

Para probar el build con Chromium, ejecuta `npx playwright install chromium`, levanta `npm run preview -- --host 127.0.0.1 --port 4294 --strictPort` y ejecuta `npm run test:browser` en otra terminal. Las variables opcionales `COQUIMBO_URL`, `COQUIMBO_CHROMIUM` y `COQUIMBO_EVIDENCE` permiten seleccionar la URL, el binario y el directorio local de capturas.

Vercel compila con el preset Vite y sirve `dist`. El proyecto funciona sin variables de entorno ni servicios de datos.

## Límites de precisión

Las fotografías y publicaciones permiten reconstruir la silueta y el funcionamiento espacial. Quedan pendientes una planimetría ejecutada y un inventario oficial que confirmen cada numeración, altura, pasillo, baranda y obstrucción. Los códigos, el reparto de filas y los colores detallados son referenciales. La orientación y las distancias corresponden a la reconstrucción digital. La pista, los accesos, los palcos, las áreas de prensa, las luminarias y el entorno urbano se representan de forma aproximada. La plataforma está destinada a visualizar perspectivas antes de la visita.

## Luz del partido y alrededores

El simulador calcula la posición solar con SunCalc y la hora civil de Chile. Su eje de cancha utiliza una orientación cartográfica aproximada de -24,9° respecto al norte geográfico. La exposición individual cruza la geometría de la escena a la altura de ojos. Dos proyectores de referencia aportan sombras y el resto completa la cobertura visual. La intensidad es ilustrativa. [Cancha en OpenStreetMap](https://www.openstreetmap.org/way/86259223).

El entorno modela la llegada hacia la Galería Norte desde Carmona con un frente urbano y una explanada orientativa. La estimación de sombra usa los módulos de cubierta del recinto. [Memoria de obras del MOP](https://arquitectura.mop.gob.cl/uploads/sites/6/2024/11/memoria-arq-obras.pdf).
