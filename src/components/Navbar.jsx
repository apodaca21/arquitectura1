import React, { useState } from 'react';
import { FaHome, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // Estado para abrir/cerrar

  const scrollToSection = (id) => {
    setIsOpen(false); // Cierra el menú al dar click
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="bg-neutral-900 text-white fixed w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* LOGO */}
          <div className="text-2xl font-black uppercase tracking-tighter cursor-pointer z-50" onClick={() => scrollToSection('inicio')}>
            <span className="text-yellow-500">Franco</span> Rentas
          </div>

          {/* MENÚ DE ESCRITORIO (Oculto en celular 'hidden', visible en PC 'md:flex') */}
          <div className="hidden md:flex items-center gap-8 font-bold text-sm uppercase tracking-wider">
            <button onClick={() => scrollToSection('inicio')} className="hover:text-yellow-500 transition">Inicio</button>
            <button onClick={() => scrollToSection('maquinaria')} className="hover:text-yellow-500 transition">Maquinaria</button>
            <button onClick={() => scrollToSection('servicios')} className="hover:text-yellow-500 transition">Servicios</button>
            <button onClick={() => scrollToSection('renta')} className="hover:text-yellow-500 transition">Renta</button>
            <button onClick={() => scrollToSection('contacto')} className="bg-yellow-500 text-neutral-900 px-5 py-2 rounded-sm hover:bg-yellow-400 transition">Contacto</button>
          </div>

          {/* BOTÓN HAMBURGUESA (Visible solo en celular 'md:hidden') */}
          <div className="md:hidden z-50">
            <button onClick={() => setIsOpen(!isOpen)} className="text-2xl text-yellow-500 focus:outline-none p-2">
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* MENÚ MÓVIL DESPLEGABLE */}
      <div className={`md:hidden fixed inset-0 bg-neutral-900/95 backdrop-blur-md flex flex-col items-center justify-center space-y-8 transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <button onClick={() => scrollToSection('inicio')} className="text-2xl font-bold uppercase hover:text-yellow-500">Inicio</button>
        <button onClick={() => scrollToSection('maquinaria')} className="text-2xl font-bold uppercase hover:text-yellow-500">Maquinaria</button>
        <button onClick={() => scrollToSection('servicios')} className="text-2xl font-bold uppercase hover:text-yellow-500">Servicios</button>
        <button onClick={() => scrollToSection('renta')} className="text-2xl font-bold uppercase hover:text-yellow-500">Renta</button>
        <button onClick={() => scrollToSection('contacto')} className="text-2xl font-bold uppercase text-yellow-500 border-2 border-yellow-500 px-8 py-2">Contacto</button>
      </div>
    </nav>
  );
};

export default Navbar;