export const whatsappNumber = "5493400536380";
export const displayPhone = "+54 9 3400 53-6380";

export function whatsappUrl() {
  const message = "Hola, quería consultar a Carlos Zapata e hijos por un trabajo de construcción o albañilería. ¿Podrían contarme más y pasarme un presupuesto?";
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const siteMedia = {
  hero: "",
  about: "/images/zetta-obras-logo.png",
};

export type ProjectCategory =
  | "ESTRUCTURAS"
  | "MAMPOSTERÍA"
  | "REVOQUES Y TERMINACIONES"
  | "ABERTURAS"
  | "PISOS Y REVESTIMIENTOS"
  | "PILETAS";

export const projectCategories: { name: ProjectCategory; titles: string[] }[] = [
  { name: "ESTRUCTURAS", titles: ["Zapata para columna", "Columna para tinglado", "Encadenado", "Armado de encadenado sobre mampostería", "Encofrado de encadenado sobre muro", "Armadura de hierro en encofrado", "Cimientos con arranques de columnas", "Cimientos de hormigón para vivienda", "Trazado de cimientos para vivienda", "Armadura para columna en muro", "Muro con columnas de refuerzo", "Colocación de viguetas premoldeadas", "Replanteo de mampostería sobre platea", "Viguetas premoldeadas sobre muros", "Encofrado y apuntalamiento de vigas", "Puntales de madera para viga", "Encofrado de encadenado sobre muros", "Arranque de mampostería sobre cimiento", "Columna de ladrillos con armadura superior", "Base de columna con armadura vertical"] },
  { name: "MAMPOSTERÍA", titles: ["Construcción de mampostería", "Muro de mampostería con ladrillos de vidrio", "Colocación de ladrillo de vidrio", "Muro de ladrillo sobre base de hormigón", "Construcción de muro perimetral de ladrillo"] },
  { name: "REVOQUES Y TERMINACIONES", titles: ["Revoques grueso y fino", "Revoque y ladrillos de vidrio", "Revoque fino y pintura", "Terminación fina exterior", "Pozo ciego"] },
  { name: "ABERTURAS", titles: ["Abertura y revoque grueso", "Abertura con terminación fina"] },
  { name: "PISOS Y REVESTIMIENTOS", titles: ["Carpeta y piso cerámico", "Piso y revestimiento de baño", "Colocación de mesada de mármol"] },
  { name: "PILETAS", titles: ["Excavación y armado de pileta", "Losetas de diseño para pileta", "Losetas para lateral de pileta"] },
];

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  image: string;
  alt: string;
  layout: "vertical" | "horizontal" | "cuadrado";
  beforeImage?: string;
  beforeAlt?: string;
};

