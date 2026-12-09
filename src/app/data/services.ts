
export const WHATSAPP_NUMBER = "221786346377"; 
export const WHATSAPP_NUMBER2 = "221776913230"; 

export type Service = {
  name: string;
  price: string;
  description?: string;
};

export type ServiceGroup = {
  title: string;
  description?: string;
  services: Service[];
};



export type ServiceCategory = {
  title: string;
  groups: ServiceGroup[];
};

// ======================================================
// 1. FORFAITS INDIVIDUELS
// ======================================================

export const forfaitsIndividuelsGroups: ServiceGroup[] = [
  {
    title: "Hammam",
    services: [
      {
        name: "Hammam classic + Savonnage",
        price: "30 000 FCFA",
      },
      {
        name: "Hammam + Enveloppement + Massage 1h de temps",
        price: "85 000 FCFA",
      },
      {
        name: "Hammam + soin de visage + Massage",
        price: "95 000 FCFA",
      },
      {
        name: "Hammam + Pédicure Manucure + Soin de visage",
        price: "80 000 FCFA",
      },
      {
        name: "Hammam + Enveloppement",
        price: "55 000 FCFA",
      },
      {
        name: "Hammam + Massage 1h de temps",
        price: "60 000 FCFA",
      },
      
      {
        name: "Gommage corps + Massage 1h de temps + Enveloppement",
        price: "70 000 FCFA",
      },
      {
        name: "Massage (30mn) + Pédicure Manucure",
        price: "35 000 FCFA",
      },
      {
        name: "Hammam + Enveloppement + Soin de visage + Massage + Pedicure Manucure",
        price: "130 000 FCFA",
      },
    ],
  },
  {
    title: "Hammam Duo",
    services: [
      {
        name: "Hammam + Enveloppement duo",
        price: "110 000 FCFA",
      },
      {
        name: "Hammam + Massage 1h de temps",
        price: "120 000 FCFA",
      },
      {
        name: "Hammam + Pedicure Manucure + Massage 1h de temps duo",
        price: "160 000 FCFA",
      },
      {
        name: "Hammam + Enveloppement + Massage 1h de temps duo",
        price: "170 000 FCFA",
      },
      {
        name: "Gommage corps + Massage duo",
        price: "100 000 FCFA",
      },
      {
        name: "Hammam + Massage 1h + soin de visage + enveloppement duo",
        price: "230 000 FCFA",
      },
      
      {
        name: "Gommage corps + Massage 1h + soin de visage + Enveloppement duo",
        price: "230 000 FCFA",
      },
  
    ],
  },
];

// ======================================================
// 2. SOINS INTIMES
// ======================================================

export const soinsIntimesGroups: ServiceGroup[] = [
  {
    title: "Soins Intimes",
    services: [
      {
        name: "Soin vajacial",
        price: "35 000 FCFA",
      },
      {
        name: "Soin vajacial + épilation",
        price: "50 000 FCFA",
      },
      {
        name: "Soin aisselles sans épilation",
        price: "20 000 FCFA",
      },
      {
        name: "Soin aisselles + épilation",
        price: "25 000 FCFA",
      },
      {
        name: "Soin dos",
        price: "30 000 FCFA",
      },
      {
        name: "Piercing avec boucle",
        price: "35 000 FCFA",
      },
      {
        name: "Bijoux dentaire",
        price: "15 000 FCFA",
      },
    ],
  },
];

// ======================================================
// 3. EXTENSION DE CILS (TEINTURE)
// ======================================================

export const extensionCilsGroups: ServiceGroup[] = [
  {
    title: "Extension de Cils",
    services: [
      {
        name: "Extension de cils classic",
        price: "35 000 FCFA",
      },
      {
        name: "Réhaussement des cils",
        price: "35 000 FCFA",
      },
      {
        name: "Volume russe",
        price: "50 000 FCFA",
      },
      {
        name: "Méga volume russe",
        price: "60 000 FCFA",
      },
      {
        name: "Remplissage 15 jours",
        price: "20 000 FCFA",
      },
      {
        name: "Dépose cils",
        price: "10 000 FCFA",
      },
      {
        name: "Cils normal",
        price: "10 000 FCFA",
      },
    ],
  },
  {
    title: "teinture cils ou sourcils",
    services: [
      {
        name: "Teinture cils",
        price: "8 000 FCFA",
      },
      {
        name: "Henné brown sans épilation",
        price: "15 000 FCFA",
      },
      {
        name: "Épilation sourcils + henné brown",
        price: "20 000 FCFA",
      },
    ],
  },
];

