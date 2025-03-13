import React from 'react';
import { MapPin, Search, Shuffle } from 'lucide-react';

interface RegionTabsProps {
  currentRegion: string;
  onRegionChange: (region: string) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onRandomSelect: () => void;
}

const RegionTabs: React.FC<RegionTabsProps> = ({ 
  currentRegion, 
  onRegionChange,
  searchTerm,
  onSearchChange,
  onRandomSelect 
}) => {
  const regions = [
    {
      id: 'patagonia',
      name: 'Patagonia',
      affectedArea: '25.000+ hectáreas',
      status: 'active'
    },
    {
      id: 'corrientes',
      name: 'Corrientes',
      affectedArea: '100.000+ hectáreas',
      status: 'new'
    }
  ];

  return (
    <div className="mb-8">
      <div className="flex space-x-4 border-b border-gray-200">
        {regions.map((region) => (
          <button
            key={region.id}
            onClick={() => onRegionChange(region.id)}
            className={`px-4 py-2 -mb-px flex items-center space-x-2 ${
              currentRegion === region.id
                ? 'border-b-2 border-orange-500 text-orange-600 font-medium'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <MapPin size={16} />
            <span>{region.name}</span>
            {region.status === 'new' && (
              <span className="ml-2 px-2 py-0.5 bg-green-100 text-green-800 text-xs rounded-full">
                Nuevo
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          {currentRegion === 'patagonia' ? (
            <>
              La región de la <b>Patagonia</b> está enfrentando incendios críticos, principalmente
              en El Bolsón, Lago Puelo y zonas aledañas. Área afectada: 25.000+ hectáreas.
            </>
          ) : (
            <>
              La provincia de <b>Corrientes</b> está enfrentando incendios activos en la zona de
              Ituzaingó y alrededores. Área afectada: 100.000+ hectáreas.
            </>
          )}
        </p>
      </div>

      {/* Search Section */}
      <div className="mt-8">
        <div className="relative max-w-2xl mx-auto">
          <div className="relative w-full">
            <Search className="absolute left-4 top-6 transform -translate-y-2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder={`Buscar organizaciones en ${currentRegion === 'patagonia' ? 'Patagonia' : 'Corrientes'}...`}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            <div className='flex justify-center gap-2 mt-4'>
              <p className='flex align-center justify-center text-gray-400 text-md'>¿No te podés decidir?</p>
            </div>
            <button
              onClick={onRandomSelect}
              className="w-full py-3 my-4 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 flex items-center justify-center space-x-2"
            >
              <Shuffle size={16} />
              <span className="text-md font-semibold">
                Elegir una organización al azar
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegionTabs;