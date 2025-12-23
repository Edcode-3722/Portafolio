import React from 'react';

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-background border-b border-gray">
      {/* Logo o Nombre */}
      <div className="text-primary font-bold text-xl flex items-center gap-2">
        <span className="text-white">{"<"}</span>
        Eduardo
        <span className="text-white">{"/>"}</span>
      </div>

      {/* Enlaces de navegación */}
      <ul className="flex gap-8">
        <li>
          <a href="#home" className="text-white hover:text-primary transition-colors">
            <span className="text-primary">#</span>inicio
          </a>
        </li>
        <li>
          <a href="#proyectos" className="text-gray hover:text-white transition-colors">
            <span className="text-primary">#</span>proyectos
          </a>
        </li>
        <li>
          <a href="#sobre-mi" className="text-gray hover:text-white transition-colors">
            <span className="text-primary">#</span>sobre-mi
          </a>
        </li>
        <li>
          <a href="#sobre-mi" className="text-gray hover:text-white transition-colors">
            <span className="text-primary">#</span>contacto
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;