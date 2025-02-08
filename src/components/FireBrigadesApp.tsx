import React, { useState, useEffect } from 'react';
import { Search, Instagram, Copy, Share2, Flame, Info, ChevronDown, ChevronUp, Shuffle } from 'lucide-react';
import { Organization, organizations } from '../data/organizations';
import mercadoPagoIcon from "../../public/MP_RGB_HANDSHAKE_pluma-relleno-blanco_hori-izq.svg";
import { db } from '../firebase';
import { doc, updateDoc, increment, getDoc, onSnapshot, setDoc } from 'firebase/firestore';
import FirmsMap from './FirmsMap';

// Add these interfaces
interface OrgStats {
  copyClicks: number;
  transferClicks: number;
  lastUpdated: string | null;
}

interface ToastProps {
  message: string;
  onClose: () => void;
}

declare global {
  interface Window {
    APP_VERSION: string;
  }
}

const Toast: React.FC<ToastProps> = ({ message, onClose }) => (
  <div className="fixed bottom-4 right-4 bg-gray-800 text-white px-6 py-3 rounded-lg shadow-lg flex items-center justify-between animate-fade-in">
    <span className="text-sm">{message}</span>
    <button onClick={onClose} className="ml-4 text-gray-400 hover:text-white transition-colors">
      &times;
    </button>
  </div>
);

// After Toast component
interface StatsDisplayProps {
  orgAlias: string;
}