export const projects: Project[] = [
  {
    id: "base-columna",
    title: "Zapata para columna",
    category: "ESTRUCTURAS",
    image: "/images/base-columna.jpg",
    alt: "Armadura de hierro preparada sobre la base excavada para una columna",
    layout: "vertical",
  },
  {
    id: "columna-tinglado",
    title: "Columna para tinglado",
    category: "ESTRUCTURAS",
    image: "/images/columna-tinglado.jpg",
    alt: "Columna de ladrillos terminada para una estructura de tinglado",
    layout: "vertical",
  },
  {
    id: "encadenado",
    title: "Encadenado",
    category: "ESTRUCTURAS",
    image: "/images/encadenado.jpg",
    alt: "Encadenado de hormigón en obra con mampostería de ladrillo",
    layout: "horizontal",
  },
  {
    id: "encadenado-mamposteria",
    title: "Armado de encadenado sobre mampostería",
    category: "ESTRUCTURAS",
    image: "/images/estructura-encadenado-mamposteria.jpeg",
    alt: "Mampostería en obra con armaduras de hierro preparadas sobre los muros para un encadenado",
    layout: "vertical",
  },
  {
    id: "encofrado-encadenado",
    title: "Encofrado de encadenado sobre muro",
    category: "ESTRUCTURAS",
    image: "/images/estructura-encofrado-encadenado.jpeg",
    alt: "Encofrado de madera y armaduras de hierro sobre muros de ladrillo",
    layout: "horizontal",
  },
  {
    id: "armadura-encofrado",
    title: "Armadura de hierro en encofrado",
    category: "ESTRUCTURAS",
    image: "/images/estructura-armadura-encofrado.jpeg",
    alt: "Armadura de hierro dentro de un encofrado de madera antes del hormigonado",
    layout: "horizontal",
  },
  {
    id: "cimientos-arranques",
    title: "Cimientos con arranques de columnas",
    category: "ESTRUCTURAS",
    image: "/images/estructura-cimientos-arranques.jpeg",
    alt: "Cimientos de hormigón con barras verticales para los arranques de columnas",
    layout: "horizontal",
  },
  {
    id: "cimientos-hormigon",
    title: "Cimientos de hormigón para vivienda",
    category: "ESTRUCTURAS",
    image: "/images/estructura-cimientos-hormigon.jpeg",
    alt: "Cimientos de hormigón trazando la base de una vivienda",
    layout: "horizontal",
  },
  {
    id: "trazado-cimientos",
    title: "Trazado de cimientos para vivienda",
    category: "ESTRUCTURAS",
    image: "/images/estructura-cimiento-vivienda.jpeg",
    alt: "Distribución de cimientos de hormigón sobre el terreno para una vivienda",
    layout: "horizontal",
  },
  {
    id: "armadura-columna-muro",
    title: "Armadura para columna en muro",
    category: "ESTRUCTURAS",
    image: "/images/estructura-armadura-columna-muro.jpeg",
    alt: "Armadura vertical preparada para una columna junto a un muro de ladrillos",
    layout: "vertical",
  },
  {
    id: "muro-columnas-refuerzo",
    title: "Muro con columnas de refuerzo",
    category: "ESTRUCTURAS",
    image: "/images/estructura-muro-columnas-refuerzo.jpeg",
    alt: "Muro de ladrillos en construcción con columnas de refuerzo verticales",
    layout: "vertical",
  },
  {
    id: "colocacion-viguetas",
    title: "Colocación de viguetas premoldeadas",
    category: "ESTRUCTURAS",
    image: "/images/estructura-colocacion-viguetas.jpeg",
    alt: "Viguetas premoldeadas colocadas sobre muros de ladrillo para formar el techo",
    layout: "vertical",
  },
  {
    id: "replanteo-platea",
    title: "Replanteo de mampostería sobre platea",
    category: "ESTRUCTURAS",
    image: "/images/estructura-replanteo-platea.jpeg",
    alt: "Ladrillos dispuestos sobre una platea de hormigón marcando la distribución de los muros",
    layout: "vertical",
  },
  {
    id: "viguetas-sobre-muros",
    title: "Viguetas premoldeadas sobre muros",
    category: "ESTRUCTURAS",
    image: "/images/estructura-viguetas-sobre-muros.jpeg",
    alt: "Viguetas premoldeadas apoyadas sobre muros y vigas de hormigón",
    layout: "vertical",
  },
  {
    id: "encofrado-viga-puntales",
    title: "Encofrado y apuntalamiento de vigas",
    category: "ESTRUCTURAS",
    image: "/images/estructura-encofrado-viga-puntales.jpeg",
    alt: "Encofrado de madera sostenido por puntales durante la ejecución de vigas",
    layout: "horizontal",
  },
  {
    id: "puntales-viga",
    title: "Puntales de madera para viga",
    category: "ESTRUCTURAS",
    image: "/images/estructura-encofrado-viga-aerea.jpeg",
    alt: "Puntales verticales de madera sosteniendo un encofrado elevado",
    layout: "vertical",
  },
  {
    id: "encofrado-encadenado-muros",
    title: "Encofrado de encadenado sobre muros",
    category: "ESTRUCTURAS",
    image: "/images/estructura-encofrado-encadenado.jpeg",
    alt: "Encofrado de madera para un encadenado apoyado sobre paredes de ladrillo",
    layout: "horizontal",
  },
  {
    id: "arranque-mamposteria-cimiento",
    title: "Arranque de mampostería sobre cimiento",
    category: "ESTRUCTURAS",
    image: "/images/estructura-arranque-mamposteria.jpeg",
    alt: "Primera hilada de ladrillos colocada sobre cimientos con barras verticales de refuerzo",
    layout: "vertical",
  },
  {
    id: "columna-ladrillo-armadura",
    title: "Columna de ladrillos con armadura superior",
    category: "ESTRUCTURAS",
    image: "/images/estructura-columna-reforzada.jpeg",
    alt: "Columna de ladrillos en obra con armadura de hierro sobresaliendo en la parte superior",
    layout: "vertical",
  },
  {
    id: "base-columna-armadura",
    title: "Base de columna con armadura vertical",
    category: "ESTRUCTURAS",
    image: "/images/estructura-base-columna-armada.jpeg",
    alt: "Armadura vertical de columna fijada en una base de fundación preparada en el terreno",
    layout: "vertical",
  },
  {
    id: "pared-mamposteria",
    title: "Construcción de mampostería",
    category: "MAMPOSTERÍA",
    image: "/images/pared-ladrillo-12.jpg",
    alt: "Pared levantada con ladrillos cerámicos",
    layout: "horizontal",
  },
  {
    id: "revoque-vidrio",
    title: "Revoque y ladrillos de vidrio",
    category: "REVOQUES Y TERMINACIONES",
    image: "/images/terminacion-fino-despues.jpg",
    alt: "Pared revocada y terminada con ladrillos de vidrio",
    layout: "vertical",
    beforeImage: "/images/revoque-grueso-vidrio-antes.jpg",
    beforeAlt: "Estado previo con revoque grueso y ladrillos de vidrio",
  },
  {
    id: "revoque-fino-grueso",
    title: "Revoques grueso y fino",
    category: "REVOQUES Y TERMINACIONES",
    image: "/images/revoque-fino-grueso.jpg",
    alt: "Trabajo de revoque fino y grueso en una pared interior",
    layout: "vertical",
  },
  {
    id: "aberturas-revoque",
    title: "Abertura y revoque grueso",
    category: "ABERTURAS",
    image: "/images/aberturas-revoque-grueso.jpg",
    alt: "Abertura colocada junto a una pared con revoque grueso",
    layout: "vertical",
  },
  {
    id: "aberturas-fino",
    title: "Abertura con terminación fina",
    category: "ABERTURAS",
    image: "/images/aberturas-acabado-fino.jpg",
    alt: "Abertura colocada con acabado de revoque fino",
    layout: "vertical",
  },
  {
    id: "abertura-interior-01",
    title: "",
    category: "ABERTURAS",
    image: "/images/abertura-interior-01.jpeg",
    alt: "Ambiente interior en obra con ventana corrediza instalada",
    layout: "vertical",
  },
  {
    id: "abertura-interior-02",
    title: "",
    category: "ABERTURAS",
    image: "/images/abertura-interior-02.jpeg",
    alt: "Habitación en obra con ventana corrediza colocada",
    layout: "vertical",
  },
  {
    id: "abertura-interior-03",
    title: "",
    category: "ABERTURAS",
    image: "/images/abertura-interior-03.jpeg",
    alt: "Ventana corrediza instalada en un ambiente con paredes interiores",
    layout: "vertical",
  },
  {
    id: "abertura-interior-04",
    title: "",
    category: "ABERTURAS",
    image: "/images/abertura-interior-04.jpeg",
    alt: "Puerta y ventana corrediza instaladas en un ambiente interior",
    layout: "vertical",
  },
  {
    id: "mamposteria-vidrio-obra",
    title: "Muro de mampostería con ladrillos de vidrio",
    category: "MAMPOSTERÍA",
    image: "/images/mamposteria-ladrillo-vidrio-obra.jpeg",
    alt: "Pared de ladrillos cerámicos con una franja de bloques de vidrio durante la construcción",
    layout: "vertical",
  },
  {
    id: "mamposteria-pared-vidrio",
    title: "Colocación de ladrillo de vidrio",
    category: "MAMPOSTERÍA",
    image: "/images/mamposteria-pared-vidrio.jpeg",
    alt: "Pared de ladrillos con una hilera horizontal de bloques de vidrio",
    layout: "horizontal",
  },
  {
    id: "mamposteria-muro-base-hormigon",
    title: "Muro de ladrillo sobre base de hormigón",
    category: "MAMPOSTERÍA",
    image: "/images/mamposteria-muro-ladrillo-base-hormigon.jpeg",
    alt: "Muro de ladrillos en construcción sobre una base de hormigón",
    layout: "vertical",
  },
  {
    id: "mamposteria-muro-perimetral",
    title: "Construcción de muro perimetral de ladrillo",
    category: "MAMPOSTERÍA",
    image: "/images/mamposteria-muro-perimetral.jpeg",
    alt: "Muro perimetral largo de ladrillo en construcción",
    layout: "vertical",
  },
  {
    id: "revoque-pintura",
    title: "Revoque fino y pintura",
    category: "REVOQUES Y TERMINACIONES",
    image: "/images/revoque-fino-pintura.jpg",
    alt: "Pasillo interior con paredes revocadas y terminadas",
    layout: "vertical",
  },
  {
    id: "revoque-exterior",
    title: "Terminación fina exterior",
    category: "REVOQUES Y TERMINACIONES",
    image: "/images/revoque-fino-exterior.jpg",
    alt: "Terminación fina de revoque en exterior",
    layout: "vertical",
  },
  {
    id: "pozo-ciego-excavacion",
    title: "Pozo ciego",
    category: "REVOQUES Y TERMINACIONES",
    image: "/images/pozo-ciego-excavacion.png",
    alt: "Excavación inicial del terreno para construir un pozo ciego",
    layout: "vertical",
  },
  {
    id: "pozo-ciego-hormigonado",
    title: "Pozo ciego",
    category: "REVOQUES Y TERMINACIONES",
    image: "/images/pozo-ciego-hormigonado.png",
    alt: "Base del pozo ciego con hormigón fresco y caño vertical de desagüe",
    layout: "vertical",
  },
  {
    id: "pozo-ciego-armado-base",
    title: "Pozo ciego",
    category: "REVOQUES Y TERMINACIONES",
    image: "/images/pozo-ciego-armado-base.png",
    alt: "Preparación de la base del pozo ciego con ladrillos y malla metálica",
    layout: "vertical",
  },
  {
    id: "pozo-ciego-revestimiento",
    title: "Pozo ciego",
    category: "REVOQUES Y TERMINACIONES",
    image: "/images/pozo-ciego-revestimiento.png",
    alt: "Pozo ciego profundo con paredes circulares revestidas de ladrillo",
    layout: "vertical",
  },
  {
    id: "carpeta-piso",
    title: "Carpeta y piso cerámico",
    category: "PISOS Y REVESTIMIENTOS",
    image: "/images/carpeta-piso-ceramico.jpg",
    alt: "Armado de carpeta y colocación de piso cerámico",
    layout: "vertical",
  },
  {
    id: "bano-piso",
    title: "Piso y revestimiento de baño",
    category: "PISOS Y REVESTIMIENTOS",
    image: "/images/bano-piso-ceramico.jpg",
    alt: "Colocación de piso y revestimiento cerámico en un baño",
    layout: "vertical",
  },
  {
    id: "mesada-marmol",
    title: "Colocación de mesada de mármol",
    category: "PISOS Y REVESTIMIENTOS",
    image: "/images/mesada-marmol.jpeg",
    alt: "Mesada de mármol colocada con bacha y grifería, junto a un revestimiento cerámico",
    layout: "vertical",
  },
  {
    id: "excavacion-armado-pileta",
    title: "Excavación y armado de pileta",
    category: "PILETAS",
    image: "/images/excavacion-armado-pileta.jpeg",
    alt: "Excavación de pileta con armadura de hierro en el fondo y los laterales",
    layout: "vertical",
  },
  {
    id: "loseta-pileta",
    title: "Losetas de diseño para pileta",
    category: "PILETAS",
    image: "/images/loseta-diseno-pileta.jpg",
    alt: "Losetas de diseño colocadas alrededor de una pileta",
    layout: "vertical",
  },
  {
    id: "losetas-lateral",
    title: "Losetas para lateral de pileta",
    category: "PILETAS",
    image: "/images/losetas-lateral-pileta.jpg",
    alt: "Losetas colocadas en el lateral de una pileta",
    layout: "vertical",
  },
];

export const services = [
  {
    id: "estructuras",
    title: "Estructuras y obra gruesa",
    description:
      "Trabajos de construcción y ejecución de estructuras, desde las fundaciones hasta el desarrollo de la obra gruesa.",
    items: [
      "Zapatas para columnas",
      "Cimiento y capahiladora",
      "Encofrados y encadenados",
    ],
  },
  {
    id: "mamposteria",
    title: "Mampostería, revoques y terminaciones",
    description:
      "Construcción de paredes, aplicación de revoques y ejecución de terminaciones interiores y exteriores.",
    items: [
      "Paredes con distintos tipos de ladrillos",
      "Revoques gruesos y finos",
      "Colocación de cerámica y porcelanato",
    ],
  },
  {
    id: "refacciones",
    title: "Refacciones y trabajos complementarios",
    description:
      "Trabajos de renovación, instalación y mejora para adaptar los espacios a cada necesidad.",
    items: [
      "Colocación de abertura",
      "Trabajos en Durlock",
      "Pintura",
      "Refacciones y remodelaciones",
    ],
  },
] as const;