// ======================================================
// 4. MAQUILLAGES
// ======================================================

export const maquillagesGroups: ServiceGroup[] = [
  {
    title: "Maquillages Permanents, Make up, Tattouages",
    services: [
      {
        name: "Microshading",
        price: "100 000 FCFA",
      },
      {
        name: "Microblanding",
        price: "100 000 FCFA",
      },
      {
        name: "Retouche (1 mois après)",
        price: "30 000 FCFA",
      },
      {
        name: "Candy lips",
        price: "150 000 FCFA",
      },
      
      {
        name: "Grain de beauté",
        price: "30 000 FCFA",
      },
    ],
  },
  
];


// ======================================================
// 4. MAQUILLAGES
// ======================================================

export const maquillagesMakeGroups: ServiceGroup[] = [
  
  {
    title: "Maquillages Make up",
    services: [
      {
        name: "Maquillage Jour",
        price: "35 000 FCFA",
      },
      {
        name: "Maquillage soirée",
        price: "40 000 FCFA",
      },
      {
        name: "Maquillage Mariée",
        price: "120 000 FCFA",
      },
      {
        name: "Maquillage Mariée Domicile/Hotel",
        price: "170 000 FCFA",
      },
    ],
  },
];





// ======================================================
// 5. BLANCHISSEMENT DENTAIRE
// ======================================================

export const blanchissementDentaireGroups: ServiceGroup[] = [
  {
    title: "Electrolyse (Epilation Definitive)",

    description: "L’électrolyse est une méthode d’épilation permanente qui vise à éliminer définitivement les poils non désirés. Contrairement à d’autres méthodes temporaires d’épilation, telles que le rasage, l’épilation à la cire ou le laser, l’électrolyse détruit le follicule pileux, ce qui empêche la repousse des poils. Bien que plusieurs séances puissent être nécessaires pour traiter efficacement une zone donnée en raison de la croissance cyclique des poils, l’objectif final de l’électrolyse est l’élimination permanente des poils.",

    services: [
      {
        name: "15 minutes",
        price: "15 000 FCFA",
      },
      {
        name: "30 minutes",
        price: "25 000 FCFA",
      },
      {
        name: "1 heure",
        price: "45 000 FCFA",
      },
    ],
  },
];

// ======================================================
// 6. LASER (TARIFS ET FORFAITS)
// ======================================================

export const laserGroups: ServiceGroup[] = [
  {
    title: "Epilation Laser",
    services: [
      { name: "Lèvre supérieures", price: "20 000 FCFA" },
      { name: "Joues", price: "30 000 FCFA" },
      { name: "Menton", price: "30 000 FCFA" },
      { name: "Aisselles", price: "40 000 FCFA" },
      { name: "Avant bras", price: "35 000 FCFA" },
      { name: "Fesses", price: "35 000 FCFA" },
      { name: "Bas du dos", price: "50 000 FCFA" },
      { name: "Bras entiers", price: "80 000 FCFA" },
      { name: "Demi-bras", price: "40 000 FCFA" },
      { name: "Cuisses", price: "85 000 FCFA" },
      { name: "Maillot échancré", price: "45 000 FCFA" },
      { name: "Maillot classic", price: "45 000 FCFA" },
      { name: "Maillot brésilien", price: "65 000 FCFA" },
      { name: "Maillot intégral", price: "80 000 FCFA" },
      { name: "Torse / Dos", price: "90 000 FCFA" },
      { name: "Jambes complètes", price: "125 000 FCFA" },
    ],
  },
  {
    title: "Forfaits Laser",
    services: [
      {
        name: "Aisselles + maillot intégral+ jambe complet",
        price: "195 000 FCFA",
      },
      {
        name: "Aisselles +maillot simple +demi jambe",
        price: "120 000 FCFA",
      },
      {
        name: "Aisselles +maillot Brésilien + demi bras",
        price: "200 000 FCFA",
      },
      {
        name: "Aisselles +maillot intégral +demi jambe +bras entier",
        price: "200 000 FCFA",
      },
      
      {
        name: "Aisselles +maillot intégral +bras entier +jambe entier",
        price: "230 000 FCFA",
      },
    ],
  },
];


