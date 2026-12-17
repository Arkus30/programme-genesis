// ============================================================
//  PROGRAMME GENESIS — Application principale
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initMap();
  initArchives();
  initStatusGrid();
  updateFooter();
});

// -------------------- NAVIGATION --------------------
function initNavigation() {
  const buttons = document.querySelectorAll('.nav-btn');
  const tabs = document.querySelectorAll('.tab');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      tabs.forEach(tab => {
        tab.classList.toggle('active', tab.id === `tab-${target}`);
      });
    });
  });
}

// -------------------- MAP --------------------
function initMap() {
  const layer = document.getElementById('zones-layer');
  const panel = document.getElementById('side-panel');
  const panelTitle = document.getElementById('panel-title');
  const panelBody = document.getElementById('panel-body');
  const panelClose = document.getElementById('panel-close');
  const mapImage = document.getElementById('map-image');

  // Créer les zones
  ZONES.forEach(zone => {
    const el = document.createElement('div');
    el.className = `zone status-${zone.status.toLowerCase()}`;
    el.dataset.id = zone.id;
    el.style.left = zone.x + '%';
    el.style.top = zone.y + '%';
    el.style.width = zone.w + '%';
    el.style.height = zone.h + '%';

    const label = document.createElement('span');
    label.className = 'zone-label';
    label.textContent = zone.name;
    el.appendChild(label);

    el.addEventListener('click', (e) => {
      e.stopPropagation();
      // Désactiver les autres
      document.querySelectorAll('.zone').forEach(z => z.classList.remove('active'));
      el.classList.add('active');
      showZoneInfo(zone);
    });

    layer.appendChild(el);
  });

  // Fermer le panneau
  panelClose.addEventListener('click', () => {
    document.querySelectorAll('.zone').forEach(z => z.classList.remove('active'));
    panelTitle.textContent = 'Sélectionnez une zone';
    panelBody.innerHTML = '<p class="panel-placeholder">Cliquez sur une zone de la carte pour afficher ses informations.</p>';
  });

  // Clic en dehors pour désélectionner
  document.getElementById('map-wrapper').addEventListener('click', () => {
    document.querySelectorAll('.zone').forEach(z => z.classList.remove('active'));
  });

  // Ajuster le layer quand l'image est chargée
  function syncLayerSize() {
    if (!mapImage.complete) return;
  }

  mapImage.addEventListener('load', syncLayerSize);
  window.addEventListener('resize', syncLayerSize);
}

function showZoneInfo(zone) {
  const panelTitle = document.getElementById('panel-title');
  const panelBody = document.getElementById('panel-body');

  panelTitle.textContent = zone.name;

  const statusClass = zone.status.toLowerCase();
  const speciesList = zone.species.length > 0
    ? zone.species.join(', ')
    : '—';

  panelBody.innerHTML = `
    <div class="panel-status ${statusClass}">
      <span>●</span> ${zone.status}
    </div>

    <div class="panel-section">
      <div class="panel-section-title">Informations</div>
      <div class="panel-row">
        <span class="label">Type</span>
        <span class="value">${zone.type}</span>
      </div>
      <div class="panel-row">
        <span class="label">Catégorie</span>
        <span class="value">${formatCategory(zone.category)}</span>
      </div>
      <div class="panel-row">
        <span class="label">Dinosaures</span>
        <span class="value">${zone.dinos}</span>
      </div>
      <div class="panel-row">
        <span class="label">Espèces</span>
        <span class="value">${speciesList}</span>
      </div>
    </div>

    ${zone.notes ? `
    <div class="panel-section">
      <div class="panel-section-title">Notes</div>
      <div class="panel-notes">${zone.notes}</div>
    </div>
    ` : ''}
  `;
}

function formatCategory(cat) {
  const map = {
    'zone-humaine': 'Zone Humaine',
    'enclos': 'Enclos Fermé',
    'biome-foret': 'Biome Forêt',
    'biome-plaines': 'Biome Plaines',
    'biome-marecage': 'Biome Marécage',
    'biome-neige': 'Biome Neige',
    'biome-desert': 'Biome Désertique',
    'biome-aquatique': 'Biome Aquatique',
    'biome-volcanique': 'Biome Montagneux / Volcanique'
  };
  return map[cat] || cat;
}

