// ============================================================
//  PROGRAMME GENESIS — Données des POI
// ============================================================

const ZONES = [
  // ========== PARC CENTRAL (Actif) ==========
  {
    id: "visitor-center",
    name: "Visitor Center",
    type: "Bâtiment",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Centre d'accueil principal des visiteurs.",
    x: 48, y: 42, w: 5, h: 4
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
    x: 42, y: 45, w: 5, h: 4
  },
  {
    id: "ranger-station",
    name: "Ranger Station",
    type: "Bâtiment",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Station des rangers.",
    x: 40, y: 52, w: 5, h: 4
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
    x: 38, y: 58, w: 5, h: 4
  },
  {
    id: "main-gate",
    name: "Main Gate",
    type: "Infrastructure",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Porte principale d'accès au parc.",
    x: 48, y: 50, w: 5, h: 3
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
    x: 55, y: 48, w: 5, h: 4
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
    x: 60, y: 52, w: 5, h: 4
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
    x: 62, y: 42, w: 6, h: 5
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
    x: 35, y: 40, w: 5, h: 5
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
    x: 58, y: 35, w: 5, h: 5
  },
  {
    id: "zone-hybride",
    name: "Zone Confiné Hybride",
    type: "Enclos",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Confinement des spécimens hybrides. Accès restreint.",
    x: 52, y: 58, w: 6, h: 5
  },

  // ========== BIOME FORÊT (Inactif) ==========
  {
    id: "foret",
    name: "Forêt",
    type: "POI",
    category: "biome-foret",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Zone forestière principale.",
    x: 22, y: 48, w: 6, h: 5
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
    x: 15, y: 42, w: 6, h: 5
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
    x: 18, y: 52, w: 5, h: 4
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
    x: 25, y: 55, w: 5, h: 4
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
    x: 28, y: 45, w: 5, h: 4
  },

  // ========== BIOME JUNGLE (Inactif) ==========
  {
    id: "jungle",
    name: "Jungle",
    type: "POI",
    category: "biome-jungle",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Jungle dense non réclamée.",
    x: 30, y: 65, w: 7, h: 6
  },

  // ========== BIOME PLAINES (Inactif) ==========
  {
    id: "plaines-verdoyantes",
    name: "Plaines Verdoyantes",
    type: "POI",
    category: "biome-plaines",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Vastes plaines.",
    x: 68, y: 58, w: 7, h: 5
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
    x: 75, y: 62, w: 5, h: 4
  },

  // ========== BIOME DÉSERTIQUE (Inactif) ==========
  {
    id: "canyon-brulant",
    name: "Canyon Brûlant",
    type: "POI",
    category: "biome-desert",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Canyon aride.",
    x: 18, y: 72, w: 7, h: 6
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
    x: 25, y: 78, w: 5, h: 4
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
    x: 12, y: 78, w: 6, h: 5
  },

  // ========== BIOME MARÉCAGE (Inactif) ==========
  {
    id: "marais",
    name: "Marais",
    type: "POI",
    category: "biome-marecage",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Zone marécageuse.",
    x: 78, y: 28, w: 6, h: 5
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
    x: 82, y: 35, w: 5, h: 4
  },

  // ========== BIOME NEIGE (Inactif) ==========
  {
    id: "plaine-de-neige",
    name: "Plaine de Neige",
    type: "POI",
    category: "biome-neige",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Plaines enneigées.",
    x: 48, y: 12, w: 7, h: 5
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
    x: 40, y: 15, w: 6, h: 5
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
    x: 55, y: 10, w: 6, h: 5
  },

  // ========== BIOME VOLCANIQUE (Inactif) ==========
  {
    id: "terre-de-feu",
    name: "Terre de Feu",
    type: "POI",
    category: "biome-volcanique",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Zone volcanique.",
    x: 18, y: 18, w: 7, h: 6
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
    x: 25, y: 12, w: 6, h: 5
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
    x: 12, y: 25, w: 5, h: 5
  },

  // ========== BIOME AQUATIQUE (Inactif) ==========
  {
    id: "grand-large",
    name: "Grand Large",
    type: "POI",
    category: "biome-aquatique",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Eaux libres.",
    x: 88, y: 45, w: 6, h: 6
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
    x: 85, y: 55, w: 6, h: 5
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
    x: 80, y: 48, w: 5, h: 4
  }
];

// ============================================================
//  Rapports / Archives (vide pour l'instant)
//  Ajoute des objets ici pour les faire apparaître dans l'onglet Archives
// ============================================================
const REPORTS = [
  // Exemple de structure (décommente pour tester) :
  /*
  {
    id: "rpt-001",
    title: "Rapport de sécurité — Inspection hebdomadaire",
    date: "2026-12-10",
    author: "Security HQ",
    category: "securite",
    excerpt: "Inspection de routine des enclos principaux. Aucune anomalie détectée.",
    content: "Contenu complet du rapport..."
  }
  */
];

// Date de dernière mise à jour affichée dans le footer
const LAST_UPDATE = "2026-12-18";