// ======================================================
// 7. Cyre (TARIFS ET FORFAITS)
// ======================================================

export const laserCyreGroups: ServiceGroup[] = [
  {
    title: "Epilation Cyre Chaude",
    services: [
      { name: "Epilation sourcils", price: "7000 FCFA" },
      { name: "Epilation Lèvre supérieures", price: "3000 FCFA" },
      { name: "Epilation Narines", price: "3000 FCFA" },
      { name: "Epilation Menton", price: "5000 FCFA" },
      { name: "Epilation Visage Complet", price: "15 000 FCFA" },
      { name: "Epilation Demi-bras", price: "8000 FCFA" },
      { name: "Epilation Bras entiers", price: "10 000 FCFA" },
      { name: "Epilation Aisselles", price: "5000 FCFA" },
      { name: "Epilation Fesses", price: "8000 FCFA" },
      { name: "Epilation Ventre", price: "5000 FCFA" },
      { name: "Epilation Bas du dos", price: "7000 FCFA" },
      { name: "Epilation Dos Complet", price: "10 000 FCFA" },
      { name: "Epilation Demi-jambes", price: "8000 FCFA" },
      { name: "Epilation Cuisses", price: "10 000 FCFA" },
      { name: "Epilation Jambes Entières", price: "15 000 FCFA" },


      { name: "Maillot simple", price: "8000 FCFA" },
   
      { name: "Maillot brésilien", price: "10 000 FCFA" },
      { name: "Maillot intégral", price: "20 000 FCFA" },
      { name: "Forfaits (aisselles, demi-bras, demi-jambes, maillot brésilien)", price: "30 000 FCFA" },
      { name: "Forfaits (aisselles), bras-entier, jambes-entieres, maillot intégral", price: "48 000 FCFA" },
    ],
  },
  {
    title: "Epilation Homme",
    services: [
      {
        name: "Sourcils",
        price: "8000 FCFA",
      },
      {
        name: "Narines",
        price: "5000 FCFA",
      },
      {
        name: "Aisselles",
        price: "7000 FCFA",
      },
      {
        name: "Demi-jambes",
        price: "10 000 FCFA",
      },
      
      {
        name: "Dos",
        price: "15 000 FCFA",
      },
      {
        name: "Jambes Entières",
        price: "18 000 FCFA",
      },
      {
        name: "Epilation Beauty",
        price: "25 000 FCFA",
      },
    ],
  },
];

// ======================================================
// 8. MASSAGES RELAXANTS
// ======================================================

export const massagesRelaxantsGroups: ServiceGroup[] = [
  {
    title: "Massages Relaxants",
    services: [
      { name: "Bien être", price: "30 000 FCFA" },
      { name: "Californien", price: "35 000 FCFA" },
      { name: "Anti-Stress", price: "30 000 FCFA" },
      { name: "Tonique", price: "35 000 FCFA" },
      { name: "Pierre chaude relaxant", price: "35 000 FCFA" },
      { name: "Pierre chaude tonique", price: "40 000 FCFA" },
      { name: "Serviette chaude", price: "35 000 FCFA" },
      { name: "Serviette chaude tonique", price: "40 000 FCFA" },
      { name: "Amincissant", price: "30 000 FCFA" },
      { name: "Madero thérapie", price: "35 000 FCFA" },
      { name: "Lipocavitation", price: "35 000 FCFA" },
      { name: "Thérapeutique", price: "50 000 FCFA" },
      { name: "Massage dos (30mn)", price: "20 000 FCFA" },
      { name: "Drainage jambe lourde (30mn)", price: "20 000 FCFA" },
      { name: "Drainage corps", price: "50 000 FCFA" },
    ],
  },
  {
    title: "Cures de 10 séances",
    services: [
      {
        name: "Cure 10 séances post opération",
        price: "250 000 FCFA",
      },
      {
        name: "Cure 10 séances amincissant",
        price: "250 000 FCFA",
      },
      {
        name: "Cure 10 séances lipocavitation",
        price: "300 000 FCFA",
      },
      {
        name: "Cure 10 séances madero thérapie",
        price: "300 000 FCFA",
      },
    ],
  },
];

