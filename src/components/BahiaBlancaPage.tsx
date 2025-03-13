import React, { useState } from "react";
import {
  Search,
  Instagram,
  Copy,
  Share2,
  Droplet,
  Info,
  ChevronDown,
  ChevronUp,
  Home,
  X,
  Menu
} from "lucide-react";
import mercadoPagoIcon from "../../public/MP_RGB_HANDSHAKE_pluma-relleno-blanco_hori-izq.svg";
import { Link } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";
import { bahiaBlancaOrganizations } from "../data/bahiaBlancaOrganizations";
import ThemeToggle from "./ThemeToggle";

interface ToastProps {
  message: string;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, onClose }) => (
  <div className="fixed bottom-20 right-4 glass text-gray-900 dark:text-white px-6 py-3 rounded-lg shadow-lg flex items-center justify-between animate-fade-in">
    <span className="text-sm">{message}</span>
    <button
      onClick={onClose}
      className="ml-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
    >
      &times;
    </button>
  </div>
);

const BahiaBlancaPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredOrgs = bahiaBlancaOrganizations.filter(
    (org) =>
      org.Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.Description.toLowerCase().includes(searchTerm.toLowerCase())
  ).sort((a, b) => {
    if (a.critical && !b.critical) return -1;
    if (!a.critical && b.critical) return 1;
    return 0;
  });

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToastMessage("¡Alias copiado al portapapeles!");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (err) {
      setToastMessage("Error al copiar el alias");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  const handleMPTransfer = (alias: string) => {
    // Copy alias to clipboard
    copyToClipboard(alias);

    // Initial toast state
    setToastMessage("¡Alias copiado al portapapeles! Redirigiendo a MercadoPago en 3...");
    setShowToast(true);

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
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Top Bar with Glassmorphism */}
      <div className="glass fixed w-full top-0 z-[100] shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center py-3 px-4">
          <div className="flex items-center gap-2">
            <Link to="/" className="text-gray-800 dark:text-gray-200 hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
              <Home size={20} />
            </Link>
            <span className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
              Bahía Blanca
            </span>
            <button
              onClick={() => setShowAboutModal(true)}
              className="ml-2 flex flex-row gap-1 text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            >
              <Info size={16} />
              <span className="text-xs hidden sm:inline">+ info</span>
            </button>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/"
              className="text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            >
              Volver al inicio
            </Link>
            <ThemeToggle />
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-full glass text-gray-800 dark:text-gray-200"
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
            <Link
              to="/"
              className="py-3 px-4 rounded-lg glass text-gray-900 dark:text-white flex items-center gap-2"
              onClick={() => setMenuOpen(false)}
            >
              <Home size={18} />
              Volver al inicio
            </Link>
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
          </div>
        </div>
      )}

      <div className="pt-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="mb-8">
            {/* Hero Banner with Glassmorphism */}
            <div className="relative w-full h-48 md:h-64 mb-6 mt-6 rounded-xl overflow-hidden bg-blue-500 dark:bg-blue-600">
              <div className="absolute inset-0 glass flex flex-col justify-end p-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
                  ¿Cómo ayudar a las personas afectadas por las inundaciones en Bahía Blanca?
                </h1>
              </div>
            </div>

            <div className="prose prose-gray dark:prose-invert max-w-none">
              {/* Situación Actual */}
              <h2 className="text-2xl font-semibold my-8 text-gray-900 dark:text-white mb-4">
                Situación Actual
              </h2>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-center">
                <div className="glass-card p-8 flex flex-col items-center">
                  <span className="block text-3xl xs:text-sm sm:text-4xl md:text-5xl font-bold text-blue-500 dark:text-blue-400 mb-2">
                    500+
                  </span>
                  <span className="text-xs sm:text-sm md:text-base text-gray-700 dark:text-gray-300">
                    familias evacuadas
                  </span>
                </div>
                <div className="glass-card p-8 flex flex-col items-center">
                  <span className="block text-3xl sm:text-4xl md:text-5xl font-bold text-blue-500 dark:text-blue-400 mb-2">
                    300mm
                  </span>
                  <span className="text-xs sm:text-sm md:text-base text-gray-700 dark:text-gray-300">
                    de lluvia en 72 horas
                  </span>
                </div>
              </div>

              {/* Affected Areas */}
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
                Zonas Afectadas
              </h3>

              <div className="glass p-4 mb-6 rounded-lg">
                <p className="text-gray-800 dark:text-gray-200">
                  Las inundaciones han afectado principalmente a los barrios de Bahía Blanca: Villa Rosas, Villa Mitre, Noroeste, Villa Delfina, y zonas aledañas. Las familias han perdido sus pertenencias y muchas viviendas han sufrido daños estructurales. Se necesita ayuda urgente para provisión de alimentos, agua potable, ropa, colchones y artículos de higiene.
                </p>
              </div>
            </div>
          </div>

          {/* Disclaimer (Collapsible) */}
          <div className="glass border-l-4 border-yellow-400 dark:border-yellow-600 p-4 rounded-lg mb-6">
            <button
              onClick={() => setIsDisclaimerOpen(!isDisclaimerOpen)}
              className="flex justify-between items-center w-full text-yellow-900 dark:text-yellow-300 font-semibold text-lg focus:outline-none"
            >
              <div className="flex items-center space-x-2">
                <svg
                  className="h-5 w-5 text-yellow-400 dark:text-yellow-300"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Importante</span>
              </div>
              {isDisclaimerOpen ? (
                <ChevronUp size={20} className="text-yellow-700 dark:text-yellow-300" />
              ) : (
                <ChevronDown size={20} className="text-yellow-700 dark:text-yellow-300" />
              )}
            </button>

            {/* Collapsible Content */}
            <div
              className={`transition-max-height duration-300 ease-in-out overflow-hidden ${
                isDisclaimerOpen ? "max-h-96 mt-3" : "max-h-0"
              }`}
            >
              <p className="text-m text-yellow-800 dark:text-yellow-200">
                Este sitio es una compilación de contenido compartido en redes
                sociales. Fue desarrollado de manera 100% independiente, con
                fines filantrópicos y de difusión,{" "}
                <u>
                  pero no guarda ninguna relación con las asociaciones
                  mencionadas.
                </u>{" "}
                Si bien todo lo aquí recolectado corresponde a fuentes
                verificadas, siempre es{" "}
                <b>responsable y recomendable verificar</b> las cuentas de
                Instagram o sitios oficiales ante una eventual actualización o
                cambio de información para donar. <br />
                <br />
                <b>
                  Si conocés o querés agregar una organización a esta lista, por
                  favor, completá{" "}
                  <u>
                    <a
                      className="text-blue-500 dark:text-blue-400"
                      href="https://forms.gle/ffzTwSvdSkM4HKYd9"
                    >
                      este formulario
                    </a>
                  </u>{" "}
                  y lo cargaremos lo antes posible, una vez verificada su
                  identidad y validez.
                </b>
              </p>
            </div>
          </div>

          {/* Search Section */}
          <div className="mt-8 mb-6">
            <div className="relative max-w-2xl mx-auto">
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Buscar organizaciones en Bahía Blanca..."
                  className="w-full pl-12 pr-4 py-3 glass rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900 transition-colors"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Organizations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {filteredOrgs.map((org, index) => (
              <div
                key={index}
                className="glass-card"
              >
                <div className="p-6 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    {/* Left side - Organization name and main icon */}
                    <div className="flex items-start space-x-2">
                      <Droplet
                        className="text-blue-500 dark:text-blue-400 mt-1"
                        size={24}
                      />
                      <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {org.Name}
                      </h2>
                    </div>

                    {/* Right side - Critical tag and Instagram icon */}
                    <div className="flex items-center space-x-2">
                      {org.critical && (
                        <div className="flex items-center glass bg-blue-500/10 px-2 py-1 rounded-md">
                          <span className="text-blue-700 dark:text-blue-300 text-sm font-medium">
                            Urgente
                          </span>
                        </div>
                      )}
                      {org.Instagram && (
                        <a
                          href={`https://instagram.com/${org.Instagram.replace("@", "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-pink-600 dark:text-pink-400 hover:text-pink-700 dark:hover:text-pink-300 transition-colors"
                        >
                          <Instagram size={24} />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="flex-grow">
                    <p className="text-gray-600 dark:text-gray-300 mb-6">{org.Description}</p>
                    <div className="flex flex-col items-center justify-between p-3 glass rounded-lg">
                      <div className="flex flex-col">
                        <div className="flex items-center space-x-2">
                          <span className="text-md text-gray-500 dark:text-gray-400">
                            Alias Bancario:
                          </span>
                          <span className="font-mono text-md text-gray-700 dark:text-gray-300">
                            {org.Alias}
                          </span>
                        </div>
                        {org.Titular && (
                          <span className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Titular: {org.Titular}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col mt-4 mb-2 items-center space-x-2">
                        <button
                          onClick={() => copyToClipboard(org.Alias)}
                          className="flex items-center justify-center space-x-2 p-4 w-[12rem] glass rounded-md hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-all focus:outline-none focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-700"
                        >
                          <Copy size={16} className="text-gray-700 dark:text-gray-300" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">Copiar</span>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 space-y-4">
                    <div className="flex justify-left gap-2">
                      <Info className="w-4 h-4 my-auto text-gray-400 dark:text-gray-500"></Info>
                      <p className="flex align-center justify-center text-gray-400 dark:text-gray-500 text-md">
                        Se copiará el alias al portapapeles
                      </p>
                    </div>
                    <button
                      onClick={() => handleMPTransfer(org.Alias)}
                      className="w-full flex items-center justify-center space-x-2 px-4 py-2 h-[60px] bg-[#009EE3] text-white rounded-lg hover:bg-[#007eb5] transition-colors focus:outline-none focus:ring-2 focus:ring-[#009EE3] focus:ring-offset-2 dark:focus:ring-offset-gray-900"
                    >
                      <span className="font-medium">Transferir con</span>
                      <img
                        src={mercadoPagoIcon}
                        alt="Mercado Pago"
                        className="h-[48px] w-[98px] object-cover"
                      />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Information Channels Section */}
          <div className="glass-card p-6 mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-top">
              <Instagram className="text-pink-600 dark:text-pink-400 mr-2 mt-[2px]" size={28} />
              Fuentes de información verificadas
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Para mantenerte informado sobre la situación actual de las inundaciones en Bahía Blanca, seguí estas cuentas verificadas:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  name: "Municipalidad de Bahía Blanca",
                  handle: "munibb",
                  verified: true,
                },
                {
                  name: "Defensa Civil Bahía Blanca",
                  handle: "defensacivilbb",
                  verified: true,
                },
                {
                  name: "Cruz Roja Argentina",
                  handle: "cruzrojaargentina",
                  verified: true,
                },
                {
                  name: "Emergencias Bahía Blanca",
                  handle: "emergenciasbb",
                  verified: true,
                }
              ].map((source, index) => (
                <a
                  key={index}
                  href={`https://www.instagram.com/${source.handle}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start p-4 glass rounded-lg hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <Instagram
                    className="text-pink-600 dark:text-pink-400 mr-3 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <div>
                    <h3 className="text-gray-900 dark:text-gray-100 font-medium mb-1">
                      {source.name}
                    </h3>
                    <span className="text-pink-600 dark:text-pink-400">@{source.handle}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Footer */}
          <footer className="text-center py-8 border-t border-gray-200 dark:border-gray-800">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Ningún derecho reservado | Hecho en Córdoba
            </p>
            <div className="flex justify-center space-x-6 mb-6">
              <Link
                to="/"
                className="text-blue-500 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
              >
                Volver a la página principal
              </Link>
            </div>
            <div className="flex justify-center space-x-6">
              <a
                href="https://www.instagram.com/crlsctv/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/carlosgraffi/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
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
                className="text-blue-500 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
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

      {showToast && (
        <Toast message={toastMessage} onClose={() => setShowToast(false)} />
      )}

      {/* About Modal with Glassmorphism */}
      {showAboutModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="glass max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-xl p-6 shadow-xl animate-fade-in">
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
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Hola. 
                <br />
                Este sitio se actualiza periódicamente con información verificada
                sobre las inundaciones en Bahía Blanca y las organizaciones que
                necesitan ayuda. Los datos son recopilados manualmente de
                fuentes oficiales y redes sociales verificadas.
              </p>

              <div className="glass p-6 rounded-lg mb-2">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                  Sobre mí
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Soy <b>Carlos Octavio Graffi</b>, diseñador de producto (UX)
                  y cordobés. Trabajo en tecnología relacionada al clima y
                  tengo una comunidad donde hablo sobre la intersección entre
                  diseño, clima, sociedad y tecnología:{" "}
                  <a
                    href="https://redisen.ar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue-500 dark:text-blue-400 underline"
                  >
                    Rediseñar
                  </a>
                  . Creé esta herramienta como una forma de centralizar y
                  facilitar las donaciones a las organizaciones que ayudan a las
                  personas afectadas por desastres naturales.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <ScrollToTop />
    </div>
  );
};

export default BahiaBlancaPage;