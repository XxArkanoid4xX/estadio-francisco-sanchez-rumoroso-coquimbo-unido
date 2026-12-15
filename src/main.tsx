import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowUpRight, Flag, LifeBuoy, MapPin } from 'lucide-react';
import { Viewer } from './ui/Viewer.tsx';
import './style.css';

const sources={
  works:'https://arquitectura.mop.gob.cl/uploads/sites/6/2024/11/memoria-arq-obras.pdf#page=20',
  bit:'https://catalogo.extension.cchc.cl/documentos/documentos/21233.pdf#page=3',
  galleries:'https://www.encancha.cl/futbol-chileno/2026/07/12/celebran-en-coquimbo-el-nuevo-cambio-en-las-galerias-del-francisco-sanchez-rumoroso/',
  event:'https://radioriquelme.cl/2026/11/30/habra-hinchada-azul-en-coquimbo-autorizan-2-000-entradas-para-la-semifinal-de-copa-chile/',
  photo:'https://commons.wikimedia.org/wiki/File:Estadio_Francisco_S%C3%A1nchez_Rumoroso.jpg',
  club:'https://www.coquimbounido.cl/',
};

function App(){
  const [planOpen,setPlanOpen]=useState(true);
  return <>
    <a href="#explorador" className="skip">Ir al visor y plano</a>
    <header className="header"><div className="shell nav">
      <a href="#inicio" className="brand">
        <img src="/escudo.png" width="43" height="43" alt="Escudo de Coquimbo Unido"/>
        <span>COLOSO DEL LLANO <small>Estadio 3D</small></span>
      </a>
      <nav aria-label="Navegación principal">
        <a href="#explorador">Explorar</a><a href="#estadio">El estadio</a>
        <a href="#guia"><LifeBuoy size={16} aria-hidden="true"/> Guía</a>
      </nav>
    </div></header>
    <main id="inicio" className="shell">
      <section className="hero" aria-labelledby="page-title">
        <div className="hero-content">
          <p className="location"><MapPin size={15} aria-hidden="true"/> El Llano, Coquimbo</p>
          <h1 id="page-title">Sánchez<br/><span>Rumoroso</span></h1>
          <p>Mira la cancha desde una tribuna o desde las galerías del Coloso.</p>
          <div className="hero-actions">
            <a className="button primary" href="#explorador">Explorar estadio <ArrowDown size={16} aria-hidden="true"/></a>
            <a className="button secondary" href="#explorador" onClick={()=>{
              setPlanOpen(true);
              requestAnimationFrame(()=>document.getElementById('plano')?.focus());
            }}>Abrir plano</a>
          </div>
        </div>
        <figure className="hero-photo">
          <img src="/estadio.webp" width="1024" height="685" fetchPriority="high"
            alt="Cubierta blanca del Sánchez Rumoroso y bahía de Coquimbo al fondo"/>
          <figcaption><a href={sources.photo}>MacLeod, 2010</a> · <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a></figcaption>
        </figure>
      </section>
      <Viewer planOpen={planOpen} setPlanOpen={setPlanOpen}/>
      <section className="guide" id="guia" aria-labelledby="guide-title">
        <h2 id="guide-title">Tu vista, paso a paso</h2>
        <ol>
          <li><strong>Encuentra tu ubicación</strong><p>Elige tribuna, sector y fila en el plano, o busca un código referencial.</p></li>
          <li><strong>Mira desde ese punto</strong><p>Abre la vista. Arrastra para mirar y pellizca o usa la rueda para acercar.</p></li>
          <li><strong>Compara perspectivas</strong><p>Prueba otra fila o tribuna y alterna entre las dos últimas ubicaciones.</p></li>
        </ol>
      </section>
      <section className="site" id="estadio" aria-labelledby="site-title">
        <div><p className="location"><Flag size={15} aria-hidden="true"/> Coquimbo Unido</p>
          <h2 id="site-title">Estadio Francisco Sánchez Rumoroso</h2>
          <p>El recinto de El Llano abrió en 1970 y se reconstruyó para el Mundial Femenino Sub-20 de 2008. La cubierta curva y las dos plateas traslapadas definen su silueta.</p>
          <div className="site-links"><a href={sources.works}>Memoria del MOP <ArrowUpRight size={15} aria-hidden="true"/></a>
            <a href={sources.bit}>Ficha de construcción <ArrowUpRight size={15} aria-hidden="true"/></a>
            <a href={sources.galleries}>Cambios de galerías <ArrowUpRight size={15} aria-hidden="true"/></a></div>
        </div>
        <dl>
          <div><dt>Campo de referencia</dt><dd>105 × 68 m</dd><p>Césped natural y pista sintética.</p></div>
          <div><dt>Reconstrucción</dt><dd>2008</dd><p>Proyecto de referencia de Iglesis y Prat, desarrollado por Montealegre y Beach.</p></div>
          <div><dt>Capacidad de proyecto</dt><dd>18.000</dd><p>Memoria del MOP de la obra de 2008.</p></div>
          <div><dt>Aforo documentado por encuentro</dt><dd>13.890</dd><p><a href={sources.event}>Copa Chile del 3 de diciembre de 2026 <ArrowUpRight size={12} aria-hidden="true"/></a></p></div>
        </dl>
      </section>
    </main>
    <footer><div className="shell footer-row">
      <span>Visualización independiente · Coquimbo, Chile</span>
      <a href={sources.club}>Club Coquimbo Unido <ArrowUpRight size={14} aria-hidden="true"/></a>
    </div></footer>
  </>;
}

createRoot(document.getElementById('root')!).render(<App/>);
