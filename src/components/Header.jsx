import React, { useState } from 'react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="font-sans antialiased relative">
      {/* 1. Top Bar */}
      <div className="bg-[#F5F5F5] border-b border-gray-200 py-2 text-center text-[11px] md:text-xs font-bold tracking-wide text-gray-800">
        ENTREGA GRÁTIS PARA MEMBROS. <span className="underline cursor-pointer hover:text-[#CE1141] transition-colors">JUNTE-SE A NÓS.</span>
      </div>

      {/* 2. Header Principal */}
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b-[3px] border-[#CE1141]">
        <div className="max-w-[1440px] mx-auto px-6 h-20 flex justify-between items-center relative">

          {/* 
            >>> LADO ESQUERDO: Logo (MELHORADO) <<< 
          */}
          <a href="/" className="flex-shrink-0 z-50 group">
            {/* Container da imagem com efeitos */}
            <div className="transition-transform duration-300 ease-in-out group-hover:scale-110 group-active:scale-95">
              <img
                className="h-12 md:h-16 w-auto object-contain drop-shadow-sm group-hover:drop-shadow-md transition-all"
                src="../logo.png"
                alt="Logo da Marca - Voltar para o início"
              />
            </div>
          </a>

          {/* CENTRO: Navegação Desktop */}
          <nav className="hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <ul className="flex space-x-10">
              <NavLink text="Início" href="#" />
              <NavLink text="História" href="#" />
              <NavLink text="Produto" href="#" />
              <NavLink text="Comprar" href="#" />
              <NavLink text="Modelo" href="#" />
            </ul>
          </nav>

          {/* LADO DIREITO: Sacola e Menu */}
          <div className="flex items-center justify-end space-x-6 z-50">
            {/* Sacola */}
            <div className="group flex items-center cursor-pointer hover:text-[#CE1141] transition-colors duration-300">
              <div className="relative">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7 transition-transform duration-300 group-hover:-translate-y-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span className="absolute -top-1 -right-1 bg-[#CE1141] text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full shadow-sm">
                  0
                </span>
              </div>
            </div>

            {/* Menu Mobile Toggle */}
            <button
              className="md:hidden text-gray-900 focus:outline-none hover:text-[#CE1141] transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* 3. Menu Mobile Dropdown */}
        <div
          className={`md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
        >
          <ul className="flex flex-col px-6 py-4 space-y-4 text-center">
            <MobileNavLink text="Início" href="#" />
            <MobileNavLink text="História" href="#" />
            <MobileNavLink text="Produto" href="#" />
            <MobileNavLink text="Comprar" href="#" />
            <MobileNavLink text="Modelo" href="#" />
          </ul>
        </div>
      </header>
    </div>
  );
};

const NavLink = ({ text, href }) => {
  return (
    <li className="group relative">
      <a
        href={href}
        className="text-xs lg:text-sm font-bold uppercase tracking-widest text-gray-900 transition-colors duration-200 group-hover:text-[#CE1141]"
      >
        {text}
      </a>
      {/* Efeito de underline animado */}
      <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#CE1141] transition-all duration-300 group-hover:w-full"></span>
    </li>
  );
};

const MobileNavLink = ({ text, href }) => {
  return (
    <li>
      <a
        href={href}
        className="block text-sm font-bold uppercase tracking-wider text-gray-800 hover:text-[#CE1141] hover:bg-gray-50 py-2 border-b border-gray-100 rounded transition-colors"
      >
        {text}
      </a>
    </li>
  );
}

export default Header;