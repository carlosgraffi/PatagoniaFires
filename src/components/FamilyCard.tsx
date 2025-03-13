// src/components/FamilyCard.tsx
import React from 'react';
import { Flame } from 'lucide-react';
import mercadoPagoIcon from "../../public/MP_RGB_HANDSHAKE_pluma-relleno-blanco_hori-izq.svg";

interface FamilyCardProps {
  nombre: string;
  historia: string;
  danos: string;
  phone?: string;
  alias?: string;
  image?: string;
  onCopyToClipboard: (text: string) => void;
  onMPTransfer: (alias: string) => void;
}

export const FamilyCard: React.FC<FamilyCardProps> = ({
  nombre,
  historia,
  danos,
  phone,
  alias,
  image,
  onCopyToClipboard,
  onMPTransfer
}) => {
  const copyAlias = async () => {
    if (alias) {
      await navigator.clipboard.writeText(alias);
      onCopyToClipboard(alias);
    }
  };

  const handleMPTransfer = () => {
    if (alias) {
      onMPTransfer(alias);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="p-6 flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          {/* Left side - Family name and flame icon */}
          <div className="flex items-start space-x-2">
            <Flame className="text-orange-500 mt-1" size={24} />
            <h2 className="text-xl font-semibold text-gray-900">{nombre}</h2>
          </div>
        </div>

        {image && (
          <div className="w-full h-48 overflow-hidden rounded-lg mb-4">
            <img
              src={image}
              alt={`Familia ${nombre}`}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="flex-grow">
          <p className="text-gray-600 mb-6">{historia}</p>

          <div className="bg-red-50 p-4 rounded-lg mb-6">
            <h4 className="font-semibold text-red-600 mb-2">Daños:</h4>
            <p className="text-red-700">{danos}</p>
          </div>

          {alias && (
            <div className="flex flex-col items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex flex-col">
                <div className="flex items-center space-x-2">
                  <span className="text-md text-gray-500">
                    Alias Bancario:
                  </span>
                  <span className="font-mono text-md text-gray-700">
                    {alias}
                  </span>
                </div>
              </div>
              <div className="flex flex-col mt-4 mb-2 items-center space-x-2">
                <button
                  onClick={copyAlias}
                  className="flex items-center justify-center space-x-2 p-4 w-[12rem] bg-white border border-gray-200 rounded-md hover:bg-gray-50 hover:border-gray-300 transition-all focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75" />
                  </svg>
                  <span className="text-sm">Copiar</span>
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 space-y-4">
          {alias && (
            <>
              <div className="flex justify-left gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 my-auto text-gray-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
                </svg>
                <p className="flex align-center justify-center text-gray-400 text-md">
                  Se copiará el alias al portapapeles
                </p>
              </div>
              <button
                onClick={handleMPTransfer}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2 h-[60px] bg-[#009EE3] text-white rounded-lg hover:bg-[#007eb5] transition-colors focus:outline-none focus:ring-2 focus:ring-[#009EE3] focus:ring-offset-2"
              >
                <span className="font-medium">Transferir con</span>
                <img
                  src={mercadoPagoIcon}
                  alt="Mercado Pago"
                  className="h-[48px] w-[98px] object-cover"
                />
              </button>
            </>
          )}

          {phone && (
            <a
              href={`https://wa.me/${phone.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center space-x-2 px-4 py-2 h-[56px] border-2 border-green-500 text-green-500 rounded-lg hover:bg-green-500 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-green-700 focus:ring-offset-2 group"
            >
              <div className="w-5 h-5 relative">
                <div className="absolute inset-0 block group-hover:hidden">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M17.0609 2.92421C15.1913 1.05611 12.6869 0.0324554 10.0537 0.0324554C4.56087 0.0324554 0.107421 4.4859 0.107421 10.0145C0.107421 11.8141 0.571246 13.5496 1.47047 15.0767L0 20L5.08291 18.5548C6.54538 19.3752 8.27855 19.8046 10.0388 19.8046H10.0537C15.5391 19.8046 20 15.3511 20 9.82247C20 7.18164 18.9304 4.7923 17.0609 2.92421ZM10.0537 18.1441C8.5214 18.1441 7.01893 17.7369 5.70249 16.9607L5.4086 16.7895L2.3447 17.6171L3.18728 14.6291L2.98568 14.3207C2.1355 12.9595 1.68168 11.5145 1.68168 10.0145C1.68168 5.39632 5.45189 1.69292 10.0686 1.69292C12.2573 1.69292 14.3126 2.55027 15.8449 4.08269C17.3773 5.61511 18.2348 7.67047 18.2273 9.82247C18.2273 14.4481 14.6556 18.1441 10.0537 18.1441ZM14.5888 12.1128C14.3351 11.9863 13.0932 11.3751 12.8619 11.2934C12.6307 11.2116 12.46 11.1707 12.2871 11.4266C12.1143 11.6824 11.6307 12.2486 11.4802 12.4196C11.3297 12.5906 11.1791 12.611 10.9254 12.4845C10.6716 12.358 9.85861 12.0991 8.90229 11.2412C8.1596 10.5784 7.65847 9.76117 7.50795 9.50533C7.35743 9.24949 7.49056 9.11042 7.61632 8.98362C7.72865 8.86908 7.86429 8.68584 7.98627 8.53532C8.10824 8.3848 8.14907 8.27026 8.23073 8.0974C8.31239 7.92454 8.27156 7.77401 8.21056 7.64721C8.14907 7.52042 7.65355 6.27861 7.44047 5.76701C7.23459 5.27353 7.02379 5.33452 6.86587 5.32687C6.72273 5.31923 6.552 5.31923 6.38127 5.31923C6.21054 5.31923 5.93683 5.38023 5.70557 5.63607C5.47431 5.89191 4.82238 6.50315 4.82238 7.74496C4.82238 8.98677 5.73109 10.1838 5.85307 10.3566C5.97504 10.5295 7.64863 13.0968 10.1889 14.1907C10.8333 14.4694 11.3373 14.6376 11.7314 14.7638C12.3834 14.973 12.9754 14.946 13.4442 14.8826C13.9664 14.812 15.0024 14.2786 15.2155 13.679C15.4285 13.0795 15.4285 12.5678 15.3675 12.4642C15.3065 12.3605 15.1357 12.2985 14.8828 12.1652L14.5888 12.1128Z" fill="#25D366"/>
                  </svg>
                </div>

                <div className="absolute inset-0 hidden group-hover:block">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M17.0609 2.92421C15.1913 1.05611 12.6869 0.0324554 10.0537 0.0324554C4.56087 0.0324554 0.107421 4.4859 0.107421 10.0145C0.107421 11.8141 0.571246 13.5496 1.47047 15.0767L0 20L5.08291 18.5548C6.54538 19.3752 8.27855 19.8046 10.0388 19.8046H10.0537C15.5391 19.8046 20 15.3511 20 9.82247C20 7.18164 18.9304 4.7923 17.0609 2.92421ZM10.0537 18.1441C8.5214 18.1441 7.01893 17.7369 5.70249 16.9607L5.4086 16.7895L2.3447 17.6171L3.18728 14.6291L2.98568 14.3207C2.1355 12.9595 1.68168 11.5145 1.68168 10.0145C1.68168 5.39632 5.45189 1.69292 10.0686 1.69292C12.2573 1.69292 14.3126 2.55027 15.8449 4.08269C17.3773 5.61511 18.2348 7.67047 18.2273 9.82247C18.2273 14.4481 14.6556 18.1441 10.0537 18.1441ZM14.5888 12.1128C14.3351 11.9863 13.0932 11.3751 12.8619 11.2934C12.6307 11.2116 12.46 11.1707 12.2871 11.4266C12.1143 11.6824 11.6307 12.2486 11.4802 12.4196C11.3297 12.5906 11.1791 12.611 10.9254 12.4845C10.6716 12.358 9.85861 12.0991 8.90229 11.2412C8.1596 10.5784 7.65847 9.76117 7.50795 9.50533C7.35743 9.24949 7.49056 9.11042 7.61632 8.98362C7.72865 8.86908 7.86429 8.68584 7.98627 8.53532C8.10824 8.3848 8.14907 8.27026 8.23073 8.0974C8.31239 7.92454 8.27156 7.77401 8.21056 7.64721C8.14907 7.52042 7.65355 6.27861 7.44047 5.76701C7.23459 5.27353 7.02379 5.33452 6.86587 5.32687C6.72273 5.31923 6.552 5.31923 6.38127 5.31923C6.21054 5.31923 5.93683 5.38023 5.70557 5.63607C5.47431 5.89191 4.82238 6.50315 4.82238 7.74496C4.82238 8.98677 5.73109 10.1838 5.85307 10.3566C5.97504 10.5295 7.64863 13.0968 10.1889 14.1907C10.8333 14.4694 11.3373 14.6376 11.7314 14.7638C12.3834 14.973 12.9754 14.946 13.4442 14.8826C13.9664 14.812 15.0024 14.2786 15.2155 13.679C15.4285 13.0795 15.4285 12.5678 15.3675 12.4642C15.3065 12.3605 15.1357 12.2985 14.8828 12.1652L14.5888 12.1128Z" fill="white"/>
                  </svg>
                </div>
              </div>
              <span className="font-medium">Contactar por WhatsApp</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};