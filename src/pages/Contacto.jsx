import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebookSquare } from 'react-icons/fa';
import SloganInteractivo from '../components/SloganInteractivo';
import fotoTijuana from '../assets/tijuana.jpg';

const Contacto = () => {
  return (
    <section id="contacto" className="bg-neutral-100">
      {/* Parte Superior: Datos de Contacto */}
      {/* Grid de 1 columna en celular, 2 en PC */}
      <div className="py-20 px-6 md:px-20 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-6 text-neutral-900">
            Estamos listos para <span className="text-yellow-600">empezar.</span>
          </h2>
          <p className="text-base md:text-lg text-neutral-700 mb-8 leading-relaxed">
            Contáctanos para resolver tus dudas, programar una visita técnica o conocer más sobre nuestros equipos en Tijuana y alrededores.
          </p>
          <div className="flex gap-6 text-neutral-400">
             {/* ENLACE DE FACEBOOK ACTUALIZADO */}
             <a 
                href="https://www.facebook.com/francorentas" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-blue-600 transition text-4xl"
             >
                <FaFacebookSquare />
             </a>
          </div>
        </div>

        <div className="bg-white p-8 md:p-10 rounded-sm shadow-lg space-y-8 border-l-4 border-yellow-500">
          <div className="flex items-start gap-4">
            <FaPhoneAlt className="text-yellow-500 text-2xl mt-1" />
            <div>
              <h3 className="font-bold uppercase text-neutral-900">Teléfono</h3>
              <p className="text-neutral-600 text-lg break-all">(664) 385 4375</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <FaEnvelope className="text-yellow-500 text-2xl mt-1" />
            <div>
              <h3 className="font-bold uppercase text-neutral-900">Correo</h3>
              <p className="text-neutral-600 text-lg break-all">francorentas.maquinaria@gmail.com</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <FaMapMarkerAlt className="text-yellow-500 text-2xl mt-1" />
            <div>
              <h3 className="font-bold uppercase text-neutral-900">Ubicación</h3>
              <p className="text-neutral-600 text-lg">Tijuana, B.C.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Parte Inferior: EL SLOGAN INTERACTIVO */}
      <div className="border-t border-neutral-800">
        <SloganInteractivo
          texto1="FRANCO"
          texto2="RENTAS"
          imagenFondo={fotoTijuana}
        />
      </div>
    </section>
  );
};

export default Contacto;