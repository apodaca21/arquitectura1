import React from 'react';
import { FaTools, FaTruckMoving, FaHammer, FaMountain, FaRoad } from 'react-icons/fa';

const listaServicios = [
  { icono: <FaTools />, titulo: "Limpieza de terreno", desc: "Preparamos tu sitio para la construcción." },
  { icono: <FaTruckMoving />, titulo: "Servicio de retiro de material", desc: "Logística eficiente para mover tierra y materiales." },
  { icono: <FaHammer />, titulo: "Demolición con martillo", desc: "Alto impacto para estructuras de concreto." },
  { icono: <FaTools />, titulo: "Retiro de escombros", desc: "Limpieza rápida y segura post-demolición." },
  { icono: <FaMountain />, titulo: "Mejoramiento de suelos", desc: "Estabilización y preparación de bases." },
  { icono: <FaRoad />, titulo: "Proceso de acamellonado", desc: "Técnicas especializadas para vialidades." },
  { icono: <FaTruckMoving />, titulo: "Renta de retroexcavadora", desc: "Equipos versátiles con operador calificado." },
];

const Servicios = () => {
  return (
    <section id="servicios" className="py-20 px-6 md:px-20 bg-neutral-100">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black uppercase mb-12 text-neutral-900 text-center">
          Nuestros <span className="text-yellow-600">Servicios</span>
        </h2>
        {/* Grid responsivo igual que maquinaria */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {listaServicios.map((item, index) => (
            <div key={index} className="bg-white p-8 rounded-sm shadow-sm hover:shadow-md transition border-b-4 border-yellow-500 flex flex-col items-start">
              <div className="text-yellow-500 text-4xl mb-4">{item.icono}</div>
              <h3 className="text-xl font-bold mb-2 uppercase">{item.titulo}</h3>
              <p className="text-neutral-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Servicios;