// ======================================================
// 9. ONGLERIE (DÉPOSE VERNIS ET ONGLE)
// ======================================================

export const onglerieGroups: ServiceGroup[] = [
  {
    title: "Onglerie",
    services: [
      { name: "Décoration Ongle", price: "3 000 FCFA" },
      { name: "Pose Gel sur ongle naturel", price: "10 000 FCFA" },
      {
        name: "Pose Gel sur ongle naturel / semi permanent",
        price: "15 000 FCFA",
      },
      { name: "Pose résine sur ongle naturel", price: "10 000 FCFA" },
      {
        name: "Pose résine sur ongle naturel / semi permanent",
        price: "15 000 FCFA",
      },
      {
        name: "Pose chablon sur ongle naturel / semi permanent",
        price: "15 000 FCFA",
      },
      {
        name: "Pose Gel et capsule faux ongle et semi permanent",
        price: "25 000 FCFA",
      },
      {
        name: "Pose résine et capsule faux ongle et semi permanent mains ou pieds",
        price: "25 000 FCFA",
      },
      {
        name: "Pose chablon et semi permanent",
        price: "15 000 FCFA",
      },
      {
        name: "Remplissage gel ou résine",
        price: "20 000 FCFA",
      },
    ],
  },
  {
    title: "Dépose vernis et ongle",
    services: [
      {
        name: "Dépose semi permanent mains ou pieds",
        price: "3 000 FCFA",
      },
      {
        name: "Dépose capsule faux ongle mains ou pieds",
        price: "5 000 FCFA",
      },
      {
        name: "Dépose gel ou résine ou chablon",
        price: "10 000 FCFA",
      },
    ],
  },
];

// ======================================================
// 10. MANUCURE-PÉDICURE / HOMME
// ======================================================

export const manicurePedicureHommeGroups: ServiceGroup[] = [
  {
    title: "Manucure-Pédicure / Homme",
    services: [
      { name: "Manucure Simple", price: "8 000 FCFA" },
      { name: "Pédicure Simple", price: "15 000 FCFA" },
      { name: "Manucure / Pédicure", price: "20 000 FCFA" },
      
      {
        name: "Pédicure Detoxe des ondes negatifs",
        price: "25 000 FCFA",
      },
       { name: "Pédicure Therapeutique", price: "25 000 FCFA" },
      { name: "Pédicure Hydratant", price: "25 000 FCFA" },
      { name: "Pédicure Anti-cravasse", price: "25 000 FCFA" },
    ],
  },  
];

// ======================================================
// 11. PÉDICURE - MANUCURE
// ======================================================

export const pediManiGroups: ServiceGroup[] = [
  {
    title: "Manucure-Pédicure / Femme",
    services: [
      { name: "Manucure Sans Vernis", price: "5 000 FCFA" },
      { name: "Manucure Hydratant", price: "10 000 FCFA" },
      { name: "Manucure éclaircissante", price: "10 000 FCFA" },
      { name: "Pédicure hydratant", price: "20 000 FCFA" },
      { name: "Pédicure paraffine lavande", price: "20 000 FCFA" },
      { name: "Pédicure / Manucure Simple", price: "15 000 FCFA" },
      {
        name: "Pédicure / Manucure / Vernis Simple",
        price: "20 000 FCFA",
      },
      {
        name: "Pédicure / Manucure / henné",
        price: "20 000 FCFA",
      },
      { name: "Pédicure Anti-crevasse", price: "20 000 FCFA" },
      { name: "Pédicure Thérapeutique", price: "20 000 FCFA" },
      {
        name: "Pédicure Detoxe des ondes negatifs",
        price: "20 000 FCFA",
      },
      { name: "Pose Vernis Simple (Mains ou Pieds) ", price: "3 000 FCFA" },
      { name: "Pose Vernis Semi Permanent (Mains ou Pieds)", price: "5 000 FCFA" },
      { name: "Pose Henné (Mains ou Pieds)", price: "3 000 FCFA" },
      
      {
        name: "Pédicure avec semi permanent",
        price: "15 000 FCFA",
      },
      {
        name: "Pédicure / Manucure / Semi permanent",
        price: "25 000 FCFA",
      },
      { name: "Paraffine Mains", price: "5 000 FCFA" },
      { name: "Paraffine Pieds", price: "8 000 FCFA" },
      {
        name: "Pose vernis semi permanent mains ou pieds",
        price: "5 000 FCFA",
      },
      {
        name: "Pose vernis semi permanent mains et pieds",
        price: "10 000 FCFA",
      },
      {
        name: "Pose vernis simple et french mains ou pieds",
        price: "5 000 FCFA",
      },
      {
        name: "Pose vernis permanent et french mains ou pieds",
        price: "10 000 FCFA",
      },
      {
        name: "Pose capsule faux ongle et vernis simple",
        price: "13 000 FCFA",
      },
      {
        name: "Pose capsule faux ongle / semi permanent",
        price: "15 000 FCFA",
      },
      {
        name: "Pose capsule faux ongle / french permanent",
        price: "20 000 FCFA",
      },
    ],
  },
];


