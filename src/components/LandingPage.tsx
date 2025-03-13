import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Flame, 
  Droplet, 
  Info, 
  Instagram, 
  ArrowRight,
  BookOpen,
  Send,
  Menu,
  X
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const LandingPage: React.FC = () => {
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

      const disasters = [
        {
          id: 'bahia-blanca',
          title: 'Inundaciones en Bahía Blanca',
          description: 'Ayuda a las familias afectadas por las graves inundaciones en Bahía Blanca y la zona sur de Buenos Aires.',
          icon: Droplet,
          color: 'bg-blue-500 dark:bg-blue-600',
          hoverColor: 'hover:bg-blue-600 dark:hover:bg-blue-700',
          textColor: 'text-blue-600 dark:text-blue-500',
          route: '/bahia-blanca',
          stats: 'Más de 500 familias evacuadas',
          status: 'Emergencia actual',
          statusColor: 'border border-blue-500 bg-blue-100/70 dark:bg-blue-900/30 dark:border-blue-700 text-blue-800 dark:text-blue-300'
        },
        {
          id: 'patagonia',
          title: 'Incendios en Patagonia',
          description: 'Ayuda a las familias y brigadistas afectados por los incendios en El Bolsón, Mallín Ahogado y zonas aledañas.',
          icon: Flame,
          color: 'bg-orange-500 dark:bg-orange-600',
          hoverColor: 'hover:bg-orange-600 dark:hover:bg-orange-700',
          textColor: 'text-orange-600 dark:text-orange-500',
          route: '/patagonia',
          stats: '25.000+ hectáreas afectadas',
          status: 'Post-desastre',
          statusColor: 'border border-amber-500 bg-amber-100/70 dark:bg-amber-900/30 dark:border-amber-700 text-amber-800 dark:text-amber-300'
        }
      ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Top Bar with Glassmorphism */}
      <div className="glass fixed w-full top-0 z-[100] shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center py-3 px-4">
          <div className="flex items-center gap-2">
            <span className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
              ComoAyud.ar
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => setShowAboutModal(true)}
              className="text-gray-600 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
            >
              Sobre este proyecto
            </button>
            <a 
              href="https://forms.gle/ffzTwSvdSkM4HKYd9"
              target="_blank"
              rel="noopener noreferrer" 
              className="text-gray-600 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
            >
              Contacto
            </a>
            <ThemeToggle />
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200"
              aria-label="Menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu with Glassmorphism */}
      {menuOpen && (
        <div className="fixed inset-0 z-[90] bg-gray-50/70 dark:bg-gray-900/70 backdrop-blur-md pt-16 px-4 md:hidden animate-fade-in">
          <div className="flex flex-col space-y-4 p-4">
            <button
              onClick={() => {
                setShowAboutModal(true);
                setMenuOpen(false);
              }}
              className="py-3 px-4 rounded-lg glass text-gray-900 dark:text-white flex items-center gap-2"
            >
              <Info size={18} />
              Sobre este proyecto
            </button>
            <a 
              href="https://forms.gle/ffzTwSvdSkM4HKYd9"
              target="_blank"
              rel="noopener noreferrer" 
              className="py-3 px-4 rounded-lg glass text-gray-900 dark:text-white flex items-center gap-2"
            >
              <Send size={18} />
              Contacto
            </a>
          </div>
        </div>
      )}

      <div className="pt-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Hero Banner with Glassmorphism */}
          <div className="relative w-full h-64 md:h-96 mb-12 rounded-2xl overflow-hidden bg-orange-500 dark:bg-orange-600">
            <div className="absolute inset-0 glass flex flex-col justify-center p-8">
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 max-w-2xl">
                ¿Cómo ayudar en emergencias?
              </h1>
              <p className="text-lg text-gray-800 dark:text-gray-200 max-w-2xl">
                Información verificada para colaborar con las familias y organizaciones afectadas por desastres naturales en Argentina.
              </p>
            </div>
          </div>

          {/* Disaster Cards */}
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8">
            Emergencias activas
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16">
            {disasters.map((disaster) => {
              const Icon = disaster.icon;
              return (
                <div key={disaster.id} className="glass-card overflow-hidden">
                  <div className="p-6 flex flex-col h-full">
                    <div className="flex items-start space-x-3 mb-5">
                      <Icon className={`${disaster.textColor} mt-1`} size={24} />
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{disaster.title}</h3>
                    </div>

                    <div className="mb-4">
                      <div className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium ${disaster.statusColor}`}>
                        {disaster.status}
                      </div>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 mb-6 flex-grow">
                      {disaster.description}
                    </p>

                    <div className="glass p-3 rounded-lg mb-5">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{disaster.stats}</span>
                    </div>

                    <Link 
                      to={disaster.route}
                      className={`inline-flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${disaster.color} text-white ${disaster.hoverColor}`}
                    >
                      <span>Ver cómo ayudar</span>
                      <ArrowRight size={18} className="ml-2" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* About Section with Glassmorphism */}
          <div className="glass-card p-8 mb-16">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              Sobre este proyecto
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-3xl">
              ComoAyud.ar es un proyecto independiente que centraliza información verificada sobre desastres naturales en Argentina y las formas de ayudar a las personas afectadas. Todos los datos son recopilados de fuentes oficiales y organizaciones verificadas.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Nuestro compromiso</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Mantener información actualizada y verificada para facilitar la ayuda directa a damnificados y organizaciones que trabajan en el terreno.
                </p>
              </div>
              <div className="glass p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Contacto</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Si conocés alguna organización o campaña verificada que debería estar en esta plataforma, completá el formulario de contacto.
                </p>
                <a 
                  href="mailto:carlos@redisen.ar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-colors duration-200 bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-700 text-white"
                >
                  Enviar información
                </a>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="text-center py-8 border-t border-gray-200 dark:border-gray-800">
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              Ningún derecho reservado | Hecho en Córdoba
            </p>
            <div className="flex justify-center space-x-6 mb-6">
              <a
                href="https://replit.com/@carlosgraffi/PatagoniaFires?v=1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
              >
                Ver proyecto
              </a>
            </div>
            <div className="flex justify-center space-x-6">
              <a
                href="https://www.instagram.com/redisen.ar/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/carlosgraffi/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
              >
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
            <div className="max-w-2xl inline-block gap-2 mx-auto py-8">
              <p className="my-auto text-gray-500 dark:text-gray-400">Hecho por</p>
              <a
                href="https://redisen.ar/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-500 dark:text-orange-400 hover:text-orange-600 dark:hover:text-orange-500 transition-colors"
              >
                <img
                  src="/re.svg"
                  alt="Comunidad Rediseñar"
                  className="mx-auto invert dark:invert-0 w-8 h-8"
                />
              </a>
            </div>
          </footer>
        </div>
      </div>

      {/* About Modal with Glassmorphism */}
      {showAboutModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div onClick={e => e.stopPropagation()} className="glass max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl p-6 shadow-xl animate-fade-in">
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Sobre este proyecto
              </h2>
              <button
                onClick={() => setShowAboutModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X size={24} />
              </button>
            </div>

            <div className="prose prose-gray dark:prose-invert max-w-none">
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Hola.
                <br></br>
                Este sitio se actualiza periódicamente con información verificada
                sobre desastres naturales en Argentina y las organizaciones que
                necesitan ayuda. Los datos son recopilados manualmente de
                fuentes oficiales y redes sociales verificadas.
              </p>

              <div className="glass p-6 rounded-lg mb-6">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
                  Sobre mí
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Soy <b>Carlos Octavio Graffi</b>, diseñador de producto (UX)
                  y cordobés. Trabajo en tecnología relacionada al clima y
                  tengo una comunidad donde hablo sobre la intersección entre
                  diseño, clima, sociedad y tecnología:{" "}
                  <a
                    href="https://redisen.ar/"
                    target={"_blank"}
                    className="font-semibold text-orange-500 dark:text-orange-400 underline"
                  >
                    Rediseñar
                  </a>
                  . Creé esta herramienta como una forma de centralizar y
                  facilitar las donaciones a las organizaciones que combaten
                  desastres naturales en Argentina. El proyecto es 100%
                  independiente, sin fines de lucro y no almacena ningún dato
                  más que un número de visitantes únicos.
                </p>

                <div className="mt-8">
                  <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-4">
                    Contacto y redes sociales:
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="mailto:carlos@redisen.ar"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 px-4 py-2 glass text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-700/50 transition-colors"
                    >
                      <Send size={18} />
                      <span>carlos@redisen.ar</span>
                    </a>
                    <a
                      href="https://www.instagram.com/crlsctv/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 px-4 py-2 glass text-pink-600 dark:text-pink-400 rounded-lg hover:bg-pink-50/50 dark:hover:bg-pink-900/20 transition-colors"
                    >
                      <Instagram size={18} />
                      <span>@crlsctv</span>
                    </a>
                    <a
                      href="https://www.instagram.com/redisen.ar/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 px-4 py-2 glass text-pink-600 dark:text-pink-400 rounded-lg hover:bg-pink-50/50 dark:hover:bg-pink-900/20 transition-colors"
                    >
                      <Instagram size={18} />
                      <span>@redisen.ar</span>
                    </a>
                    <a
                      href="https://redisenar.substack.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 px-4 py-2 glass text-orange-600 dark:text-orange-400 rounded-lg hover:bg-orange-50/50 dark:hover:bg-orange-900/20 transition-colors"
                    >
                      <BookOpen size={18} />
                      <span>Blog Rediseñar</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;