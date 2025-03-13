import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Flame, 
  Copy, 
  Phone, 
  Info, 
  Instagram,
  Share2,  
  BookOpen,
  ArrowUp
} from 'lucide-react';
import { FamilyCard } from './FamilyCard';
import mercadoPagoIcon from "../../public/MP_RGB_HANDSHAKE_pluma-relleno-blanco_hori-izq.svg";

// You can move this to families.ts data file later
interface Family {
  id: string;
  nombre: string;
  historia: string;
  danos: string;
  phone?: string;
  alias?: string;
  image?: string;
}

const families: Family[] = [
  {
    id: '1',
    nombre: 'Familia González',
    historia: 'La familia González perdió su hogar de 30 años en el incendio. Son una familia de artesanos locales que mantenían un pequeño taller en su casa donde producían artesanías en madera y cuero.',
    danos: 'Pérdida total de vivienda, taller de artesanías y herramientas de trabajo. Material e insumos para los próximos 6 meses de trabajo.',
    phone: '+54 9 11 1234-5678',
    alias: 'familia.gonzalez.lago',
    image: '/family-placeholder.jpg'
  },
  {
    id: '2',
    nombre: 'Familia Rodríguez',
    historia: 'Los Rodríguez son una familia de cinco integrantes que vivían en las afueras de El Bolsón. Su casa quedó completamente destruida por el incendio, incluyendo el huerto familiar del que obtenían gran parte de su sustento.',
    danos: 'Pérdida total de vivienda, huerto familiar, herramientas agrícolas y enseres domésticos.',
    phone: '+54 9 11 2345-6789',
    alias: 'ayuda.rodriguez.bolson',
    image: '/family-placeholder.jpg'
  },
  {
    id: '3',
    nombre: 'Familia Martínez',
    historia: 'La familia Martínez llevaba tres generaciones viviendo en su casa en Mallín Ahogado. El abuelo construyó la vivienda con sus propias manos en 1970. Lograron evacuar con lo puesto pero perdieron todo lo material.',
    danos: 'Vivienda destruida por completo, vehículo familiar, maquinaria agrícola y animales de granja.',
    alias: 'martinez.reconstruccion',
    image: '/family-placeholder.jpg'
  },
  {
    id: '4',
    nombre: 'Familia Sánchez',
    historia: 'Los Sánchez son una pareja de jubilados que perdieron su hogar y taller de cerámica. Durante más de 40 años han creado piezas únicas que representan la cultura local, y ahora han perdido su fuente de ingresos.',
    danos: 'Pérdida total de vivienda, taller de cerámica, horno especializado, stock de productos terminados e insumos.',
    phone: '+54 9 11 5678-9012',
    alias: 'ceramica.sanchez.ayuda',
    image: '/family-placeholder.jpg'
  }
];

interface ToastProps {
  message: string;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, onClose }) => (
  <div className="fixed bottom-20 right-4 bg-gray-800 text-white px-6 py-3 rounded-lg shadow-lg flex items-center justify-between animate-fade-in">
    <span className="text-sm">{message}</span>
    <button
      onClick={onClose}
      className="ml-4 text-gray-400 hover:text-white transition-colors"
    >
      &times;
    </button>
  </div>
);

const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 p-3 rounded-full bg-orange-500 text-white shadow-lg transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <ArrowUp size={24} />
    </button>
  );
};

export const FamiliesPage: React.FC = () => {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToastMessage('¡Alias copiado al portapapeles!');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (err) {
      setToastMessage('Error al copiar el alias');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  const handleMPTransfer = (alias: string) => {
    // Copy alias to clipboard
    copyToClipboard(alias);

    // Initial toast state
    setToastMessage('¡Alias copiado al portapapeles! Redirigiendo a MercadoPago en 3...');
    setShowToast(true);
    setCountdown(3);

    // Use a single timeout instead of interval
    setTimeout(() => {
      // Simple app opening without transfer parameters
      const mpDeepLink = 'mercadopago://home';
      const webFallback = 'https://www.mercadopago.com.ar/';

      // Try to open the app
      window.location.href = mpDeepLink;

      // Fallback to web after a short delay if app doesn't open
      setTimeout(() => {
        if (document.hasFocus()) {
          window.location.href = webFallback;
        }
      }, 2000);

      // Clear toast
      setShowToast(false);
      setCountdown(null);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Top Bar - Fixed at the Top */}
      <div className="bg-orange-600/85 backdrop-blur-sm text-white py-4 px-4 fixed w-full top-0 z-[100] shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex flex-row items-center gap-2">
            <span className="flex text-md content-stretch md:text-base font-bold">
              <Link to="/" className="hover:text-orange-200">AyudaPatagonia.ar</Link>
            </span>
            <button
              onClick={() => setShowAboutModal(true)}
              className="flex flex-row gap-1 text-white hover:text-orange-200 transition-colors"
            >
              <Info size={16} />
              <p className="text-xs">+ info</p>
            </button>
          </div>
          <div className="flex flex-col sm:block items-end">
            <span className="text-xs text-orange-100 text-right">
              Actualizado:
              <br />
              17/02/2025 15:28 hs
            </span>
            <span className="text-xs text-orange-200 text-right">
              v{window.APP_VERSION}
            </span>
          </div>
        </div>
      </div>

      <div className="pt-24 mt-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Familias Afectadas por los Incendios
            </h1>
            <p className="text-gray-600 mb-6">
              Las siguientes familias perdieron sus hogares y pertenencias en los incendios. 
              Podés ayudarlas mediante transferencias bancarias usando los alias proporcionados 
              o contactándolas directamente.
            </p>
          </div>

          {/* Disclaimer Banner */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg mb-8">
            <div className="flex items-center space-x-2">
              <svg
                className="h-5 w-5 text-yellow-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="font-semibold text-yellow-900">Importante</span>
            </div>
            <p className="mt-3 text-yellow-700">
              La información de estas familias ha sido verificada. Sin embargo, te recomendamos confirmar los datos
              de contacto y transferencia antes de realizar cualquier donación. Cada contribución ayuda directamente
              a estas personas a reconstruir sus vidas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {families.map((family) => (
              <FamilyCard 
                key={family.id}
                nombre={family.nombre}
                historia={family.historia}
                danos={family.danos}
                phone={family.phone}
                alias={family.alias}
                image={family.image}
                onCopyToClipboard={copyToClipboard}
                onMPTransfer={handleMPTransfer}
              />
            ))}
          </div>

          {/* How To Help Banner */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">¿Cómo puedo ayudar más?</h2>
            <p className="text-gray-600 mb-6">
              Además de las donaciones a las familias afectadas, podés:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-800 mb-2">Colaborar con campañas</h3>
                <p className="text-blue-700 text-sm mb-3">
                  Podés encontrar más campañas nacionales de donacion como las de 
                  AceptAR, Fundación Sí y Tatuajes Por La Patagonia.
                </p>
                <Link 
                  to="/"
                  className="inline-block py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  Ver Campañas
                </Link>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-green-800 mb-2">Colaborar con organizaciones</h3>
                <p className="text-green-700 text-sm mb-3">
Doná a organizaciones verificadas que se encargan de recaudar y distribuir los fondos desde el lugar, tanto a familias como a brigadistas.
                </p>
                <Link 
                  to="/"
                  className="inline-block py-2 px-4 bg-green-500 text-white rounded-lg hover:bg-green-600"
                >
                  Ver organizaciones
                </Link>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="text-center py-8">
            <p className="text-gray-600 mb-4">
              Ningún derecho reservado | Hecho en Córdoba
            </p>
            <div className="flex justify-center space-x-6 mb-6">
              <a
                href="https://replit.com/@carlosgraffi/PatagoniaFires?v=1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                {" "}
                Ver proyecto
              </a>
            </div>
            <div className="flex justify-center space-x-6">
              <a
                href="https://www.instagram.com/crlsctv/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-600 hover:text-pink-700 transition-colors"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/carlosgraffi/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-700 transition-colors"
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
              <p className="my-auto">Hecho por</p>
              <a
                href="https://redisen.ar/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-700 transition-colors"
              >
                <img
                  src="/re.svg"
                  alt="Comunidad Rediseñar"
                  className="mx-auto invert w-8 h-8"
                />
              </a>
            </div>
          </footer>
        </div>
      </div>

      {showToast && (
        <Toast message={toastMessage} onClose={() => setShowToast(false)} />
      )}

      {showAboutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white mt-[25vh] mb-12 rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-2xl font-semibold text-gray-900">
                Sobre este proyecto
              </h2>
              <button
                onClick={() => setShowAboutModal(false)}
                className="text-gray-400 hover:text-gray-600 text-xl"
              >
                ×
              </button>
            </div>

            <div className="prose max-w-none">
              <p className="text-gray-600 mb-4">
                Hola.
                <br></br>
                Sé que no es fácil confiar en un alias compartido a través de
                historias de Instagram. Por eso quiero dejar esta aclaración
                para que al menos sepas que detrás de este proyecto hay una
                persona con nombre y apellido, no un desconocido.
                <br></br>
                Este sitio se actualiza diariamente con información verificada
                sobre los incendios en la Patagonia y las organizaciones que
                necesitan ayuda. Los datos son recopilados manualmente de
                fuentes oficiales y redes sociales verificadas.
              </p>

              <div className="bg-gray-50 p-6 rounded-lg mb-2">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Sobre mí
                </h3>
                <p className="text-gray-600">
                  Soy <b>Carlos Octavio Graffi</b>, diseñador de producto (UX)
                  y cordobés. Trabajo en tecnología relacionada al clima y
                  tengo una comunidad donde hablo sobre la intersección entre
                  diseño, clima, sociedad y tecnología:{" "}
                  <a
                    href="https://redisen.ar/"
                    target={"_blank"}
                    className="font-semibold text-orange-600 underline"
                  >
                    Rediseñar
                  </a>
                  . Creé esta herramienta como una forma de centralizar y
                  facilitar las donaciones a las organizaciones que combaten
                  los incendios en la Patagonia. El proyecto es 100%
                  independiente, sin fines de lucro y no almacena ningún dato
                  más que un número de visitantes únicos.
                </p>

                <div className="mt-6">
                  <h4 className="font-medium text-gray-800 mb-3">
                    Contacto y redes sociales:
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="https://www.instagram.com/crlsctv/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 px-4 py-2 bg-pink-100 text-pink-600 rounded-lg hover:bg-pink-200 transition-colors"
                    >
                      <Instagram size={18} />
                      <span>@crlsctv</span>
                    </a>
                    <a
                      href="https://www.instagram.com/redisen.ar/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 px-4 py-2 bg-pink-100 text-pink-600 rounded-lg hover:bg-pink-200 transition-colors"
                    >
                      <Instagram size={18} />
                      <span>@redisen.ar</span>
                    </a>
                    <a
                      href="https://redisenar.substack.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 px-4 py-2 bg-orange-100 text-orange-600 rounded-lg hover:bg-orange-200 transition-colors"
                    >
                      <BookOpen size={18} />
                      <span>Blog Rediseñar</span>
                    </a>
                    <a
                      href="https://www.linkedin.com/in/carlosgraffi/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                    >
                      <svg
                        className="h-4 w-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <ScrollToTop />
    </div>
  );
};