// ======================================================
// 11. PÉDICURE - MANUCURE
// ======================================================

export const electrolyse: ServiceGroup[] = [
  {
    title: "Manucure-Pédicure / Femme",
    services: [
      { name: "Electrolyse (Epilation Definitive)", price: "000 000 FCFA" },
    ],
  },
];


// ======================================================
// 12. SOINS DE VISAGE
// ======================================================

export const soinsVisageGroups: ServiceGroup[] = [
  // CLASSIC
  {
    title: "Classic",
    services: [
      { name: "Soin classic", price: "30 000 FCFA" },
      { name: "Soin hydra facial", price: "50 000 FCFA" },
    ],
  },

  // PEAU TERNES
  {
    title: "Peau ternes",
    services: [
      { name: "Soin vitamine C", price: "35 000 FCFA" },
      {
        name: "Shaker Extrait de carottes glow",
        price: "50 000 FCFA",
      },
      { name: "Shaker sublime or", price: "50 000 FCFA" },
      { name: "Shaker anti-pollution", price: "45 000 FCFA" },
      { name: "Thermique antitaches", price: "50 000 FCFA" },
      { name: "Feuille collagène éclat", price: "50 000 FCFA" },
      {
        name: "Feuille extrait lumière collagène",
        price: "50 000 FCFA",
      },
      { name: "Soin peeling anti-acné", price: "60 000 FCFA" },
      { name: "Soin peeling anti-tache", price: "60 000 FCFA" },
      { name: "Soin BB glow", price: "50 000 FCFA" },
      { name: "Dermaplaning", price: "50 000 FCFA" },
      { name: "Microdermabrasion", price: "60 000 FCFA" },
      { name: "Soin microneedling", price: "70 000 FCFA" },
    ],
  },

  // PEAU GRASSES
  {
    title: "Peau grasses",
    services: [
      {
        name: "Soin pureté aux herbes aromatique",
        price: "50 000 FCFA",
      },
      { name: "Shaker concombre", price: "45 000 FCFA" },
    ],
  },

  // PEAUX SENSIBLES / SÈCHES
  {
    title: "Peaux sensibles / sèches",
    services: [
      { name: "Diagnostic visage", price: "10 000 FCFA" },
      { name: "Calendula", price: "35 000 FCFA" },
      { name: "Shaker cranberry", price: "45 000 FCFA" },
      { name: "Shaker aloès", price: "50 000 FCFA" },
    ],
  },

  // HYDRATANTS PROFONDS
  {
    title: "Hydratants profonds",
    services: [
      {
        name: "Soin d'hydratation en profondeur",
        price: "40 000 FCFA",
      },
      {
        name: "Shaker acide hyaluronique",
        price: "50 000 FCFA",
      },
      {
        name: "Soin acide hyaluronique",
        price: "55 000 FCFA",
      },
      {
        name: "Lissant intensif + acide hyaluronique",
        price: "60 000 FCFA",
      },
      {
        name: "Feuille collagène à l'acide hyaluronique",
        price: "60 000 FCFA",
      },
    ],
  },

  // ANTI-ÂGES
  {
    title: "Anti-âges",
    services: [
      { name: "Soin contour des yeux", price: "25 000 FCFA" },
      
      { name: "Shaker Kiwi", price: "45 000 FCFA" },
      { name: "Pure énergie caviar", price: "60 000 FCFA" },
      {
        name: "Feuille collagène à l'extrait de caviar",
        price: "60 000 FCFA",
      },
      {
        name: "Soin caviar, 2 masques",
        price: "85 000 FCFA",
      },
    ],
  },
];



