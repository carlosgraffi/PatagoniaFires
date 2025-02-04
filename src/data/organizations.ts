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
        Description: "Enfocados en proteger las viviendas y ayudar a los vecinos afectados por incendios.",
        Titular: null
    },
    {
        Name: "Brigada Andina",
        Alias: "abaco.blonda.caoba",
        "Phone Number": null,
        Instagram: "@brigada_andina",
        Facebook: null,
        Description: "Organización voluntaria que apoya en la lucha contra incendios en la Patagonia.",
        Titular: null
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
        Instagram: null,
        Facebook: null,
        Description: "Para la compra de mangueras para el combate del fuego.",
        Titular: "Ivan Belay Santo"
    },
    {
        Name: "CIC",
        Alias: "cicporincendios2025",
        "Phone Number": null,
        Instagram: null,
        Facebook: null,
        Description: "Viandas y elementos necesarios para el combate del fuego.",
        Titular: null
    },
    {
        Name: "Vecinal del Paraje",
        Alias: "agua.patagonia",
        "Phone Number": null,
        Instagram: null,
        Facebook: null,
        Description: "Viandas y acopio de productos para lxs combatientxs.",
        Titular: "María Luz Amarfil"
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
        Instagram: null,
        Facebook: null,
        Description: "Compra de materiales para el combate del fuego.",
        Titular: "Casandra del Valle"
    },
    {
        Name: "Brigada",
        Alias: "cuchara.y.barro",
        "Phone Number": null,
        Instagram: null,
        Facebook: null,
        Description: "Compra de materiales para el combate del fuego.",
        Titular: "Rodolfo García Nuñez"
    },
    {
        Name: "Asoc. Artístico Cultural Sur",
        Alias: "incendiomallin25.mp",
        "Phone Number": null,
        Instagram: null,
        Facebook: null,
        Description: "Para la compra de equipos para el combate del fuego.",
        Titular: "María Emma Zapata"
    },
    {
        Name: "Asociación Civil Cooperadora del Instituto de Formación Docente Continua",
        Alias: "clip.pisada.duque",
        "Phone Number": null,
        Instagram: null,
        Facebook: null,
        Description: "Recaudan fondos para colaborar con los estudiantes que perdieron sus casas. Enviar el comprobante a cooperadorainfdcelbolson@gmail.com con asunto 'Incendio'.",
        Titular: null
    },
    {
        Name: "Fundación Manu de Luz",
        Alias: "abaco.blonda.caoba",
        "Phone Number": null,
        Instagram: null,
        Facebook: null,
        Description: "Aporte para la compra de equipos para lxs voluntarixs y vecinxs damnificadxs.",
        Titular: null
    },
    {
        Name: "Bomberos de El Bolsón",
        Alias: "motor.tunel.pera",
        "Phone Number": null,
        Instagram: null,
        Facebook: null,
        Description: "A nombre de Asociación Bomberos Voluntarios. Recaudan fondos para comprar equipamiento, combustible, y otros elementos necesarios para enfrentar los incendios.",
        Titular: "ASOC. BOMBEROS VOL."
    },
    {
        Name: "Bomberos de Epuyén",
        Alias: "bomberos.epuyen",
        "Phone Number": null,
        Instagram: null,
        Facebook: null,
        Description: "Lideran el combate contra incendios y necesitan apoyo para comprar gasolina, bombas, y otros elementos esenciales.",
        Titular: "MERACADO PAGO BOMBEROS EPUYEN"
    },
    {
        Name: "Bomberos Voluntarios de Lago Puelo",
        Alias: "bomberos-lago-puelo",
        "Phone Number": null,
        Instagram: null,
        Facebook: null,
        Description: "Recaudan fondos para apoyar las labores de los bomberos y adquirir equipos necesarios para los incendios.",
        Titular: "ASOCIACIÓN DE BOMBEROS VOLUNTARIOS LAGO PUELO"
    }
];
