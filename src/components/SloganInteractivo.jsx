import React, { useState, useRef } from 'react';

// === COMPONENTE DE LETRA INDIVIDUAL ===
const LetraInteractiva = ({ letra, imagen }) => {
  const [isLit, setIsLit] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsLit(true);
  };

  const handleMouseLeave = () => {
    // Se mantiene prendida 1.5 segundos
    timeoutRef.current = setTimeout(() => {
      setIsLit(false);
    }, 1500); 
  };

  const colorGris = '#222';

  const sharedStyles = {
    // OPTIMIZACIÓN MÓVIL:
    // clamp(mínimo, ideal, máximo)
    // 3rem = tamaño mínimo seguro.
    // 17vw = tamaño dinámico (17% del ancho de pantalla).
    // 12rem = tamaño máximo en PC.
    fontSize: 'clamp(3rem, 17vw, 12rem)', 
    
    lineHeight: '0.85',
    fontWeight: '900',
    cursor: 'pointer',
    userSelect: 'none',
    paddingBottom: '0.2em',
    marginBottom: '-0.2em',
  };

  return (
    <div 
      className="relative inline-block" 
      onMouseEnter={handleMouseEnter} 
      onMouseLeave={handleMouseLeave} 
      style={{ width: 'auto', height: 'auto' }}
    >
      <span 
        className="block transition-all ease-out" 
        style={{
          ...sharedStyles,
          backgroundImage: `url(${imagen})`,
          // Centramos la imagen un poco más abajo para móviles
          backgroundPosition: 'center 60%', 
          backgroundSize: 'cover',
          backgroundAttachment: 'fixed',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          color: isLit ? 'rgba(0,0,0,0)' : colorGris,
          WebkitTextStroke: isLit ? '0px' : '3px rgba(255, 255, 255, 0.4)',
          filter: isLit ? 'drop-shadow(0 0 15px rgba(255,255,255,0.6))' : 'none',
          transition: 'color 0.5s ease, -webkit-text-stroke 0.5s ease, filter 0.5s ease'
        }}
      >
        {letra}
      </span>
    </div>
  );
};

// === COMPONENTE PRINCIPAL ===
const SloganInteractivo = ({ texto1, texto2, imagenFondo }) => {
  const palabra1 = texto1.split("");
  const palabra2 = texto2.split("");

  return (
    <div className="flex flex-col items-center justify-center overflow-hidden font-sans py-24 bg-[#222]">
      <div className="flex">
        {palabra1.map((char, index) => (
          <LetraInteractiva key={`p1-${index}`} letra={char} imagen={imagenFondo} />
        ))}
      </div>
      <div className="flex mt-2 md:mt-4">
        {palabra2.map((char, index) => (
          <LetraInteractiva key={`p2-${index}`} letra={char} imagen={imagenFondo} />
        ))}
      </div>
      <p className="mt-12 text-white/20 font-mono text-xs tracking-[0.5em] uppercase animate-pulse">
        ( INTERACTÚA )
      </p>
    </div>
  );
};

export default SloganInteractivo;