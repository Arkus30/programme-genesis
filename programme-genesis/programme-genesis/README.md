# Programme Genesis

Site public du Sanctuaire Genesis — Arkan Robotics.

## Structure

```
programme-genesis/
├── index.html              # Page principale
├── css/style.css           # Styles
├── js/
│   ├── data.js             # ← Toutes les données (zones, rapports)
│   └── app.js              # Logique de l'application
├── assets/
│   └── map-placeholder.png # Remplace par ta vraie carte
└── README.md
```

## Mise en ligne (GitHub Pages)

1. Crée un nouveau repo GitHub nommé `programme-genesis` (ou autre)
2. Upload tout le contenu de ce dossier
3. Va dans **Settings → Pages**
4. Source : **Deploy from a branch** → branche `main` → dossier `/ (root)`
5. Le site sera dispo sur `https://ton-username.github.io/programme-genesis/`

## Comment modifier les données

### Zones (carte)

Ouvre `js/data.js` et modifie le tableau `ZONES`.

Chaque zone a :
- `id` : identifiant unique
- `name` : nom affiché
- `type` : Enclos / Bâtiment / Biome / etc.
- `category` : pour le regroupement
- `status` : **Actif** | **Maintenance** | **Turbulences** | **Inactif**
- `dinos` : nombre de dinosaures
- `species` : liste des espèces `["T-Rex", "Velociraptor"]`
- `notes` : texte libre
- `x, y, w, h` : position et taille en **%** de l'image (à ajuster avec la vraie carte)

### Rapports (Archives)

Ajoute des objets dans le tableau `REPORTS` de `js/data.js` :

```js
{
  id: "rpt-001",
  title: "Titre du rapport",
  date: "2026-12-16",
  author: "Security HQ",
  category: "securite",      // securite | scientifique | incident | interne
  excerpt: "Résumé court...",
  content: "Contenu complet (optionnel)"
}
```

### Carte

1. Remplace `assets/map-placeholder.png` par ta vraie image (idéalement nommée `map.png`)
2. Mets à jour le `src` dans `index.html` si tu changes le nom
3. Ajuste les positions `x, y, w, h` des zones dans `data.js` pour coller à ta carte

## Statuts de sécurité

| Statut       | Couleur  | Signification                  |
|--------------|----------|--------------------------------|
| Actif        | Vert     | Zone opérationnelle            |
| Maintenance  | Jaune    | Travaux / maintenance en cours |
| Turbulences  | Rouge    | Incident / situation instable  |
| Inactif      | Gris     | Non opérationnel / non réclamé |

---

*Arkan Robotics — Programme Genesis*
