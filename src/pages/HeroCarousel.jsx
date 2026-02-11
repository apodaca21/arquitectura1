import React, { useState, useEffect } from 'react';

// 1. IMPORTAMOS TUS FOTOS
import foto1 from '../assets/francorentas.jpg';
import foto2 from '../assets/francorentas1.jpg';

const HeroCarousel = () => {
  // 2. CREAMOS LA LISTA DE IMÁGENES
  const imagenesBase = [
    foto1,
    foto2
  ];

  const [currentImage, setCurrentImage] = useState(0);

  // Lógica del carrusel (cambia cada 5 segundos)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % imagenesBase.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [imagenesBase.length]);

  return (
    // 'h-[100dvh]' es crucial para móviles (evita que la barra de url tape cosas)
    <section id="inicio" className="relative h-[100dvh] min-h-screen w-full overflow-hidden bg-neutral-900 text-white">
      
      {/* RENDERIZADO DE LAS IMÁGENES */}
      {imagenesBase.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentImage ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img 
            src={img} 
            alt={`Fondo Franco Rentas ${index + 1}`} 
            className="w-full h-full object-cover" 
          />
          {/* Filtro oscuro */}
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
      ))}

      {/* TEXTO PRINCIPAL */}
      <div className="relative z-10 h-full flex flex-col justify-center items-start px-6 md:px-20 max-w-7xl">
        {/* Título responsivo: Texto mediano en celular (text-3xl), gigante en PC (md:text-6xl) */}
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase leading-tight drop-shadow-lg">
          Maquinaria pesada, <br />
          <span className="text-yellow-500">movimiento de tierras</span>,<br />
          terracerías, demoliciones,<br />
          y materiales.
        </h1>
        
        <p className="mt-6 text-base md:text-xl text-gray-300 max-w-2xl uppercase tracking-wider font-semibold drop-shadow-md">
          Tu socio en Tijuana para proyectos de alto impacto.
        </p>

        <button className="mt-8 bg-yellow-500 text-neutral-900 font-black px-8 py-3 md:px-10 md:py-4 rounded-sm hover:bg-yellow-400 transition uppercase tracking-widest shadow-lg hover:shadow-yellow-500/20 hover:-translate-y-1 text-xs md:text-base">
          Cotizar Ahora
        </button>
      </div>
    </section>
  );
};

export default HeroCarousel;