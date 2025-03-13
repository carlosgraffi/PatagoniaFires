// src/data/organizations.ts

export interface Organization {
  Name: string;
  Alias: string;
  "Phone Number": string | null;
  Instagram: string | null;
  Facebook: string | null;
  Description: string;
  Titular: string | null;
  critical: boolean;
  region: 'patagonia' | 'corrientes';
}

export interface OrgStats {
  copyClicks: number;
  transferClicks: number;
  lastUpdated: string;
}

export type OrgStatsMap = {
  [key: string]: OrgStats;
};

export const organizations: Organization[] = [

    {
        Name: "Circuito Verde",
        Alias: "CircuitoVerdeBari",
        "Phone Number": null,
        Instagram: "@circuito_verde",
        Facebook: null,
        Description: "Una asociación civil de San Carlos de Bariloche, enfocada en la educación ambiental, huertas comunitarias y restauración ecológica.",
        Titular: null,
        critical: false,
        region: 'patagonia'
    },
    {
        Name: "Amigos de la Patagonia",
        Alias: "amigos.patagonia",
        "Phone Number": null,
        Instagram: "@amigosdelapatagonia",
        Facebook: null,
        Description: "Enfocados en proteger las viviendas y ayudar a los vecinos afectados por incendios. Gestionado por Sofi Nemen (@sofia.nemen) y Alan Schwer (@patagonia.film).",
        Titular: null,
        critical: true,
        region: 'patagonia'
    },
    {
        Name: "Brigada Andina",
        Alias: "abaco.blonda.caoba",
        "Phone Number": null,
        Instagram: "@brigada_andina",
        Facebook: null,
        Description: "Organización voluntaria que apoya en la lucha contra incendios en la Patagonia.",
        Titular: "Susana Silvia Nagami",
        critical: true,
        region: 'patagonia'
    },
    {
        Name: "Brigada Forestal Mallín Ahogado",
        Alias: "flanco.foco.fuego",
        "Phone Number": null,
        Instagram: "@brigadaforestalmallin",
        Facebook: null,
        Description: "Además de utilizar los fondos para el combate del fuego, se consumió la base de la Brigada.",
        Titular: "Natalia Dobranski",
        critical: true,
        region: 'patagonia'
    },
    {
        Name: "Huerta Amarantus",
        Alias: "lomo.fuerte.pera",
        "Phone Number": null,
        Instagram: "@huerta.amarantus",
        Facebook: null,
        Description: "Para la compra de mangueras para el combate del fuego.",
        Titular: "Ivan Belay Santo",
        critical: false,
        region: 'patagonia'
    },
    {
        Name: "CIC",
        Alias: "cicporincendios2025",
        "Phone Number": null,
        Instagram: "@cicprimavera",
        Facebook: null,
        Description: "Viandas y elementos necesarios para el combate del fuego.",
        Titular: null,
        critical: true,
        region: 'patagonia'
    },
    {
        Name: "Mercado Comunitario Paraje Entre Ríos",
        Alias: "agua.patagonia",
        "Phone Number": null,
        Instagram: null,
        Facebook: null,
        Description: "Viandas y acopio de productos para lxs combatientxs.",
        Titular: "María Luz Amarfil",
        critical: false,
        region: 'patagonia'
    },
    {
        Name: "Vecinal Paraje Entre Ríos 1",
        Alias: "obrarconstruccion.mp",
        "Phone Number": null,
        Instagram: "@vecinal.del.paraje",
        Facebook: null,
        Description: "Viandas y acopio de productos para lxs combatientxs.",
        Titular: "Nicolas Trigo",
        critical: false,
        region: 'patagonia'
    },
    {
        Name: "Vecinal Paraje Entre Ríos 2",
        Alias: "cerro.baila.rio",
        "Phone Number": null,
        Instagram: "@vecinal.del.paraje",
        Facebook: null,
        Description: "Viandas y acopio de productos para lxs combatientxs.",
        Titular: "Natalia Figueredo",
        critical: false,
        region: 'patagonia'
    },
    {
        Name: "Agrupación Rojinegra",
        Alias: "fervor.ruido.real",
        "Phone Number": null,
        Instagram: null,
        Facebook: null,
        Description: "Brigada y aporte a vecines.",
        Titular: "Javier Ishikawa",
        critical: false,
        region: 'patagonia'
    },
    {
        Name: "Brigada Cuchara y Barro",
        Alias: "cuchara.y.barro",
        "Phone Number": null,
        Instagram: "@cuchara_y_barro",
        Facebook: null,
        Description: "Compra de materiales para el combate del fuego.",
        Titular: "Rodolfo García Nuñez",
        critical: false,
        region: 'patagonia'
    },
    {
        Name: "Centro Cultural Galeano",
        Alias: "incendiomallin25.mp",
        "Phone Number": null,
        Instagram: "@ccgaleano",
        Facebook: null,
        Description: "Para la compra de equipos para el combate del fuego.",
        Titular: "María Emma Zapata",
        critical: true,
        region: 'patagonia'
    },
    {
        Name: "Asociación Civil Cooperadora del Instituto de Formación Docente Continua",
        Alias: "clip.pisada.duque",
        "Phone Number": null,
        Instagram: "@ifdcelbolson",
        Facebook: null,
        Description: "Recaudan fondos para colaborar con los estudiantes que perdieron sus casas. Enviar el comprobante a cooperadorainfdcelbolson@gmail.com con asunto 'Incendio'.",
        Titular: null,
        critical: false,
        region: 'patagonia'
    },
    {
        Name: "Bomberos de El Bolsón",
        Alias: "motor.tunel.pera",
        "Phone Number": null,
        Instagram: "https://www.laizquierdadiario.com/Solidaridad-desde-abajo-ante-los-incendios-en-el-Bolson-Como-ayudar",
        Facebook: null,
        Description: "A nombre de Asociación Bomberos Voluntarios. Recaudan fondos para comprar equipamiento, combustible, y otros elementos necesarios para enfrentar los incendios.",
        Titular: "ASOC. BOMBEROS VOL.",
        critical: true,
        region: 'patagonia'
    },
    {
        Name: "Bomberos de Epuyén",
        Alias: "bomberosepuyen",
        "Phone Number": null,
        Instagram: "@bomberos_epuyen",
        Facebook: null,
        Description: "Lideran el combate contra incendios y necesitan apoyo para comprar gasolina, bombas, y otros elementos esenciales.",
        Titular: "Asociación de Bomberos Voluntarios de Epu",
        critical: false,
        region: 'patagonia'
    },
    {
        Name: "Bomberos Voluntarios de Lago Puelo",
        Alias: "bomberos-lago-puelo",
        "Phone Number": null,
        Instagram: "@bomberos_lago_puelo",
        Facebook: null,
        Description: "Recaudan fondos para apoyar las labores de los bomberos y adquirir equipos necesarios para los incendios.",
        Titular: "ASOCIACIÓN DE BOMBEROS VOLUNTARIOS LAGO PUELO",
        critical: false,
        region: 'patagonia'
    },
    {
        Name: "Brigada Autogestiva de Azul Zafiro Ecoespacio",
        Alias: "azulzafiro.brigada",
        "Phone Number": null,
        Instagram: "@azulzafiro.ecoespacio",
        Facebook: null,
        Description: "Brigada voluntaria y autogestiva de Río Azul",
        Titular: null,
        critical: false,
        region: 'patagonia'
    },
    {
        Name: "Universidad Nacional de Río Negro",
        Alias: "solidaridad.unrn.mp",
        "Phone Number": null,
        Instagram: "@unrionegro",
        Facebook: null,
        Description: "Fondo solidario para la compra de insumos fundamentales para combatientes y familias afectadas.",
        Titular: "Federico Juan Vercelli",
        critical: false,
        region: 'patagonia'
    },
    {
        Name: "Lihuen Cultural",
        Alias: "saco.chita.desperto",
        "Phone Number": null,
        Instagram: "@lihuencultural",
        Facebook: null,
        Description: "Para colaborar con el estado de emergencia ígnea en Epuyén. Enviar comprobantes a lihuenculturalepuyen@gmail.com",
        Titular: "María Magdalena Canteros y otros",
        critical: false,
        region: 'patagonia'
    },
    {
        Name: "Centro Cultural Antu Quillen",
        Alias: "antuquillen",
        "Phone Number": null,
        Instagram: "@ccantuquillen",
        Facebook: null,
        Description: "Recibiendo donaciones para damnificados por los incendios en Mallín Ahogado y Epuyén",
        Titular: "Asociación Civil Antu Quillen",
        critical: false,
        region: 'patagonia'
    },
    {
        Name: "La Casa de Tokiko",
        Alias: "jovial.porte.ruedo",
        "Phone Number": null,
        Instagram: "@sofia.nemen",
        Facebook: null,
        Description: "Para ayudar con la reconstrucción de la casa de Tokiko en El Bolsón. Más información en @sofia.nemen",
        Titular: "Yoshida, Tokiko",
        critical: false,
        region: 'patagonia'
    },
    {
        Name: "Brigada Costa Azul",
        Alias: "brigada.costa.azul2",
        "Phone Number": null,
        Instagram: "@sofia.nemen",
        Facebook: null,
        Description: "Para colaborar con la brigada. Enviar comprobantes a brigada.costa.azul@gmail.com",
        Titular: "Sebastián Fernando Blanco",
        critical: true,
        region: 'patagonia'
    },
    {
        Name: "Fundación Bomberos de Argentina",
        Alias: "bomberosfund",
        "Phone Number": null,
        Instagram: "@bomberosfund",
        Facebook: null,
        Description: "Fundación de Bomberos de Argentina. **También tienen disponible un botón en la sección 'Donar' de MercadoPago",
        Titular: "Fundación Bomberos de Argentina",
        critical: true,
        region: 'patagonia'
    },
    {
        Name: "Bomberos Voluntarios de Melipal",
        Alias: "bomberosmelipal",
        "Phone Number": null,
        Instagram: "@bomberos.melipal",
        Facebook: null,
        Description: "Para colaborar con los gastos de reparación del equipamiento de la brigada, que estuvo colaborando en los incendios en El Bolsón, Los Manzanos y Bariloche.",
        Titular: "Asociación Civil Bomberos Voluntarios MEL",
        critical: true,
        region: 'patagonia'
    },
    {
        Name: "Colecta para Eliana Ferraris de Mallín Ahogado",
        Alias: "elianaferrarismallin",
        "Phone Number": null,
        Instagram: "@mimo_micael",
        Facebook: null,
        Description: "Para colaborar con los gastos para reparación de la familia de Eliana Ferraris y sus dos hijes, que perdieron absolutamente todo en los incendios. Más información y fotos en la cuenta de Instagram de su familiar: @mimo_micael.",
        Titular: "Eliana Ferraris",
        critical: true,
        region: 'patagonia'
    },
    {
        Name: "Corrientes contra el Cambio Climático",
        Alias: "correntinosclim.mp",
        "Phone Number": null,
        Instagram: "@correntinosclim",
        Facebook: null,
        Description: "Asociación sin fines de lucro para la lucha contra el cambio climático. Se comunicará transparentemente el uso de las donaciones en su instagram @correntinosclim",
        Titular: "Guido Paparella",
        critical: true,
        region: 'corrientes'
      },
      {
        Name: "Bomberos Saladas",
        Alias: "bomberos.saladas",
        "Phone Number": null,
        Instagram: "@bomberosvoluntariossaladas",
        Facebook: null,
        Description: "Cuenta oficial de los Bomberos Voluntarios de Saladas",
        Titular: "Asociación de Bomberos Voluntarios de Saladas",
        critical: false,
        region: 'corrientes'
      },
      {
        Name: "Asociación de Bomberos Voluntarios de Corrientes Capital",
        Alias: "granja.pluma.orilla",
        "Phone Number": null,
        Instagram: "@bomberosvoluntariosctescap",
        Facebook: null,
        Description: "Cuenta oficial de los Bomberos Voluntarios de Corrientes Capital",
        Titular: "Asoc.bomberos Voluntarios de Capital",
        critical: false,
        region: 'corrientes'
      },
];