// -------------------- ARCHIVES --------------------
function initArchives() {
  const list = document.getElementById('archives-list');
  const empty = document.getElementById('archives-empty');
  const filters = document.querySelectorAll('.filter-btn');

  function renderReports(filter = 'all') {
    list.innerHTML = '';

    const filtered = filter === 'all'
      ? REPORTS
      : REPORTS.filter(r => r.category === filter);

    if (filtered.length === 0) {
      empty.style.display = 'block';
      list.style.display = 'none';
      return;
    }

    empty.style.display = 'none';
    list.style.display = 'flex';

    filtered
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .forEach(report => {
        const card = document.createElement('div');
        card.className = 'report-card';
        card.innerHTML = `
          <div class="report-header">
            <span class="report-title">${report.title}</span>
            <span class="report-tag ${report.category}">${report.category}</span>
          </div>
          <div class="report-meta">
            <span>${report.date}</span>
            <span>${report.author || '—'}</span>
          </div>
          <p class="report-excerpt">${report.excerpt || ''}</p>
        `;
        list.appendChild(card);
      });
  }

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderReports(btn.dataset.filter);
    });
  });

  renderReports();
}

// -------------------- STATUS GRID --------------------
function initStatusGrid() {
  const grid = document.getElementById('status-grid');

  // Grouper par catégorie
  const categories = {};
  ZONES.forEach(z => {
    if (!categories[z.category]) categories[z.category] = [];
    categories[z.category].push(z);
  });

  // Stats globales
  const total = ZONES.length;
  const actifs = ZONES.filter(z => z.status === 'Actif').length;
  const maintenance = ZONES.filter(z => z.status === 'Maintenance').length;
  const turbulences = ZONES.filter(z => z.status === 'Turbulences').length;
  const inactifs = ZONES.filter(z => z.status === 'Inactif').length;
  const totalDinos = ZONES.reduce((sum, z) => sum + z.dinos, 0);

  // Carte résumé
  const summary = document.createElement('div');
  summary.className = 'status-card';
  summary.style.gridColumn = '1 / -1';
  summary.innerHTML = `
    <div class="status-card-header">
      <span class="status-card-name">Résumé Global</span>
    </div>
    <div class="status-card-body" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap:12px;">
      <div>
        <div style="font-size:11px;color:var(--text-muted);margin-bottom:2px;">Zones totales</div>
        <div style="font-family:var(--font-mono);font-size:20px;font-weight:600;">${total}</div>
      </div>
      <div>
        <div style="font-size:11px;color:var(--status-actif);margin-bottom:2px;">Actif</div>
        <div style="font-family:var(--font-mono);font-size:20px;font-weight:600;color:var(--status-actif);">${actifs}</div>
      </div>
      <div>
        <div style="font-size:11px;color:var(--status-maintenance);margin-bottom:2px;">Maintenance</div>
        <div style="font-family:var(--font-mono);font-size:20px;font-weight:600;color:var(--status-maintenance);">${maintenance}</div>
      </div>
      <div>
        <div style="font-size:11px;color:var(--status-turbulences);margin-bottom:2px;">Turbulences</div>
        <div style="font-family:var(--font-mono);font-size:20px;font-weight:600;color:var(--status-turbulences);">${turbulences}</div>
      </div>
      <div>
        <div style="font-size:11px;color:var(--status-inactif);margin-bottom:2px;">Inactif</div>
        <div style="font-family:var(--font-mono);font-size:20px;font-weight:600;color:var(--status-inactif);">${inactifs}</div>
      </div>
      <div>
        <div style="font-size:11px;color:var(--text-muted);margin-bottom:2px;">Dinosaures</div>
        <div style="font-family:var(--font-mono);font-size:20px;font-weight:600;">${totalDinos}</div>
      </div>
    </div>
  `;
  grid.appendChild(summary);

  // Cartes par zone
  ZONES.forEach(zone => {
    const card = document.createElement('div');
    card.className = 'status-card';

    const statusClass = zone.status.toLowerCase();
    const statusColor = {
      'actif': 'var(--status-actif)',
      'maintenance': 'var(--status-maintenance)',
      'turbulences': 'var(--status-turbulences)',
      'inactif': 'var(--status-inactif)'
    }[statusClass] || 'var(--text-muted)';

    card.innerHTML = `
      <div class="status-card-header">
        <span class="status-card-name">${zone.name}</span>
        <span class="status-card-type">${zone.type}</span>
      </div>
      <div class="status-card-body">
        <div class="status-card-row">
          <span class="label">Statut</span>
          <span class="value" style="color:${statusColor}">${zone.status}</span>
        </div>
        <div class="status-card-row">
          <span class="label">Dinosaures</span>
          <span class="value">${zone.dinos}</span>
        </div>
        ${zone.species.length > 0 ? `
        <div class="status-card-row">
          <span class="label">Espèces</span>
          <span class="value">${zone.species.join(', ')}</span>
        </div>
        ` : ''}
      </div>
    `;
    grid.appendChild(card);
  });
}

// -------------------- FOOTER --------------------
function updateFooter() {
  const el = document.getElementById('last-update');
  if (el && typeof LAST_UPDATE !== 'undefined') {
    el.textContent = `Dernière mise à jour : ${LAST_UPDATE}`;
  }
}
