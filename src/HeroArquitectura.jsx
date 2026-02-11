import React, { useState, useRef } from 'react';
// Asegúrate de que la ruta sea correcta
import fotoTijuana from './assets/tijuana.jpg';

const LetraInteractiva = ({ letra, imagen }) => {
  const [isLit, setIsLit] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsLit(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsLit(false);
    }, 800); 
  };

  // === AQUÍ ESTÁ EL ARREGLO ===
  const sharedStyles = {
    fontSize: 'clamp(4rem, 18vw, 14rem)',
    lineHeight: '0.85',
    fontWeight: '900',
    cursor: 'pointer',
    userSelect: 'none',
    // Agregamos padding abajo para que quepa la cola de la Q (y la J o la g)
    paddingBottom: '0.2em', 
    // Un margen negativo para compensar el padding y que no empuje lo de abajo
    marginBottom: '-0.2em',
  };

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ width: 'auto', height: 'auto' }}
    >
      {/* CAPA 1: EL BORDE */}
      <span 
        className="block transition-transform duration-300 ease-out"
        style={{
          ...sharedStyles,
          color: 'transparent',
          WebkitTextStroke: '3px rgba(255, 255, 255, 0.8)',
          opacity: isLit ? 0 : 1, 
          transform: isLit ? 'scale(1.05) translateY(-10px)' : 'scale(1) translateY(0)',
          transition: 'opacity 0.8s ease, transform 0.3s ease-out'
        }}
      >
        {letra}
      </span>

      {/* CAPA 2: LA FOTO */}
      <span 
        className="absolute inset-0 pointer-events-none"
        style={{
          ...sharedStyles,
          color: 'transparent',
          backgroundImage: `url(${imagen})`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundAttachment: 'fixed',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          opacity: isLit ? 1 : 0,
          transform: isLit ? 'scale(1.05) translateY(-10px)' : 'scale(1) translateY(0)',
          filter: 'drop-shadow(0 0 15px rgba(255,255,255,0.8))',
          transition: 'opacity 0.8s ease, transform 0.3s ease-out'
        }}
      >
        {letra}
      </span>
    </div>
  );
};

const HeroArquitectura = () => {
  const palabra1 = "Franco".split("");
  const palabra2 = "Rentas".split("");

  return (
    <div>
      <section className="relative h-screen w-full bg-[#111] flex flex-col items-center justify-center overflow-hidden font-sans">
        
        {/* PALABRA 1 */}
        <div className="flex">
          {palabra1.map((char, index) => (
            <LetraInteractiva key={`p1-${index}`} letra={char} imagen={fotoTijuana} />
          ))}
        </div>

        {/* PALABRA 2 */}
        <div className="flex mt-2 md:mt-4">
          {palabra2.map((char, index) => (
            <LetraInteractiva key={`p2-${index}`} letra={char} imagen={fotoTijuana} />
          ))}
        </div>

        <p className="mt-16 text-white/20 font-mono text-xs md:text-sm tracking-[0.6em] uppercase animate-pulse">
          ( INTERACTÚA )
        </p>

      </section>

      {/* SECCIÓN DE CONTENIDO NORMAL */}
      <section className="bg-neutral-100 py-24 px-8 md:px-20 min-h-screen">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl font-bold mb-8 text-neutral-900 tracking-tight">Arquitectura Viva.</h2>
          <p className="text-2xl text-neutral-600 mb-12 leading-relaxed font-light">
            Creamos estructuras que respiran. Cada proyecto es una respuesta única 
            a su entorno.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="h-96 bg-gray-300 rounded shadow-lg"></div>
            <div className="h-96 bg-gray-300 rounded shadow-lg"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroArquitectura;