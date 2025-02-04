import React, { useState } from 'react';
import { Search, Instagram, Copy, Share2, Flame } from 'lucide-react';
import { Organization, organizations } from '../data/organizations';

interface ToastProps {
  message: string;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, onClose }) => (
  <div className="fixed bottom-4 right-4 bg-gray-800 text-white px-6 py-3 rounded-lg shadow-lg flex items-center justify-between animate-fade-in">
    <span className="text-sm">{message}</span>
    <button onClick={onClose} className="ml-4 text-gray-400 hover:text-white transition-colors">
      &times;
    </button>
  </div>
);

const FireBrigadesApp: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [selectedOrg, setSelectedOrg] = useState<Organization | null>(null);

  const filteredOrgs = organizations.filter(org =>
    org.Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    org.Description.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

  const shareOrg = async (org: Organization) => {
    const shareData = {
      title: org.Name,
      text: `${org.Name} - ${org.Description}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setToastMessage('Error al compartir. Copiá el enlace manualmente.');
          setShowToast(true);
        }
      }
    } else {
      setSelectedOrg(org);
      setShowShareMenu(true);
    }
  };

  const copyOrgInfo = (org: Organization) => {
    const text = `${org.Name}\n${org.Description}\nAlias bancario: ${org.Alias}\n${window.location.href}`;
    copyToClipboard(text);
    setShowShareMenu(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-md p-6 md:p-8 mb-8">
          <div className="relative w-full h-48 md:h-64 mb-6 rounded-xl overflow-hidden">
            <img 
              src="public/portada.jpg" 
              alt="Incendios en la Patagonia" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
            <h1 className="absolute bottom-4 left-4 right-4 text-3xl md:text-4xl font-bold text-white">
              Organizaciones contra Incendios en la Patagonia
            </h1>
          </div>

          <div className="prose max-w-none">
            <div className="bg-orange-50 border-l-4 border-orange-400 p-6 mb-6">
              <h2 className="text-2xl font-semibold text-orange-800 mb-4">Situación Actual</h2>

              <div className="grid grid-cols-2 gap-4 mb-6 text-center">
                <div className="bg-white bg-opacity-70 rounded-lg p-4">
                  <span className="block text-4xl font-bold text-orange-600 mb-1">20.000+</span>
                  <span className="text-sm text-orange-800">hectáreas afectadas</span>
                </div>
                <div className="bg-white bg-opacity-70 rounded-lg p-4">
                  <span className="block text-4xl font-bold text-orange-600 mb-1">4</span>
                  <span className="text-sm text-orange-800">focos activos</span>
                </div>
              </div>

              <p className="text-orange-800 mb-6">
                Al 4 de febrero de 2025, la Patagonia argentina enfrenta una situación crítica 
                debido a múltiples incendios forestales que afectan diversas áreas de la región. 
                Más de 300 brigadistas y personal de apoyo están trabajando arduamente para controlar 
                las llamas y proteger a las comunidades afectadas.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white bg-opacity-50 rounded-lg p-4">
                  <h3 className="font-semibold text-orange-900 mb-2">Parque Nacional Nahuel Huapi</h3>
                  <p className="text-sm text-orange-800 mb-2">
                    <strong>Área afectada:</strong> Más de 11.000 hectáreas
                  </p>
                  <p className="text-sm text-orange-800">
                    El fuego, que comenzó hace más de un mes, continúa avanzando y ha consumido una extensa 
                    superficie del parque. Las condiciones climáticas adversas han dificultado las tareas de contención.
                  </p>
                </div>

                <div className="bg-white bg-opacity-50 rounded-lg p-4">
                  <h3 className="font-semibold text-orange-900 mb-2">Parque Nacional Lanín</h3>
                  <p className="text-sm text-orange-800 mb-2">
                    <strong>Área afectada:</strong> Aproximadamente 2.500 hectáreas
                  </p>
                  <p className="text-sm text-orange-800">
                    El incendio se desarrolla en una zona de difícil acceso. Las fuertes ráfagas de viento 
                    y la baja visibilidad han obstaculizado los esfuerzos para controlar las llamas.
                  </p>
                </div>

                <div className="bg-white bg-opacity-50 rounded-lg p-4">
                  <h3 className="font-semibold text-orange-900 mb-2">El Bolsón</h3>
                  <p className="text-sm text-orange-800 mb-2">
                    <strong>Área afectada:</strong> Más de 2.700 hectáreas
                  </p>
                  <p className="text-sm text-orange-800">
                    Las llamas avanzan sin control, afectando zonas rurales y forestales. Se han reportado 
                    evacuaciones y daños significativos en propiedades.
                  </p>
                </div>

                <div className="bg-white bg-opacity-50 rounded-lg p-4">
                  <h3 className="font-semibold text-orange-900 mb-2">Puerto Madryn</h3>
                  <p className="text-sm text-orange-800">
                    Un nuevo foco de incendio se detectó al norte de Puerto Madryn, avanzando hacia la costa 
                    del Golfo San Matías y la Ruta Nacional N° 3. Las autoridades locales han implementado 
                    cortes preventivos en rutas.
                  </p>
                </div>
              </div>

              <div className="mt-6 text-sm text-orange-700">
                <p className="font-semibold mb-2">Fuentes:</p>
                <ul className="list-none space-y-1">
                  <li>• Página 12 - Informe Nahuel Huapi</li>
                  <li>• Clarín - Situación Parque Lanín</li>
                  <li>• Infobae - Reportes El Bolsón y Puerto Madryn</li>
                </ul>
              </div>
            </div>

            <h2 className="text-xl font-semibold text-gray-800 mb-3">¿Cómo Ayudar?</h2>
            <p className="text-gray-600 mb-4">
              Las organizaciones listadas trabajan activamente en el combate y prevención de incendios en la región. 
              Podés colaborar mediante transferencias bancarias usando los alias proporcionados. Cada donación contribuye a:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <li className="flex items-center space-x-2 text-gray-700">
                <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                <span>Equipamiento y mantenimiento de herramientas</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-700">
                <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                <span>Equipos de protección personal</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-700">
                <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                <span>Gastos de logística y transporte</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-700">
                <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                <span>Capacitación y prevención</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Search Section */}
        <div className="mb-8">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar organizaciones..."
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        {/* Disclaimer */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg mb-12">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="my-1 h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h2 className='text-m font-semibold text-yellow-900'>Importante</h2>
              <p className="text-sm text-yellow-700">
                Esta información es una compilación de lo compartido en redes sociales. Si bien nos esforzamos por enfocarnos en fuentes verificadas, 
                siempre es responsable y recomendable verificar las cuentas de Instagram o sitios oficiales ante cualquier actualización o cambio 
                de información para donar.
              </p>
            </div>
          </div>
        </div>
        {/* Organizations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {filteredOrgs.map((org, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center space-x-2">
                    <Flame className="text-orange-500" size={24} />
                    <h2 className="text-xl font-semibold text-gray-900">{org.Name}</h2>
                  </div>
                  {org.Instagram && (
                    <a
                      href={`https://instagram.com/${org.Instagram.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pink-600 hover:text-pink-700 transition-colors"
                    >
                      <Instagram size={24} />
                    </a>
                  )}
                </div>

                <p className="text-gray-600 mb-6">{org.Description}</p>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-500">Alias Bancario:</span>
                      <span className="font-mono text-sm text-gray-700">{org.Alias}</span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(org.Alias)}
                      className="flex items-center space-x-2 px-3 py-1 bg-white border border-gray-200 rounded-md hover:bg-gray-50 hover:border-gray-300 transition-all focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <Copy size={16} />
                      <span className="text-sm">Copiar</span>
                    </button>
                  </div>

                  <button
                    onClick={() => shareOrg(org)}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
                  >
                    <Share2 size={18} />
                    <span>Compartir</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Verified Information Sources */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <Instagram className="text-pink-600 mr-2" size={28} />
            Fuentes de Información Verificada
          </h2>
          <p className="text-gray-600 mb-6">
            Seguí estas cuentas de Instagram para mantenerte informado con información verificada sobre la situación de los incendios:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                name: "Servicio de Prevención y Lucha Contra Incendios Forestales",
                handle: "elbolsonsplif",
                verified: true
              },
              {
                name: "Amigos de la Patagonia",
                handle: "amigosdelapatagonia",
                verified: true
              },
              {
                name: "El Bolsón trekking",
                handle: "elbolsontrekking",
                verified: true
              },
              {
                name: "Comisión de Auxilio Forestal",
                handle: "caxforestal",
                verified: true
              },
              {
                name: "Circuito Verde",
                handle: "circuito_verde",
                verified: true
              },
              {
                name: "Dafna Naudelman \"La loca del taper\"",
                handle: "lalocadeltaper",
                verified: true
              }
            ].map((source, index) => (
              <a
                key={index}
                href={`https://www.instagram.com/${source.handle}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Instagram className="text-pink-600 mr-3 flex-shrink-0 mt-1" size={20} />
                <div>
                  <h3 className="text-gray-900 font-medium mb-1">{source.name}</h3>
                  <span className="text-pink-600">@{source.handle}</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center py-8">
          <p className="text-gray-600 mb-4">
            Ningún derecho reservado | Podés copiar este proyecto gratuitamente acá | Hecho en Córdoba
          </p>
          <div className="flex justify-center space-x-6 mb-6">
            <a
              href="https://replit.com/@carlosgraffi/PatagoniaFires?v=1"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-700 transition-colors"
            > Ver proyecto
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
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </footer>
      </div>

      {showToast && (
        <Toast 
          message={toastMessage} 
          onClose={() => setShowToast(false)} 
        />
      )}

      {showShareMenu && selectedOrg && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full">
            <h3 className="text-xl font-semibold mb-4">Compartir Organización</h3>

            <div className="space-y-3">
              <button
                onClick={() => copyOrgInfo(selectedOrg)}
                className="w-full py-2 px-4 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                Copiar información
              </button>

              {selectedOrg.Instagram && (
                <a
                  href={`https://instagram.com/${selectedOrg.Instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-2 px-4 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors text-center"
                >
                  Ver en Instagram
                </a>
              )}

              <button
                onClick={() => setShowShareMenu(false)}
                className="w-full py-2 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FireBrigadesApp;