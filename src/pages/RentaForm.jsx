import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { FaCheckCircle, FaPaperPlane } from 'react-icons/fa';

const RentaForm = () => {
  const form = useRef();
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setEnviando(true);

    // TUS CREDENCIALES DE EMAILJS (Ya configuradas)
    const SERVICE_ID = 'service_8ve06o9'; 
    const TEMPLATE_ID = 'template_2mw7941';
    const PUBLIC_KEY = 'hIluoJKjo1wyJt-1W';

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then((result) => {
          console.log(result.text);
          setEnviado(true);
          setEnviando(false);
          e.target.reset(); // Limpia los campos después de enviar
      }, (error) => {
          console.log(error.text);
          alert("Hubo un error al enviar el mensaje. Por favor intenta de nuevo.");
          setEnviando(false);
      });
  };

  return (
    <section id="renta" className="py-20 px-6 md:px-20 bg-neutral-900 text-white">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
          Cotiza tu <span className="text-yellow-500">Proyecto</span>
        </h2>
        <p className="text-gray-400 text-lg">Cuéntanos qué necesitas y te enviaremos una propuesta a medida.</p>
      </div>

      <div className="max-w-3xl mx-auto bg-neutral-800 p-8 md:p-12 rounded-sm shadow-2xl border-t-4 border-yellow-500">
        
        {enviado ? (
          <div className="flex flex-col items-center justify-center py-10 text-center animate-fadeIn">
            <FaCheckCircle className="text-yellow-500 text-6xl mb-4" />
            <h3 className="text-2xl font-bold uppercase text-white mb-2">¡Mensaje Enviado!</h3>
            <p className="text-gray-400">Gracias por contactarnos. Hemos recibido tu solicitud correctamente.</p>
            <button onClick={() => setEnviado(false)} className="mt-6 text-yellow-500 underline hover:text-yellow-400">
              Enviar otra cotización
            </button>
          </div>
        ) : (
          <form ref={form} onSubmit={sendEmail} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* NOMBRE */}
            <div className="flex flex-col">
              <label className="text-sm font-bold uppercase mb-2 text-yellow-500">Nombre Completo</label>
              {/* 'name="user_name"' coincide con tu plantilla de EmailJS */}
              <input type="text" name="user_name" required className="bg-neutral-700 text-white p-4 rounded-sm focus:outline-none focus:ring-2 focus:ring-yellow-500" placeholder="Tu nombre" />
            </div>

            {/* TELÉFONO */}
            <div className="flex flex-col">
              <label className="text-sm font-bold uppercase mb-2 text-yellow-500">Teléfono</label>
              {/* 'name="user_phone"' coincide con tu plantilla */}
              <input type="tel" name="user_phone" required className="bg-neutral-700 text-white p-4 rounded-sm focus:outline-none focus:ring-2 focus:ring-yellow-500" placeholder="(664) 000-0000" />
            </div>

            {/* CORREO */}
            <div className="flex flex-col md:col-span-2">
              <label className="text-sm font-bold uppercase mb-2 text-yellow-500">Correo Electrónico</label>
              <input type="email" name="user_email" required className="bg-neutral-700 text-white p-4 rounded-sm focus:outline-none focus:ring-2 focus:ring-yellow-500" placeholder="ejemplo@correo.com" />
            </div>

            {/* SELECCIÓN DE SERVICIO */}
            <div className="flex flex-col md:col-span-2">
              <label className="text-sm font-bold uppercase mb-2 text-yellow-500">¿Qué maquinaria o servicio te interesa?</label>
              <select name="servicio_interes" className="bg-neutral-700 text-white p-4 rounded-sm focus:outline-none focus:ring-2 focus:ring-yellow-500">
                <option value="General">Selecciona una opción...</option>
                <option value="Retroexcavadora">Retroexcavadora</option>
                <option value="Excavadora">Excavadora</option>
                <option value="Motoniveladora">Motoniveladora</option>
                <option value="Demolición">Servicio de Demolición</option>
                <option value="Limpieza">Limpieza de Terreno</option>
                <option value="Otro">Otro (Describir abajo)</option>
              </select>
            </div>

            {/* MENSAJE */}
            <div className="flex flex-col md:col-span-2">
              <label className="text-sm font-bold uppercase mb-2 text-yellow-500">Detalles del Proyecto</label>
              <textarea name="message" rows="4" required className="bg-neutral-700 text-white p-4 rounded-sm focus:outline-none focus:ring-2 focus:ring-yellow-500" placeholder="Ubicación de la obra, días requeridos, etc..."></textarea>
            </div>

            {/* BOTÓN DE ENVIAR */}
            <div className="md:col-span-2 mt-4">
              <button type="submit" disabled={enviando} className="w-full bg-yellow-500 text-neutral-900 font-black uppercase p-4 rounded-sm hover:bg-yellow-400 transition tracking-widest text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                {enviando ? 'Enviando...' : <><FaPaperPlane /> Enviar Solicitud</>}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default RentaForm;