// ======================================================
// 13. Enveloppements du corps
// ======================================================

export const enveloppes: ServiceGroup[] = [
  {
    title: "Enveloppements du corps",
    services: [
      { name: "Fruit Rouge", price: "25 000 FCFA" },
      { name: "Rhassoul Miel Citron", price: "25 000 FCFA" },
      { name: "Rhassoul Fleur d'Orange", price: "25 000 FCFA" },
      
      {
        name: "Argile Rouge",
        price: "25 000 FCFA",
      },
       { name: "Argile Verte", price: "25 000 FCFA" },
      { name: "Argile Blanche", price: "25 000 FCFA" },
      { name: "Argile Verte-Menthe", price: "25 000 FCFA" },
      { name: "Nila", price: "30 000 FCFA" },
      { name: "Poudre d'Or", price: "30 000 FCFA" },
    ],
  },  
];


// ======================================================
// 14. Enveloppements du corps
// ======================================================

export const gommages: ServiceGroup[] = [
  {
    title: "Gommages",
    services: [
      { name: "Sable du desert", price: "20 000 FCFA" },
      { name: "A la pierre", price: "20 000 FCFA" },
      { name: "Au café", price: "20 000 FCFA" },
      { name: "Au sel argume", price: "20 000 FCFA" },
      { name: "A la fleur d'orange", price: "20 000 FCFA" },

      { name: "Coco Argan", price: "20 000 FCFA" },
      {
        name: "Vitamine C",
        price: "30 000 FCFA",
      },
       { name: "4 * 4 Gold", price: "35 000 FCFA" },
      { name: "Eclaircissant", price: "50 000 FCFA" },
      
    ],
  },  
];

// ======================================================
// CATALOGUE COMPLET DES SERVICES
// ======================================================

export const serviceCategories: ServiceCategory[] = [
  {
    title: "Hammam et Hammam Duo",
    groups: forfaitsIndividuelsGroups,
  },
  {
    title: "Soins Intimes",
    groups: soinsIntimesGroups,
  },
  {
    title: "Extension de Cils et Teinture",
    groups: extensionCilsGroups,
  },
  {
    title: "Maquillages Permanents, Tattouages",
    groups: maquillagesGroups,
  },
  {
    title: "Make up",
    groups: maquillagesMakeGroups,
  },
  {
    title: "Electrolyse (Epilation Definitive)",
    groups: blanchissementDentaireGroups,
  },
  {
    title: "Epilation Laser",
    groups: laserGroups,
  },
  {
    title: "Epilation Cyre Chaude",
    groups: laserCyreGroups,
  },
  {
    title: "Massage Relaxants",
    groups: massagesRelaxantsGroups,
  },
  {
    title: "Onglerie (Dépose vernis et ongle)",
    groups: onglerieGroups,
  },
  {
    title: "Pedicure Manicure Homme",
    groups: manicurePedicureHommeGroups,
  },
  {
    title: "Pedicure Manicure Femme",
    groups: pediManiGroups,
  },
  {
    title: "Soins de visage",
    groups: soinsVisageGroups,
  },

  {
    title: "Enveloppements du corps",
    groups: enveloppes,
  },
  {
    title: "Gommages",
    groups: gommages,
  },
];

// ======================================================
// FONCTION UTILITAIRE : RECHERCHER UNE CATÉGORIE
// ======================================================

export const getServiceCategory = (title: string) => {
  return serviceCategories.find(
    (category) =>
      category.title.toLowerCase() === title.toLowerCase()
  );
};

// ======================================================
// FONCTION UTILITAIRE : RECHERCHER UN SERVICE
// ======================================================

export const getServiceByName = (name: string) => {
  for (const category of serviceCategories) {
    for (const group of category.groups) {
      const service = group.services.find(
        (item) => item.name.toLowerCase() === name.toLowerCase()
      );

      if (service) {
        return {
          category: category.title,
          group: group.title,
          ...service,
        };
      }
    }
  }

  return undefined;
};
