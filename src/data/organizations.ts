// src/data/organizations.ts

export interface Organization {
  Name: string;
  Alias: string;
  "Phone Number": string | null;
  Instagram: string | null;
  Facebook: string | null;
  Description: string;
  Titular: string | null;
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
        Titular: null
    },
    {
        Name: "Amigos de la Patagonia",
        Alias: "amigos.patagonia",
        "Phone Number": null,
        Instagram: "@amigosdelapatagonia",
        Facebook: null,
        Description: "Enfocados en proteger las viviendas y ayudar a los vecinos afectados por incendios. Gestionado por Sofi Nemen (@sofia.nemen) y Alan Schwer (@patagonia.film).",
        Titular: null
    },
    {
        Name: "Brigada Andina",
        Alias: "abaco.blonda.caoba",
        "Phone Number": null,
        Instagram: "@brigada_andina",
        Facebook: null,
        Description: "Organización voluntaria que apoya en la lucha contra incendios en la Patagonia.",
        Titular: "Susana Silvia Nagami"
    },
    {
        Name: "Brigada Forestal Mallín Ahogado",
        Alias: "flanco.foco.fuego",
        "Phone Number": null,
        Instagram: "@brigadaforestalmallin",
        Facebook: null,
        Description: "Además de utilizar los fondos para el combate del fuego, se consumió la base de la Brigada.",
        Titular: "Natalia Dobranski"
    },
    {
        Name: "Huerta Amarantus",
        Alias: "lomo.fuerte.pera",
        "Phone Number": null,
        Instagram: "https://www.instagram.com/huerta.amarantus/?hl=es-la",
        Facebook: null,
        Description: "Para la compra de mangueras para el combate del fuego.",
        Titular: "Ivan Belay Santo"
    },
    {
        Name: "CIC",
        Alias: "cicporincendios2025",
        "Phone Number": null,
        Instagram: "https://www.instagram.com/cicprimavera/",
        Facebook: null,
        Description: "Viandas y elementos necesarios para el combate del fuego.",
        Titular: null
    },
    {
        Name: "Mercado Comunitario Paraje Entre Ríos",
        Alias: "agua.patagonia",
        "Phone Number": null,
        Instagram: null,
        Facebook: null,
        Description: "Viandas y acopio de productos para lxs combatientxs.",
        Titular: "María Luz Amarfil"
    },
    {
        Name: "Vecinal Paraje Entre Ríos 1",
        Alias: "obrarconstruccion.mp",
        "Phone Number": null,
        Instagram: "https://www.instagram.com/vecinal.del.paraje/",
        Facebook: null,
        Description: "Viandas y acopio de productos para lxs combatientxs.",
        Titular: "Nicolas Trigo"
    },
    {
        Name: "Vecinal Paraje Entre Ríos 2",
        Alias: "cerro.baila.rio",
        "Phone Number": null,
        Instagram: "https://www.instagram.com/vecinal.del.paraje/",
        Facebook: null,
        Description: "Viandas y acopio de productos para lxs combatientxs.",
        Titular: "Natalia Figueredo"
    },
    {
        Name: "Agrupación Rojinegra",
        Alias: "fervor.ruido.real",
        "Phone Number": null,
        Instagram: null,
        Facebook: null,
        Description: "Brigada y aporte a vecines.",
        Titular: "Javier Ishikawa"
    },
    {
        Name: "Chacra Rizoma",
        Alias: "rizomaelbolson",
        "Phone Number": null,
        Instagram: "https://www.instagram.com/chacrarizoma/?hl=es",
        Facebook: null,
        Description: "Compra de materiales para el combate del fuego.",
        Titular: "Casandra del Valle"
    },
    {
        Name: "Brigada Cuchara y Barro",
        Alias: "cuchara.y.barro",
        "Phone Number": null,
        Instagram: "https://www.instagram.com/cuchara_y_barro/?hl=es",
        Facebook: null,
        Description: "Compra de materiales para el combate del fuego.",
        Titular: "Rodolfo García Nuñez"
    },
    {
        Name: "Centro Cultural Galeano",
        Alias: "incendiomallin25.mp",
        "Phone Number": null,
        Instagram: "https://www.instagram.com/ccgaleano/?hl=es",
        Facebook: null,
        Description: "Para la compra de equipos para el combate del fuego.",
        Titular: "María Emma Zapata"
    },
    {
        Name: "Asociación Civil Cooperadora del Instituto de Formación Docente Continua",
        Alias: "clip.pisada.duque",
        "Phone Number": null,
        Instagram: "https://www.instagram.com/ifdcelbolson/?hl=es",
        Facebook: null,
        Description: "Recaudan fondos para colaborar con los estudiantes que perdieron sus casas. Enviar el comprobante a cooperadorainfdcelbolson@gmail.com con asunto 'Incendio'.",
        Titular: null
    },
    {
        Name: "Bomberos de El Bolsón",
        Alias: "motor.tunel.pera",
        "Phone Number": null,
        Instagram: "https://www.laizquierdadiario.com/Solidaridad-desde-abajo-ante-los-incendios-en-el-Bolson-Como-ayudar",
        Facebook: null,
        Description: "A nombre de Asociación Bomberos Voluntarios. Recaudan fondos para comprar equipamiento, combustible, y otros elementos necesarios para enfrentar los incendios.",
        Titular: "ASOC. BOMBEROS VOL."
    },
    {
        Name: "Bomberos de Epuyén",
        Alias: "bomberos.epuyen",
        "Phone Number": null,
        Instagram: "https://www.instagram.com/bomberos_epuyen/",
        Facebook: null,
        Description: "Lideran el combate contra incendios y necesitan apoyo para comprar gasolina, bombas, y otros elementos esenciales.",
        Titular: "MERACADO PAGO BOMBEROS EPUYEN"
    },
    {
        Name: "Bomberos Voluntarios de Lago Puelo",
        Alias: "bomberos-lago-puelo",
        "Phone Number": null,
        Instagram: "https://www.instagram.com/bomberos_lago_puelo/",
        Facebook: null,
        Description: "Recaudan fondos para apoyar las labores de los bomberos y adquirir equipos necesarios para los incendios.",
        Titular: "ASOCIACIÓN DE BOMBEROS VOLUNTARIOS LAGO PUELO"
    },
    {
        Name: "Brigada Autogestiva de Azul Zafiro Ecoespacio",
        Alias: "azulzafiro.brigada",
        "Phone Number": null,
        Instagram: "https://www.instagram.com/azulzafiro.ecoespacio/",
        Facebook: null,
        Description: "Brigada voluntaria y autogestiva de Río Azul",
        Titular: null
    },
    {
        Name: "Universidad Nacional de Río Negro",
        Alias: "solidaridad.unrn.mp",
        "Phone Number": null,
        Instagram: "https://www.instagram.com/unrionegro/",
        Facebook: null,
        Description: "Fondo solidario para la compra de insumos fundamentales para combatientes y familias afectadas.",
        Titular: "Federico Juan Vercelli"
    },
    {
        Name: "Insumos Para Los Incedios en Epuyén 1",
        Alias: "mangueras.epuyen",
        "Phone Number": null,
        Instagram: "https://www.instagram.com/flaviabroffoni/",
        Facebook: null,
        Description: "Uno de los últimos focos de incendio, actualmente activo. Iniciativa de la autora Flavia Broffoni (@flaviabroffoni) y la fotógrafa Jade Sivori (@jade.sivori).",
        Titular: "Broffoni Flavia Lau"
    },
    {
        Name: "Insumos Para Los Incedios en Epuyén 2",
        Alias: "jade.bosque.manga",
        "Phone Number": null,
        Instagram: "https://www.instagram.com/jade.sivori/",
        Facebook: null,
        Description: "Uno de los últimos focos de incendio, actualmente activo. Iniciativa de la autora Flavia Broffoni (@flaviabroffoni) y la fotógrafa Jade Sivori (@jade.sivori).",
        Titular: "Jade Sivori Piovano"
    },
    {
        Name: "Lihuen Cultural",
        Alias: "saco.chita.desperto",
        "Phone Number": null,
        Instagram: "https://www.instagram.com/lihuencultural/",
        Facebook: null,
        Description: "Para colaborar con el estado de emergencia ígnea en Epuyén. Enviar comprobantes a lihuenculturalepuyen@gmail.com",
        Titular: "María Magdalena Canteros y otros"
    },
    {
        Name: "Centro Cultural Antu Quillen",
        Alias: "antuquillen",
        "Phone Number": null,
        Instagram: "https://www.instagram.com/ccantuquillen/",
        Facebook: null,
        Description: "Recibiendo donaciones para damnificados por los incendios en Mallín Ahogado y Epuyén",
        Titular: "Asociación Civil Antu Quillen"
    },
    {
        Name: "Centro Cultural Antu Quillen",
        Alias: "antuquillen",
        "Phone Number": null,
        Instagram: "https://www.instagram.com/ccantuquillen/",
        Facebook: null,
        Description: "Recibiendo donaciones para damnificados por los incendios en Mallín Ahogado y Epuyén",
        Titular: "Asociación Civil Antu Quillen"
    },
    {
        Name: "La Casa de Tokiko",
        Alias: "jovial.porte.ruedo",
        "Phone Number": null,
        Instagram: "https://www.instagram.com/sofia.nemen/",
        Facebook: null,
        Description: "Para ayudar con la reconstrucción de la casa de Tokiko en El Bolsón. Más información en @sofia.nemen",
        Titular: "Yoshida, Tokiko"
    }
];