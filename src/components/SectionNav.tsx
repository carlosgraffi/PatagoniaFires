import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Flame, 
  HeartHandshake, 
  Building2, 
  ScrollText,
  ArrowDown,
  Home
} from 'lucide-react';

type SectionId = 'organizations' | 'verified-sources';

interface Section {
  id: SectionId | string;
  label: string;
  icon: React.ElementType;
  color: string;
  isRoute?: boolean;
  route?: string;
}

const SectionNav: React.FC = () => {
  const scrollToSection = (id: SectionId): void => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const sections: Section[] = [
    { 
      id: 'verified-sources', 
      label: 'Familias y campañas',
      icon: HeartHandshake,
      color: 'text-green-500'
    },
    { 
      id: 'organizations', 
      label: 'Organizaciones y bomberos',
      icon: Building2,
      color: 'text-blue-500'
    },

    /*{
      id: 'families',
      label: 'Ayudar a Familias',
      icon: Home,
      color: 'text-red-500',
      isRoute: true,
      route: '/familias'
    }*/
  ];

  return (
    <div className="my-4 mx-auto gap-4 justify-items-center">
      <div className="flex items-center gap-2 mb-2 text-gray-500 text-sm">
        <ArrowDown size={14} />
        <span>Ir a sección</span>
      </div>
      <div className="grid grid-cols-1 w-full sm:w-full md:w-auto md:flex md:flex-row gap-2 md:gap-3">
        {sections.map((section) => {
          const Icon = section.icon;

          if (section.isRoute) {
            return (
              <Link
                key={section.id}
                to={section.route!}
                className="flex items-center justify-center md:justify-start gap-2 p-4 bg-white rounded-lg shadow-sm hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 touch-manipulation w-full md:w-auto"
              >
                <Icon className={`h-4 w-4 ${section.color}`} />
                <span className="text-sm text-gray-600 tracking-widest">{section.label}</span>
              </Link>
            );
          }

          return (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id as SectionId)}
              className="flex items-center justify-center md:justify-start gap-2 p-4 bg-white rounded-lg shadow-sm hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 touch-manipulation w-full md:w-auto"
            >
              <Icon className={`h-4 w-4 ${section.color}`} />
              <span className="text-sm text-gray-600 tracking-widest">{section.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SectionNav;