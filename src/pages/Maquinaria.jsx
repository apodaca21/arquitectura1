import React, { useState } from 'react';
import { FaTimes } from 'react-icons/fa';

// --- IMPORTA TUS FOTOS AQUÍ ---
import fotoExcavadora from '../assets/excavadora.jpg';
import fotoMoto from '../assets/moto.jpg';
import fotoRetro from '../assets/retro.jpg';

const maquinas = [
  { 
    id: 1, 
    nombre: "Excavadora CAT 320C", 
    tipo: "Excavación Hidráulica", 
    img: fotoExcavadora, 
    desc: "Una de las excavadoras más icónicas y versátiles del mercado. La serie 'C' destaca por su equilibrio perfecto entre potencia y consumo de combustible. Configurada con orugas y brazo reforzado, es ideal para trabajos generales de excavación pesada y movimiento eficiente de escombros." 
  },
  { 
    id: 2, 
    nombre: "Motoniveladora CAT Serie G", 
    tipo: "Nivelación de Precisión", 
    img: fotoMoto, 
    desc: "Máquina especializada para nivelar terreno con gran precisión. Su diseño clásico de cabina y bastidor ofrece la estabilidad necesaria para refinar superficies, crear pendientes exactas en caminos y preparar bases para pavimentación." 
  },
  { 
    id: 3, 
    nombre: "Retroexcavadora CASE 580 Super M", 
    tipo: "Versatilidad Urbana (Mano de Chango)", 
    img: fotoRetro, 
    desc: "Conocida como la 'navaja suiza' de la construcción. Este modelo Serie 2 cuenta con pala cargadora frontal y brazo de excavación trasero. Su movilidad y potencia la hacen la opción número uno para obras urbanas, zanjas y espacios donde se requiere agilidad." 
  },
];

const Maquinaria = () => {
  const [selectedMachine, setSelectedMachine] = useState(null);

  // FUNCIÓN NUEVA: Para bajar al formulario suavemente
  const irAlFormulario = () => {
    // 1. Cerramos el modal primero
    setSelectedMachine(null);
    // 2. Buscamos la sección de renta
    const seccionRenta = document.getElementById('renta');
    if (seccionRenta) {
      // 3. Bajamos suavemente
      seccionRenta.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="maquinaria" className="py-20 px-6 md:px-20 bg-white relative">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black uppercase mb-12 text-neutral-900 text-center">
          Flota de <span className="text-yellow-600">Maquinaria</span>
        </h2>
        
        {/* Cuadrícula Responsiva */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {maquinas.map((maq) => (
            <div key={maq.id} onClick={() => setSelectedMachine(maq)} className="group cursor-pointer relative overflow-hidden rounded-sm shadow-sm">
              <img 
                src={maq.img} 
                alt={maq.nombre} 
                className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6 transition-opacity group-hover:from-black/95">
                <p className="text-yellow-400 text-xs md:text-sm font-bold mb-1 uppercase tracking-wider">{maq.tipo}</p>
                <h3 className="text-white text-xl md:text-2xl font-bold uppercase leading-none">{maq.nombre}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal de Detalles */}
      {selectedMachine && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm" onClick={() => setSelectedMachine(null)}>
          <div className="bg-white rounded-sm max-w-5xl w-full relative p-6 md:p-8 shadow-2xl max-h-[90vh] overflow-y-auto animate-fadeIn" onClick={(e) => e.stopPropagation()}>
            
            <button className="absolute top-4 right-4 text-neutral-400 hover:text-red-600 text-3xl z-10 transition-colors" onClick={() => setSelectedMachine(null)}>
              <FaTimes />
            </button>

            <div className="flex flex-col md:flex-row gap-8 md:gap-12">
              <div className="w-full md:w-1/2">
                <img src={selectedMachine.img} alt={selectedMachine.nombre} className="w-full h-64 md:h-96 object-cover rounded-sm shadow-lg" />
              </div>

              <div className="w-full md:w-1/2 flex flex-col justify-center">
                 <div className="inline-block bg-yellow-500 text-neutral-900 font-bold px-3 py-1 text-xs uppercase mb-4 w-max rounded-sm">
                    {selectedMachine.tipo}
                 </div>
                 <h3 className="text-3xl md:text-4xl font-black uppercase mb-6 leading-tight text-neutral-900">
                    {selectedMachine.nombre}
                 </h3>
                 <p className="text-neutral-600 leading-relaxed mb-8 text-base md:text-lg">
                    {selectedMachine.desc}
                 </p>
                 
                 {/* BOTÓN CONECTADO AL FORMULARIO */}
                 <button 
                    onClick={irAlFormulario} // <--- AQUÍ ESTÁ EL CAMBIO
                    className="bg-neutral-900 text-white px-8 py-4 rounded-sm uppercase font-black text-sm tracking-widest hover:bg-yellow-500 hover:text-neutral-900 transition-colors w-full md:w-auto shadow-xl"
                 >
                    Cotizar esta máquina
                 </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Maquinaria;