const StatsDisplay: React.FC<StatsDisplayProps> = ({ orgAlias }) => {
  const [stats, setStats] = useState<OrgStats>({
    copyClicks: 0,
    transferClicks: 0,
    lastUpdated: null
  });

  useEffect(() => {
    const docRef = doc(db, 'orgStats', orgAlias);
    const unsubscribe = onSnapshot(docRef, (doc) => {
      if (doc.exists()) {
        setStats(doc.data() as OrgStats);
      }
    });

    return () => unsubscribe();
  }, [orgAlias]);

  return (
    <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
      <div className="flex items-center space-x-1">
        <Copy size={14} />
        <span>{stats.copyClicks}</span>
      </div>
      <div className="flex items-center space-x-1">
        <Share2 size={14} />
        <span>{stats.transferClicks}</span>
      </div>
    </div>
  );
};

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

  const getOrgStats = async (orgAlias: string): Promise<OrgStats> => {
    const docRef = doc(db, 'orgStats', orgAlias);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return {
        copyClicks: 0,
        transferClicks: 0,
        lastUpdated: new Date().toISOString()
      };
    }

    return docSnap.data() as OrgStats;
  };

  const updateOrgStats = async (orgAlias: string, action: 'copy' | 'transfer') => {
    const docRef = doc(db, 'orgStats', orgAlias);
    await updateDoc(docRef, {
      [`${action}Clicks`]: increment(1),
      lastUpdated: new Date().toISOString()
    }).catch(() => {
      // If document doesn't exist, create it
      return setDoc(docRef, {
        copyClicks: action === 'copy' ? 1 : 0,
        transferClicks: action === 'transfer' ? 1 : 0,
        lastUpdated: new Date().toISOString()
      });
    });
  };
  
  const [countdown, setCountdown] = useState<number | null>(null);

      const copyToClipboard2 = async (text: string) => {
        try {
          await navigator.clipboard.writeText(text);
          updateOrgStats(text, 'copy');  // Add this line
          setToastMessage('¡Alias copiado al portapapeles!');
          setShowToast(true);
          setTimeout(() => setShowToast(false), 3000);
        } catch (err) {
      setToastMessage('Error al copiar el alias');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  const [showRandomOrgModal, setShowRandomOrgModal] = useState(false);
  const [randomOrg, setRandomOrg] = useState<Organization | null>(null);
  
  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);

      // Inicia el countdown
      let timeLeft = 3; // 3 segundos
      setCountdown(timeLeft);
      setToastMessage(`¡Alias copiado al portapapeles! Redirigiendo a MercadoPago en ${timeLeft}...`);
      setShowToast(true);

      const countdownInterval = setInterval(() => {
        timeLeft -= 1;
        if (timeLeft > 0) {
          setCountdown(timeLeft);
          setToastMessage(`¡Alias copiado al portapapeles! Redirigiendo a MercadoPago en ${timeLeft}...`);
        } else {
          clearInterval(countdownInterval);
          setShowToast(false);
          setCountdown(null);
        }
      }, 1000); // Actualiza cada 1 segundo
    } catch (err) {
      setToastMessage('Error al copiar el alias');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  const handleMPTransfer = (alias: string) => {
    updateOrgStats(alias, 'transfer'); 
    // Copy alias to clipboard
    copyToClipboard(alias);

    // Show toast with countdown
    let timeLeft = 3; // 3 seconds
    setCountdown(timeLeft);
    setToastMessage(`¡Alias copiado al portapapeles! Redirigiendo a MercadoPago en ${timeLeft}...`);
    setShowToast(true);

    const countdownInterval = setInterval(() => {
      timeLeft -= 1;
      if (timeLeft > 0) {
        setCountdown(timeLeft);
        setToastMessage(`¡Alias copiado al portapapeles! Redirigiendo a MercadoPago en ${timeLeft}...`);
      } else {
        clearInterval(countdownInterval);
        setCountdown(null);

        // Open MercadoPago app with deep link after countdown
        const mpDeepLink = `mercadopago://transfer?alias=${encodeURIComponent(alias)}`;
        const fallbackURL = 'https://www.mercadopago.com.ar/money-out/transfer/new-account';

        // Redirect to the deep link or fallback URL
        window.location.href = mpDeepLink;

        // As a backup, fallback to the web if the app doesn't open
        setTimeout(() => {
          window.open(fallbackURL, '_blank');
        }, 1000); // Add slight delay for fallback
      }
    }, 1000);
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
  
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const selectRandomOrg = () => {
    const randomIndex = Math.floor(Math.random() * organizations.length);
    setRandomOrg(organizations[randomIndex]);
    setShowRandomOrgModal(true);
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Top Bar - Fixed at the Top */}
      <div className="bg-orange-500 text-white py-4 px-4 fixed w-full top-0 z-[100] shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span className="text-md md:text-base font-bold">
            ayudapatagonia.ar
          </span>
          <div className="flex flex-col sm:block items-end">
            <span className="text-xs text-orange-100 text-right">
              Actualizado:<br />08/02/2025 20:44 hs
            </span>
            <span className="text-xs text-orange-200 text-right">
              v{window.APP_VERSION}
            </span>
          </div>
        </div>
      </div>

      {/* Ensuring the Page Content Does Not Go Under the Top Bar */}
      <div className="pt-16">
        {/* Your page content goes here */}
      </div>
      <div className="pt-16">
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-md p-6 md:p-8 mb-8">
          {/* 🔥 Banner with Background Image */}
          <div className="relative w-full h-48 md:h-64 mb-6 rounded-xl overflow-hidden shadow-md">
            <img 
              src="public/portada.jpg" 
              alt="Incendios en la Patagonia" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
            <h1 className="absolute bottom-6 left-6 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">
              ¿Cómo ayudar a <br />
              las organizaciones <br />
              que combaten los incendios?
            </h1>
          </div>

          <div className="prose max-w-none">
            {/* 🔥 Situación Actual */}
            <div className="bg-orange-50 border-l-4 border-orange-400 p-6 mb-6 rounded-lg shadow-sm">
              <h2 className="text-2xl font-semibold text-orange-800 mb-4">
                Situación Actual
              </h2>

              {/* 🗺️ NASA FIRMS Fire Map */}
              <div className="rounded-lg overflow-hidden shadow-lg border border-gray-300 mb-6">
                <FirmsMap />
              </div>

              {/* 📊 Quick Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-center">
                <div className="bg-white bg-opacity-70 rounded-lg p-4 shadow-md flex flex-col items-center">
                  <span className="block text-3xl sm:text-4xl md:text-5xl font-bold text-orange-600 mb-2">
                    25.000+
                  </span>
                  <span className="text-xs sm:text-sm md:text-base text-orange-800">
                    hectáreas afectadas
                  </span>
                </div>
                <div className="bg-white bg-opacity-70 rounded-lg p-4 shadow-md flex flex-col items-center">
                  <span className="block text-3xl sm:text-4xl md:text-5xl font-bold text-orange-600 mb-2">
                    5
                  </span>
                  <span className="text-xs sm:text-sm md:text-base text-orange-800">
                    focos activos
                  </span>
                </div>
              </div>

              {/* 🏕️ Active Fire Locations */}
              <h3 className="text-xl font-semibold text-orange-700 mb-4">
                Focos Activos
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {[
                  { location: "Parque Nacional Nahuel Huapi", area: "10,800+" },
                  { location: "San Martín de Los Andes", area: "5,000+" },
                  { location: "El Bolsón (Mallín Ahogado)", area: "3,000+" },
                  { location: "Epuyén", area: "3,500+" },
                  { location: "Parque Nacional Lanín (Valle Magdalena)", area: "4,000+" },
                ].map((fire, index) => (
                  <div key={index} className="bg-white shadow-sm p-4 rounded-lg flex items-center">
                    <span className="text-orange-500">
                      <Flame size={24} />
                    </span>
                    <div className="ml-3">
                      <p className="text-orange-800 font-semibold">{fire.location}</p>
                      <p className="text-orange-600 text-sm">{fire.area} hectáreas afectadas</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 💰 Cómo Ayudar */}
            <h2 className="text-xl font-semibold text-gray-800 mb-3">¿Cómo Ayudar?</h2>
            <p className="text-gray-600 mb-4">
              Las organizaciones listadas trabajan activamente en el combate y prevención de incendios en la región. 
              Podés colaborar mediante transferencias bancarias usando los alias proporcionados. Cada donación contribuye a:
            </p>

            {/* 🏗️ Donation Categories */}
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {[
                "Equipamiento y mantenimiento de herramientas",
                "Equipos de protección personal",
                "Gastos de logística y transporte",
                "Capacitación y prevención",
              ].map((item, index) => (
                <li key={index} className="flex items-center space-x-2 text-gray-700 bg-gray-100 p-3 rounded-lg shadow-sm">
                  <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer (Collapsible) */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg mb-6">
          <button
            onClick={() => setIsDisclaimerOpen(!isDisclaimerOpen)}
            className="flex justify-between items-center w-full text-yellow-900 font-semibold text-lg focus:outline-none"
          >
            <div className="flex items-center space-x-2">
              <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <span>Importante</span>
            </div>
            {isDisclaimerOpen ? <ChevronUp size={20} className="text-yellow-700" /> : <ChevronDown size={20} className="text-yellow-700" />}
          </button>

          {/* Collapsible Content */}
          <div
            className={`transition-max-height duration-300 ease-in-out overflow-hidden ${
              isDisclaimerOpen ? "max-h-96 mt-3" : "max-h-0"
            }`}
          >
            <p className="text-m text-yellow-700">
              Este sitio es una compilación de contenido compartido en redes sociales. Fue desarrollado de manera 100% independiente, con fines filantrópicos y de difusión, <u>pero no guarda ninguna relación con las asociaciones mencionadas.</u> Si bien todo lo aquí recolectado corresponde a fuentes verificadas, 
              siempre es <b>responsable y recomendable verificar</b> las cuentas de Instagram o sitios oficiales ante una eventual actualización o cambio de información para donar. <br /><br />
              <b>Si conocés o querés agregar una organización a esta lista, por favor, completá <u><a className='text-orange-500' href="https://forms.gle/ffzTwSvdSkM4HKYd9">este formulario</a></u> y lo cargaremos lo antes posible, una vez verificada su identidad y validez.</b>
            </p>
          </div>
        </div>

        {/* Search Section */}
        <div className="mb-8">
          <div className="relative max-w-2xl mx-auto">
            <div className="relative w-full">
            <Search className="absolute left-4 top-6 transform -translate-y-2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar organizaciones..."
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
              <div className='flex justify-center gap-2 mt-4'>
                <p className='flex align-center justify-center text-gray-400 text-md'>¿No te podés decidir?</p>
                </div>
              <button
                onClick={selectRandomOrg}
                className="w-full py-3 my-4 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 flex items-center justify-center space-x-2"
              >
                <Shuffle size={16} />
                <span className="text-md font-semibold">Elegir una organización al azar</span>
              </button>
            </div>
          </div>
        </div>
        {showRandomOrgModal && randomOrg && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-6 max-w-lg w-full">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-2">
                  <Flame className="text-orange-500" size={24} />
                  <h2 className="text-xl font-semibold text-gray-900">{randomOrg.Name}</h2>
                </div>
                <button 
                  onClick={() => setShowRandomOrgModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <p className="text-gray-600 mb-6">{randomOrg.Description}</p>

              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Alias Bancario:</p>
                    <p className="font-mono text-gray-700">{randomOrg.Alias}</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard2(randomOrg.Alias)}
                    className="flex items-center space-x-2 px-3 py-1 bg-white border border-gray-200 rounded-md hover:bg-gray-50"
                  >
                    <Copy size={16} />
                    <span className="text-sm">Copiar</span>
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => handleMPTransfer(randomOrg.Alias)}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-2 h-[60px] bg-[#009EE3] text-white rounded-lg hover:bg-[#007eb5]"
                >
                  <span className="font-medium">Transferir con</span>
                  <img 
                    src={mercadoPagoIcon} 
                    alt="Mercado Pago" 
                    className="h-[48px] w-[98px] object-cover"
                  />
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={selectRandomOrg}
                    className="py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                  >
                    Elegir otra
                  </button>
                  <button
                    onClick={() => setShowRandomOrgModal(false)}
                    className="py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Organizations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {filteredOrgs.map((org, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="p-6 flex flex-col h-full">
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
                <div className="flex-grow">
                  <p className="text-gray-600 mb-6">{org.Description}</p>
                  <div className="flex flex-col items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex flex-col">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500">Alias Bancario:</span>
                        <span className="font-mono text-sm text-gray-700">{org.Alias}</span>
                        <StatsDisplay orgAlias={org.Alias} />
                      </div>
                      {org.Titular && (
                        <span className="text-sm text-gray-500 mt-1">
                          Titular: {org.Titular}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-col mt-4 mb-2 items-center space-x-2">
                      <button
                        onClick={() => copyToClipboard2(org.Alias)}
                        className="flex items-center justify-center space-x-2 p-4 w-[18rem] bg-white border border-gray-200 rounded-md hover:bg-gray-50 hover:border-gray-300 transition-all focus:outline-none focus:ring-2 focus:ring-orange-500"
                      >
                        <Copy size={16} />
                        <span className="text-sm">Copiar</span>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="mt-6 space-y-4">
                  <div className='flex justify-left gap-2'>
                    <Info className='w-4 h-4 my-auto text-gray-400'></Info>
                    <p className='flex align-center justify-center text-gray-400 text-md'>Se copiará el alias al portapapeles</p>
                    </div>
                  <button
                    onClick={() => handleMPTransfer(org.Alias)}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-2 h-[60px] bg-[#009EE3] text-white rounded-lg hover:bg-[#007eb5] transition-colors focus:outline-none focus:ring-2 focus:ring-[#009EE3] focus:ring-offset-2"
                  >
                    <span className="font-medium">Transferir con</span>
                    <img 
                      src={mercadoPagoIcon} 
                      alt="Mercado Pago" 
                      className="h-[48px] w-[98px] object-cover"
                    />
                  </button>
                  <button
                    onClick={() => shareOrg(org)}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-2 h-[56px] border-2 border-orange-500 text-orange-500 rounded-lg hover:bg-orange-500 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-orange-700 focus:ring-offset-2"
                  >

                    <Share2 size={18} />
                    <span className="font-medium">Compartir</span>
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
            Seguí estas cuentas de Instagram y fuentes verificadas para mantenerte al tanto con información verificada sobre la situación de los incendios:
          </p>
          {/* New Notion Link Block */}
          <div className="my-8 bg-orange-50 border-l-4 border-orange-400 p-6 rounded-lg">
            <h3 className="text-xl font-regular text-orange-800 mb-2"><span className="font-semibold">Repositorio de Fuentes</span> de LaLocaDelTaper</h3>
            <p className="text-sm text-orange-700 mb-4">
              Dafna Naudelman, conocida como "La loca del taper", ha creado un espacio en Notion con información detallada y formas de ayudar a la Patagonia en Llamas.
            </p>
            <a
              href="https://lalocadeltaper.notion.site/Patagonia-en-llamas-Quer-s-ayudar-19036713d8448053b780d27ea3b693c7"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold inline-block py-4 px-4 mb-2 mr-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
            >
              Acceder al Notion
            </a>
            <a
              href="https://lalocadeltaper.notion.site/Patagonia-en-llamas-Quer-s-ayudar-19036713d8448053b780d27ea3b693c7#:~:text=%F0%9F%91%A9%E2%80%8D%F0%9F%91%A7%E2%80%8D%F0%9F%91%A6%20AYUDA%20%24%24%24%20PARA%20PERSONAS%20QUE%20PERDIERON%20SU%20CASA"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold inline-block py-4 px-4 border-2 border-box border-orange-500 text-orange-500 rounded-lg hover:bg-orange-500 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-orange-700 focus:ring-offset-2"
            >
Donar a familias y particulares            </a>
          </div>
          {/* Banner ACA */}
                    <div className="my-8 bg-blue-50 border-l-4 border-blue-400 p-6 rounded-lg">
                      <h3 className="text-xl font-regular text-blue-800 mb-2">Colaborá con <span className="font-semibold">Asociación Civil AcercAR</span></h3>
                      <p className="text-sm text-blue-700 mb-4">
                        AcercAR Asociación Civil Somos un espacio de investigación y acción social y ambiental que surge en 2020 en la Comarca Andina del Paralelo 42. Acompañamos a quienes buscan generar un cambio positivo en la comunidad. Somos lo que hacemos.
                      <br></br><i>–Comarca Andina</i>
                      </p>
                      <a
                        href="https://donaronline.org/asociacion-civil-acercar/apoya-a-el-bolson-en-la-emergencia-de-incendios"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold inline-block py-4 px-4 mb-2 mr-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                      >
                        Colaborá en donaronline.org
                      </a>
                    </div>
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
                name: "Sofía Nemen",
                handle: "sofia.nemen",
                verified: true
              },
              {
                name: "Alan Schwer",
                handle: "patagonia.film",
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
              },
              {
                name: "Jade Sivori",
                handle: "jade.sivori",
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
    </div>
  );
};

export default FireBrigadesApp;