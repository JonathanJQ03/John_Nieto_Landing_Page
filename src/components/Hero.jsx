import { useState } from 'react';
import fotoPerfil from '../assets/Foto_Perfil.jpeg';

export default function HeroSection() {
  return (
    <section className="text-gray-600 body-font">
      {/* CAMBIO AQUÍ: Se cambió md:flex-row por md:flex-row-reverse */}
      <div className="container mx-auto flex px-5 py-24 md:flex-row-reverse flex-col items-center">
        
        {/* CAMBIO AQUÍ: Se cambiaron los márgenes derechos (pr) por márgenes izquierdos (pl) */}
        <div className="lg:flex-grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
          <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">
            John Nieto
          </h1>
          <p className="mb-8 leading-relaxed">
            Estudiante de Séptimo Semestre de Arquitectura de la prestigiosa Universidad Central del Ecuador. Dispuesto a formarme como un profesional de prestigio.
          </p>
          <div className="flex justify-center">
            <button className="inline-flex text-white bg-red-500 border-0 py-2 px-6 focus:outline-none hover:bg-red-600 rounded text-lg">
              Button
            </button>
            <button className="ml-4 inline-flex text-gray-700 bg-gray-100 border-0 py-2 px-6 focus:outline-none hover:bg-gray-200 rounded text-lg">
              Button
            </button>
          </div>
        </div>

        <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
          <img className="object-cover object-center rounded" alt="hero" src={fotoPerfil} />
        </div>

      </div>
    </section>
  );
}
