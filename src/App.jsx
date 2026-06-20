import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/skills'
function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 antialiased">
      {/* Nuestro Header */}
      <Header />
      
      {/* El resto de las secciones irán cayendo aquí abajo */}
      <Hero/>
      <Skills/>
    </div>
  );
}

export default App;