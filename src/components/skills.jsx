import { useState } from 'react';
import Autocad from '../assets/autocad-icon.svg';
import Illustrator from '../assets/adobe-illustrator-icon.svg';
import Revit from '../assets/autodesk-revit-icon.svg';
import Sketchup from '../assets/sketchup-icon.svg';

export default function SkillSection() {
  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        
        {/* Título y descripción de la sección */}
        <div className="flex flex-col text-center w-full mb-20">
          <h1 className="sm:text-3xl text-2xl font-medium title-font mb-4 text-gray-900">
            Herramientas y Competencias Técnicas
          </h1>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-base">
            El software es el puente entre la imaginación y el espacio real. Estas son las herramientas que utilizo para materializar mis proyectos:
          </p>
        </div>

        {/* Contenedor padre de la cuadrícula */}
        <div className="flex flex-wrap -m-4">
          
          {/* Tarjeta 1: AutoCAD */}
          <div className="p-4 md:w-1/4 sm:w-1/2 w-full">
            <div className="px-4 py-6 rounded-lg flex flex-col items-center text-center bg-white border border-gray-100 shadow-sm">
              <img src={Autocad} alt="Logo de AutoCAD" className="w-12 h-12 object-contain mb-3" />
              <h2 className="title-font font-medium text-xl text-gray-900">AutoCAD</h2>
            </div>
          </div>

          {/* Tarjeta 2: Revit */}
          <div className="p-4 md:w-1/4 sm:w-1/2 w-full">
            <div className="px-4 py-6 rounded-lg flex flex-col items-center text-center bg-white border border-gray-100 shadow-sm">
              <img src={Revit} alt="Logo de Revit" className="w-12 h-12 object-contain mb-3" />
              <h2 className="title-font font-medium text-xl text-gray-900">Revit</h2>
            </div>
          </div>

          {/* Tarjeta 3: SketchUp */}
          <div className="p-4 md:w-1/4 sm:w-1/2 w-full">
            <div className="px-4 py-6 rounded-lg flex flex-col items-center text-center bg-white border border-gray-100 shadow-sm">
              <img src={Sketchup} alt="Logo de SketchUp" className="w-12 h-12 object-contain mb-3" />
              <h2 className="title-font font-medium text-xl text-gray-900">SketchUp</h2>
            </div>
          </div>

          {/* Tarjeta 4: Illustrator */}
          <div className="p-4 md:w-1/4 sm:w-1/2 w-full">
            <div className="px-4 py-6 rounded-lg flex flex-col items-center text-center bg-white border border-gray-100 shadow-sm">
              <img src={Illustrator} alt="Logo de Illustrator" className="w-12 h-12 object-contain mb-3" />
              <h2 className="title-font font-medium text-xl text-gray-900">Illustrator</h2>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
