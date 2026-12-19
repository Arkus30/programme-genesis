// ============================================================
//  PROGRAMME GENESIS — Données des POI
// ============================================================

const ZONES = [
  // ===================== PARC CENTRAL (ACTIF) =====================
  {
    id: "visitor-center",
    name: "Visitor Center",
    type: "Bâtiment",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Centre d'accueil principal des visiteurs.",
    x: 47, y: 40, w: 5, h: 4
  },
  {
    id: "security-hq",
    name: "Security HQ",
    type: "Bâtiment",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Quartier général de la sécurité.",
    x: 41, y: 44, w: 5, h: 4
  },
  {
    id: "main-gate",
    name: "Main Gate",
    type: "Infrastructure",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Porte principale d'accès.",
    x: 48, y: 48, w: 5, h: 3
  },
  {
    id: "research-lab",
    name: "Research Lab",
    type: "Bâtiment",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Laboratoire de recherche.",
    x: 54, y: 46, w: 5, h: 4
  },
  {
    id: "genetics-facility",
    name: "Genetics Facility",
    type: "Bâtiment",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Installation de génétique.",
    x: 59, y: 50, w: 5, h: 4
  },
  {
    id: "helipad",
    name: "Héliport",
    type: "Infrastructure",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Héliport principal.",
    x: 38, y: 55, w: 5, h: 4
  },
  {
    id: "bassin-mosasaurus",
    name: "Bassin Mosasaurus",
    type: "Enclos",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: ["Mosasaurus"],
    notes: "Bassin de confinement.",
    x: 61, y: 40, w: 6, h: 5
  },
  {
    id: "enclo-atrociraptors",
    name: "Enclos Atrociraptors",
    type: "Enclos",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: ["Atrociraptor"],
    notes: "Enclos sécurisé.",
    x: 36, y: 42, w: 5, h: 5
  },
  {
    id: "enclos-tarbosaure",
    name: "Enclos Tarbosaure",
    type: "Enclos",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: ["Tarbosaurus"],
    notes: "Enclos du Tarbosaure.",
    x: 56, y: 36, w: 5, h: 5
  },
  {
    id: "zone-hybride",
    name: "Zone Confiné Hybride",
    type: "Enclos",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Confinement des hybrides. Accès restreint.",
    x: 50, y: 55, w: 6, h: 5
  },

  // ===================== FORÊT =====================
  {
    id: "foret",
    name: "Forêt",
    type: "POI",
    category: "biome-foret",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Zone forestière principale.",
    x: 22, y: 48, w: 5, h: 4
  },
  {
    id: "foret-profonde",
    name: "Forêt Profonde",
    type: "POI",
    category: "biome-foret",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Zone non réclamée.",
    x: 16, y: 42, w: 5, h: 4
  },
  {
    id: "ruines-yliana",
    name: "Ruines Yliana",
    type: "POI",
    category: "biome-foret",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Ruines anciennes.",
    x: 19, y: 52, w: 5, h: 4
  },
  {
    id: "vallee-foret",
    name: "Vallée",
    type: "POI",
    category: "biome-foret",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Vallée forestière.",
    x: 26, y: 54, w: 5, h: 4
  },
  {
    id: "clairiere",
    name: "Clairière",
    type: "POI",
    category: "biome-foret",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Clairière non réclamée.",
    x: 28, y: 46, w: 4, h: 3
  },

  // ===================== JUNGLE =====================
  {
    id: "jungle",
    name: "Jungle",
    type: "POI",
    category: "biome-jungle",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Jungle dense non réclamée.",
    x: 32, y: 64, w: 6, h: 5
  },

  // ===================== PLAINES =====================
  {
    id: "plaines-verdoyantes",
    name: "Plaines Verdoyantes",
    type: "POI",
    category: "biome-plaines",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Vastes plaines.",
    x: 68, y: 58, w: 6, h: 5
  },
  {
    id: "zone-de-ponte",
    name: "Zone de Ponte",
    type: "POI",
    category: "biome-plaines",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Zone de ponte.",
    x: 72, y: 52, w: 5, h: 4
  },
  {
    id: "plaine",
    name: "Plaine",
    type: "POI",
    category: "biome-plaines",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Plaine ouverte.",
    x: 74, y: 62, w: 5, h: 4
  },

  // ===================== DÉSERT =====================
  {
    id: "canyon-brulant",
    name: "Canyon Brûlant",
    type: "POI",
    category: "biome-desert",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Canyon aride.",
    x: 20, y: 70, w: 6, h: 5
  },
  {
    id: "oasis",
    name: "Oasis",
    type: "POI",
    category: "biome-desert",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Oasis non réclamée.",
    x: 26, y: 76, w: 5, h: 4
  },
  {
    id: "dune",
    name: "Dune",
    type: "POI",
    category: "biome-desert",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Dunes non réclamées.",
    x: 14, y: 75, w: 5, h: 4
  },

  // ===================== MARÉCAGE =====================
  {
    id: "marais",
    name: "Marais",
    type: "POI",
    category: "biome-marecage",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Zone marécageuse.",
    x: 76, y: 28, w: 5, h: 4
  },
  {
    id: "mangrove",
    name: "Mangrove",
    type: "POI",
    category: "biome-marecage",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Mangrove non réclamée.",
    x: 80, y: 34, w: 5, h: 4
  },

  // ===================== NEIGE =====================
  {
    id: "plaine-de-neige",
    name: "Plaine de Neige",
    type: "POI",
    category: "biome-neige",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Plaines enneigées.",
    x: 48, y: 14, w: 6, h: 4
  },
  {
    id: "foret-enneigee",
    name: "Forêt Enneigée",
    type: "POI",
    category: "biome-neige",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Forêt couverte de neige.",
    x: 41, y: 16, w: 5, h: 4
  },
  {
    id: "toundra",
    name: "Toundra",
    type: "POI",
    category: "biome-neige",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Toundra non réclamée.",
    x: 55, y: 12, w: 5, h: 4
  },

  // ===================== VOLCANIQUE =====================
  {
    id: "terre-de-feu",
    name: "Terre de Feu",
    type: "POI",
    category: "biome-volcanique",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Zone volcanique.",
    x: 31, y: 21, w: 9, h: 10
  },
  {
    id: "zone-montagneuse",
    name: "Zone Montagneuse",
    type: "POI",
    category: "biome-volcanique",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Massif montagneux.",
    x: 31, y: 10, w: 15, h: 10
  },
  {
    id: "falaise",
    name: "Falaise",
    type: "POI",
    category: "biome-volcanique",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Falaises escarpées.",
    x: 25, y: 26, w: 2, h: 10
  },

  // ===================== AQUATIQUE =====================
  {
    id: "grand-large",
    name: "Grand Large",
    type: "POI",
    category: "biome-aquatique",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Eaux libres.",
    x: 86, y: 48, w: 5, h: 5
  },
  {
    id: "profondeurs-luminescentes",
    name: "Profondeurs Luminescentes",
    type: "POI",
    category: "biome-aquatique",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Zone abyssale.",
    x: 84, y: 56, w: 5, h: 4
  },
  {
    id: "secteur-aqua",
    name: "Secteur Aqua",
    type: "POI",
    category: "biome-aquatique",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Secteur aquatique.",
    x: 79, y: 50, w: 5, h: 4
  }
];

const REPORTS = [
  {
    id: "rpt-003",
    title: "Incident - Fuite de confinement",
    date: "2026-12-15",
    author: "Security HQ",
    category: "incident",
    excerpt: "Brèche détectée dans l'enclos des Atrociraptors. Situation maîtrisée.",
    content: `
      <p><strong>Rapport d'incident n°47</strong></p>
      <p><u>Date :</u> 15 décembre 2026 — 03h42</p>
      <p><u>Localisation :</u> Enclos des Atrociraptors</p>
      <br>
      <p><strong>Résumé :</strong><br>
      Une brèche a été détectée sur la clôture est. Deux spécimens ont momentanément quitté la zone sécurisée.</p>
      <p><strong>Mesures prises :</strong></p>
      <ul>
        <li>Activation du protocole de confinement</li>
        <li>Équipes de rangers déployées</li>
        <li>Spécimens récupérés sans perte</li>
      </ul>
      <p><strong>Statut :</strong> <span style="color:#3dd68c">Résolu</span></p>
      <p><s>Ancienne évaluation de risque : Critique</s></p>
      <p>Zone concernée : <span class="censored">Coordonnées exactes classifiées</span></p>
    `
  }
];

const LAST_UPDATE = "2026-12-19";
