// src/data/bahiaBlancaOrganizations.ts

export interface BahiaBlancaOrganization {
  Name: string;
  Alias: string;
  "Phone Number": string | null;
  Instagram: string | null;
  Facebook: string | null;
  Description: string;
  Titular: string | null;
  critical: boolean;
}

export interface OrgStats {
  copyClicks: number;
  transferClicks: number;
  lastUpdated: string;
}

export type OrgStatsMap = {
  [key: string]: OrgStats;
};

export const bahiaBlancaOrganizations: BahiaBlancaOrganization[] = [
  {
    Name: "Cruz Roja Argentina - Bahía Blanca",
    Alias: "cruzroja.bahiablanca",
    "Phone Number": null,
    Instagram: "@cruzrojaargentina",
    Facebook: null,
    Description: "Asistencia a damnificados por las inundaciones en Bahía Blanca y zona sur de Buenos Aires.",
    Titular: "Cruz Roja Argentina",
    critical: true,
  },
  {
    Name: "Banco de Alimentos Bahía Blanca",
    Alias: "banco.alimentos.bb",
    "Phone Number": null,
    Instagram: "@bancodealimentosbb",
    Facebook: null,
    Description: "Brindando asistencia alimentaria a familias afectadas por las inundaciones.",
    Titular: "Asociación Civil Banco Alimentos Bahía Blanca",
    critical: true,
  },
  {
    Name: "Caritas Bahía Blanca",
    Alias: "caritas.bahiablanca",
    "Phone Number": null,
    Instagram: "@caritasbahiablanca",
    Facebook: null,
    Description: "Campaña de ayuda para las familias afectadas por las inundaciones en Bahía Blanca.",
    Titular: "Caritas Bahía Blanca",
    critical: false,
  },
  {
    Name: "Municipalidad de Bahía Blanca - Cuenta Solidaria",
    Alias: "municipalidad.bb.emergencia",
    "Phone Number": null,
    Instagram: "@munibb",
    Facebook: null,
    Description: "Cuenta oficial de la Municipalidad de Bahía Blanca para recibir donaciones destinadas a la emergencia por inundaciones.",
    Titular: "Municipalidad de Bahía Blanca",
    critical: true,
  },
  {
    Name: "Bomberos Voluntarios de Bahía Blanca",
    Alias: "bomberos.bb.oficial",
    "Phone Number": null,
    Instagram: "@bomberosbbca",
    Facebook: null,
    Description: "Donaciones para equipamiento y elementos necesarios para el trabajo en la emergencia por inundaciones.",
    Titular: "Asociación de Bomberos Voluntarios de Bahía Blanca",
    critical: true,
  },
  {
    Name: "Club Villa Mitre - Centro de Acopio",
    Alias: "club.villamitre.ayuda",
    "Phone Number": null,
    Instagram: "@clubvillamitre",
    Facebook: null,
    Description: "Centro de acopio y distribución de donaciones para vecinos afectados del barrio Villa Mitre y alrededores.",
    Titular: "Club Villa Mitre",
    critical: false,
  }
];

export default bahiaBlancaOrganizations;