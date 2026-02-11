import React from 'react';
import Navbar from './components/Navbar';
import HeroCarousel from './pages/HeroCarousel';
import Servicios from './pages/Servicios';
import Maquinaria from './pages/Maquinaria';
import RentaForm from './pages/RentaForm';
import Contacto from './pages/Contacto';

function App() {
  return (
    <div className="font-sans antialiased bg-neutral-100">
      {/* Barra de navegación fija */}
      <Navbar />

      {/* Secciones de la página apiladas */}
      <main>
        <HeroCarousel />
        <Maquinaria />
        <Servicios />
        <RentaForm />
        <Contacto />
      </main>

      {/* Footer sencillo */}
      <footer className="bg-neutral-950 text-neutral-500 text-center p-6 text-sm uppercase tracking-wider">
        <p>© {new Date().getFullYear()} Franco Rentas. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default App;