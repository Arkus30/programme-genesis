// ============================================================
//  PROGRAMME GENESIS — Données des zones
//  Modifie ce fichier pour mettre à jour les statuts, nombres, etc.
// ============================================================

const ZONES = [
  // ========== ZONE HUMAINE / HQ ==========
  {
    id: "visitor-center",
    name: "Visitor Center",
    type: "Bâtiment",
    category: "zone-humaine",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Centre d'accueil principal des visiteurs.",
    // Positions relatives (en % de l'image) — à ajuster quand la vraie carte arrivera
    x: 42, y: 38, w: 8, h: 7
  },
  {
    id: "security-hq",
    name: "Security HQ",
    type: "Bâtiment",
    category: "zone-humaine",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Quartier général de la sécurité du parc.",
    x: 32, y: 42, w: 7, h: 6
  },
  {
    id: "ranger-station",
    name: "Ranger Station",
    type: "Bâtiment",
    category: "zone-humaine",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Station des rangers.",
    x: 30, y: 52, w: 7, h: 5
  },
  {
    id: "helipad",
    name: "Héliport",
    type: "Infrastructure",
    category: "zone-humaine",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Héliport principal.",
    x: 34, y: 60, w: 6, h: 5
  },
  {
    id: "main-gate",
    name: "Main Gate",
    type: "Infrastructure",
    category: "zone-humaine",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Porte principale d'accès au parc.",
    x: 44, y: 48, w: 6, h: 4
  },
  {
    id: "main-street",
    name: "Main Street",
    type: "Zone publique",
    category: "zone-humaine",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Artère principale du complexe.",
    x: 42, y: 52, w: 8, h: 5
  },
  {
    id: "research-lab",
    name: "Research Lab",
    type: "Bâtiment",
    category: "zone-humaine",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Laboratoire de recherche principal.",
    x: 52, y: 50, w: 7, h: 6
  },
  {
    id: "genetics-facility",
    name: "Genetics Facility",
    type: "Bâtiment",
    category: "zone-humaine",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Installation de génétique avancée.",
    x: 62, y: 52, w: 8, h: 6
  },
  {
    id: "resort-hotels",
    name: "Resort & Hotels",
    type: "Zone publique",
    category: "zone-humaine",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Complexes hôteliers et resorts.",
    x: 55, y: 32, w: 10, h: 6
  },
  {
    id: "lagoon",
    name: "Lagoon",
    type: "Zone aquatique",
    category: "zone-humaine",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Lagon artificiel du complexe.",
    x: 60, y: 40, w: 10, h: 8
  },

  // ========== ENCLOS FERMÉS ==========
  {
    id: "bassin-mosasaurus",
    name: "Bassin Mosasaurus",
    type: "Enclos",
    category: "enclos",
    status: "Actif",
    dinos: 0,
    species: ["Mosasaurus"],
    notes: "Bassin de confinement pour Mosasaurus.",
    x: 70, y: 42, w: 8, h: 7
  },
  {
    id: "enclo-atrociraptors",
    name: "Enclos des Atrociraptors",
    type: "Enclos",
    category: "enclos",
    status: "Actif",
    dinos: 0,
    species: ["Atrociraptor"],
    notes: "Enclos sécurisé pour meute d'Atrociraptors.",
    x: 25, y: 35, w: 8, h: 7
  },
  {
    id: "enclos-tarbosaure",
    name: "Enclos Tarbosaure",
    type: "Enclos",
    category: "enclos",
    status: "Actif",
    dinos: 0,
    species: ["Tarbosaurus"],
    notes: "Enclos du Tarbosaure.",
    x: 68, y: 28, w: 8, h: 7
  },
  {
    id: "zone-hybride",
    name: "Zone Confiné Hybride",
    type: "Enclos",
    category: "enclos",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Zone de confinement pour spécimens hybrides. Accès hautement restreint.",
    x: 55, y: 58, w: 10, h: 7
  },
  {
    id: "hybrid-containment",
    name: "Hybrid Containment Area",
    type: "Enclos",
    category: "enclos",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Aire de confinement des hybrides.",
    x: 48, y: 62, w: 9, h: 6
  },
  {
    id: "tunnel-services",
    name: "Tunnel des Services",
    type: "Infrastructure",
    category: "enclos",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Réseau de tunnels de service sous le parc.",
    x: 40, y: 55, w: 6, h: 4
  },

  // ========== BIOME FORÊT ==========
  {
    id: "foret",
    name: "Forêt",
    type: "Biome",
    category: "biome-foret",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Biome forestier principal.",
    x: 18, y: 55, w: 10, h: 10
  },
  {
    id: "foret-profonde",
    name: "Forêt Profonde",
    type: "Biome",
    category: "biome-foret",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Zone non réclamée — Forêt profonde.",
    x: 10, y: 40, w: 10, h: 12
  },
  {
    id: "ruines-yliana",
    name: "Ruines Yliana",
    type: "Point d'intérêt",
    category: "biome-foret",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Ruines anciennes au cœur de la forêt.",
    x: 15, y: 48, w: 6, h: 5
  },
  {
    id: "vallee-foret",
    name: "Vallée",
    type: "Biome",
    category: "biome-foret",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Vallée forestière.",
    x: 22, y: 62, w: 8, h: 6
  },
  {
    id: "jungle",
    name: "Jungle",
    type: "Biome",
    category: "biome-foret",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Jungle dense non réclamée.",
    x: 8, y: 25, w: 12, h: 12
  },

  // ========== BIOME PLAINES ==========
  {
    id: "plaines-verdoyantes",
    name: "Plaines Verdoyantes",
    type: "Biome",
    category: "biome-plaines",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Vastes plaines verdoyantes.",
    x: 35, y: 25, w: 12, h: 8
  },
  {
    id: "zone-de-ponte",
    name: "Zone de Ponte",
    type: "Zone spéciale",
    category: "biome-plaines",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Zone dédiée à la ponte et à l'élevage.",
    x: 48, y: 22, w: 7, h: 5
  },

  // ========== BIOME MARÉCAGE ==========
  {
    id: "marais",
    name: "Marais",
    type: "Biome",
    category: "biome-marecage",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Zone marécageuse.",
    x: 75, y: 55, w: 10, h: 10
  },
  {
    id: "mangrove",
    name: "Mangrove",
    type: "Biome",
    category: "biome-marecage",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Mangrove non réclamée.",
    x: 80, y: 48, w: 8, h: 7
  },

  // ========== BIOME NEIGE ==========
  {
    id: "plaine-de-neige",
    name: "Plaine de Neige",
    type: "Biome",
    category: "biome-neige",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Plaines enneigées.",
    x: 55, y: 10, w: 12, h: 8
  },
  {
    id: "foret-enneigee",
    name: "Forêt Enneigée",
    type: "Biome",
    category: "biome-neige",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Forêt couverte de neige.",
    x: 42, y: 8, w: 10, h: 8
  },
  {
    id: "toundra",
    name: "Toundra",
    type: "Biome",
    category: "biome-neige",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Toundra non réclamée.",
    x: 65, y: 8, w: 10, h: 7
  },

  // ========== BIOME DÉSERTIQUE ==========
  {
    id: "canyon-brulant",
    name: "Canyon Brûlant",
    type: "Biome",
    category: "biome-desert",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Canyon aride et brûlant.",
    x: 78, y: 20, w: 10, h: 10
  },
  {
    id: "oasis",
    name: "Oasis",
    type: "Biome",
    category: "biome-desert",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Oasis non réclamée.",
    x: 85, y: 30, w: 6, h: 5
  },

  // ========== BIOME AQUATIQUE ==========
  {
    id: "riviere-profonde",
    name: "Rivière Profonde",
    type: "Biome",
    category: "biome-aquatique",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Cours d'eau principal de l'île.",
    x: 20, y: 18, w: 15, h: 6
  },
  {
    id: "grand-large",
    name: "Grand Large",
    type: "Biome",
    category: "biome-aquatique",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Eaux libres entourant l'île.",
    x: 88, y: 60, w: 10, h: 12
  },
  {
    id: "profondeurs-luminescentes",
    name: "Profondeurs Luminescentes",
    type: "Biome",
    category: "biome-aquatique",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Zone abyssale luminescente.",
    x: 90, y: 40, w: 8, h: 8
  },

  // ========== BIOME MONTAGNEUX / VOLCANIQUE ==========
  {
    id: "terre-de-feu",
    name: "Terre de Feu",
    type: "Biome",
    category: "biome-volcanique",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Zone volcanique active.",
    x: 50, y: 5, w: 10, h: 8
  },
  {
    id: "zone-montagneuse",
    name: "Zone Montagneuse",
    type: "Biome",
    category: "biome-volcanique",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Massif montagneux.",
    x: 60, y: 15, w: 10, h: 8
  },
  {
    id: "falaise",
    name: "Falaise",
    type: "Biome",
    category: "biome-volcanique",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Falaises escarpées.",
    x: 72, y: 12, w: 8, h: 6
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
const LAST_UPDATE = "2026-12-16";
