const ZONES = [
  // ===================== PARC CENTRAL =====================
  {
    id: "visitor-center",
    name: "Centre Visiteur",
    type: "Bâtiment",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Centre d'accueil principal des visiteurs.",
    x: 47, y: 38, w: 7, h: 7
  },
  {
    id: "security-hq",
    name: "Complexe Arkan Robotics",
    type: "Bâtiment",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Quartier général de Arkan Robotics sur l'île.",
    x: 41, y: 44, w: 5, h: 4
  },
  {
    id: "main-gate",
    name: "Entrée principale visiteurs",
    type: "Infrastructure",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Porte principale d'accès aux visiteurs depuis le port.",
    x: 50, y: 52, w: 5, h: 3
  },
  {
    id: "research-lab",
    name: "Laboratoire de recherche",
    type: "Bâtiment",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Laboratoire de recherche de Genesis Corp.",
    x: 54, y: 46, w: 5, h: 4
  },
  {
    id: "genetics-facility",
    name: "Laboratoire de génétique",
    type: "Bâtiment",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Installation de recherches génétique Genesis.",
    x: 60, y: 48, w: 5, h: 4
  },
  {
    id: "helipad",
    name: "Héliport",
    type: "Infrastructure",
    category: "parc-central",
    status: "Maintenance",
    dinos: 0,
    species: [],
    notes: "Héliport principal.",
    x: 45, y: 52, w: 4, h: 4
  },
  {
    id: "bassin-mosasaurus",
    name: "Bassin Mosasaurus",
    type: "Enclos",
    category: "parc-central",
    status: "Turbulences",
    dinos: 1,
    species: ["Mosasaurus"],
    notes: "Bassin de confinement.",
    x: 57, y: 39, w: 7, h: 6
  },
  {
    id: "enclo-atrociraptors",
    name: "Enclos Atrociraptors",
    type: "Enclos",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: ["Atrociraptor"],
    notes: "Enclos sécurisé des Atrociraptors.",
    x: 41, y: 37, w: 5, h: 5
  },
  {
    id: "enclos-tarbosaure",
    name: "Enclos Tarbosaure",
    type: "Enclos",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: ["Tarbosaurus"],
    notes: "Enclos sécurisé des Tarbosaures.",
    x: 56, y: 33, w: 5, h: 5
  },
  {
    id: "zone-hybride",
    name: "Enclos Hybrides",
    type: "Enclos",
    category: "parc-central",
    status: "Actif",
    dinos: 0,
    species: [],
    notes: "Confinement des hybrides. Accès restreint.",
    x: 48, y: 32, w: 6, h: 5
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
    x: 31, y: 50, w: 6, h: 6
  },
  {
    id: "foret-profonde",
    name: "Forêt Profonde",
    type: "POI",
    category: "biome-foret",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Zone profonde de la forêt principale, non réclamée.",
    x: 32, y: 57, w: 5, h: 9
  },
  {
    id: "ruines-yliana",
    name: "Ruines Yliana",
    type: "POI",
    category: "biome-foret",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Ruines locales.",
    x: 33, y: 67, w: 5, h: 4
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
    x: 38, y: 53, w: 5, h: 6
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
    x: 35, y: 46, w: 4, h: 3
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
    x: 39, y: 73, w: 14, h: 8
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
    x: 59, y: 80, w: 13, h: 10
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
    x: 60, y: 75, w: 8, h: 4
  },
  {
    id: "vallee",
    name: "Vallée",
    type: "POI",
    category: "biome-plaines",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Vallée.",
    x: 62, y: 92, w: 7, h: 4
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
    x: 26, y: 67, w: 3, h: 13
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
    x: 29, y: 80, w: 3, h: 3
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
    x: 30, y: 87, w: 20, h: 10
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
    x: 63, y: 8, w: 9, h: 10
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
    x: 65, y: 20, w: 8, h: 10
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
    x: 45, y: 8, w: 11, h: 9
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
    x: 44, y: 17, w: 11, h: 9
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
    x: 57, y: 9, w: 5, h: 18.5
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
    x: 27, y: 21, w: 13, h: 15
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
    x: 27, y: 7, w: 15, h: 10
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
    x: 25.5, y: 40, w: 2, h: 20
  },

  // ===================== AQUATIQUE =====================
  {
    id: "secteur-aqua",
    name: "Secteur Aqua",
    type: "POI",
    category: "biome-aquatique",
    status: "Inactif",
    dinos: 0,
    species: [],
    notes: "Secteur aquatique.",
    x: 70, y: 40, w: 5, h: 5
  }
];

const REPORTS = [
  {
    id: "rpt-001",
    title: "Information - Site en Ligne",
    date: "19/12/2026",
    author: "Arkan Robotics",
    category: "interne",
    excerpt: "Connexion réussie, disponible pour tout le personnel.",
    content: `
      <p><strong>Information</strong></p>
      <p><u>Date :</u> 19 décembre 2026 - 03h42</p>
      <p><u>Localisation :</u> N/A </p>
      <br>
      <p><strong>À tout le personnel</strong><br>
      Le réseau satellite du complexe Genesis est désormais opérationnel. et disponible d'accès à tout le personnel.</p>
      <img src="assets/logo-genesis.png" alt="Logo Genesis" class="report-image">
      <p style="font-size: 12px; color: var(--text-muted); margin-top: -8px;">
        <em>Genesis Corp.</em>
      </p>
    `
  }
];

const LAST_UPDATE = "19 / 12 / 2026";
