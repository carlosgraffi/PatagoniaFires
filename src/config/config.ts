      // src/config/config.ts

      export interface DisasterConfig {
        id: string;
        title: string;
        shortTitle: string;
        description: string;
        iconType: 'flame' | 'droplet' | 'wind';
        primaryColor: string;
        secondaryColor: string;
        route: string;
        stats: string;
        status: 'active' | 'contained' | 'emergency';
        lastUpdated: string;
      }

      export interface AppConfig {
        appVersion: string;
        siteName: string;
        contactForm: string;
        disasters: {
          [key: string]: DisasterConfig;
        };
      }

      const config: AppConfig = {
        appVersion: '1.2.0',
        siteName: 'ComoAyud.ar',
        contactForm: 'https://forms.gle/ffzTwSvdSkM4HKYd9',
        disasters: {
          patagonia: {
            id: 'patagonia',
            title: 'Incendios en Patagonia',
            shortTitle: 'Patagonia',
            description: 'Ayuda a las familias y brigadistas afectados por los incendios en El Bolsón, Mallín Ahogado y zonas aledañas.',
            iconType: 'flame',
            primaryColor: 'orange',
            secondaryColor: 'red',
            route: '/patagonia',
            stats: '25.000+ hectáreas afectadas',
            status: 'contained',
            lastUpdated: '06/03/2025 21:27 hs'
          },
          corrientes: {
            id: 'corrientes',
            title: 'Incendios en Corrientes',
            shortTitle: 'Corrientes',
            description: 'Colabora con las organizaciones que combaten los incendios forestales en la provincia de Corrientes.',
            iconType: 'flame',
            primaryColor: 'red',
            secondaryColor: 'orange',
            route: '/corrientes',
            stats: '100.000+ hectáreas afectadas',
            status: 'active',
            lastUpdated: '06/03/2025 21:27 hs'
          },
          bahiaBlanca: {
            id: 'bahia-blanca',
            title: 'Inundaciones en Bahía Blanca',
            shortTitle: 'Bahía Blanca',
            description: 'Ayuda a las familias afectadas por las graves inundaciones en Bahía Blanca y la zona sur de Buenos Aires.',
            iconType: 'droplet',
            primaryColor: 'blue',
            secondaryColor: 'cyan',
            route: '/bahia-blanca',
            stats: 'Más de 500 familias evacuadas',
            status: 'emergency',
            lastUpdated: '12/03/2025 12:00 hs'
          }
        }
      };

      export default config;