import { useState } from 'react';

export default function Header() {
  // Estado para abrir/cerrar el menú en celulares
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* LOGO / NOMBRE */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-black tracking-tight text-gray-900">
            JOHN<span className="text-indigo-600">PAGE</span>
          </span>
        </div>

        {/* MENÚ DE ESCRITORIO (Oculto en móviles) */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#caracteristicas" className="hover:text-indigo-600 transition-colors">Beneficios</a>
          <a href="#testimonios" className="hover:text-indigo-600 transition-colors">Testimonios</a>
          <a href="#precios" className="hover:text-indigo-600 transition-colors">Precios</a>
        </nav>

        {/* BOTÓN DE ACCIÓN (Llamativo para tráfico de redes) */}
        <div className="hidden md:flex items-center">
          <a 
            href="#contacto" 
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all shadow-sm"
          >
            Empezar Ahora
          </a>
        </div>

        {/* BOTÓN HAMBURGUESA (Solo se ve en móviles) */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-gray-600 hover:text-gray-900 focus:outline-none"
          aria-label="Toggle Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* MENÚ DESPLEGABLE MÓVIL (Aparece al hacer clic en redes sociales) */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 flex flex-col gap-4 animate-fadeIn">
          <a 
            onClick={() => setIsOpen(false)} 
            href="#caracteristicas" 
            className="text-gray-600 font-medium py-2 border-b border-gray-50"
          >
            Beneficios
          </a>
          <a 
            onClick={() => setIsOpen(false)} 
            href="#testimonios" 
            className="text-gray-600 font-medium py-2 border-b border-gray-50"
          >
            Testimonios
          </a>
          <a 
            onClick={() => setIsOpen(false)} 
            href="#precios" 
            className="text-gray-600 font-medium py-2 border-b border-gray-50"
          >
            Precios
          </a>
          <a 
            onClick={() => setIsOpen(false)} 
            href="#contacto" 
            className="bg-indigo-600 text-white text-center font-semibold py-3 rounded-xl block mt-2 shadow-md"
          >
            Empezar Ahora
          </a>
        </div>
      )}
    </header>
  );
}