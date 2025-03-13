// src/data/families.ts

export interface Family {
  id: string;
  nombre: string;
  historia: string;
  danos: string;
  phone?: string;
  alias?: string;
  image?: string;
}

export const families: Family[] = [
  {
    id: '1',
    nombre: 'Familia González',
    historia: 'La familia González perdió su hogar de 30 años en el incendio. Son una familia de artesanos locales que mantenían un pequeño taller en su casa.',
    danos: 'Pérdida total de vivienda, taller de artesanías y herramientas de trabajo',
    phone: '+54 9 11 1234-5678',
    alias: 'familia.gonzalez.lago',
    image: '/family-placeholder.jpg'
  },
  // Add more families here
];