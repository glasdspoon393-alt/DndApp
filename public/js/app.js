import { DATA, COLUMNS } from './data.js';

// ══════════════════════════════
//  ESTADO
// ══════════════════════════════
let currentType = 'enemigos';
let currentQuery = '';

// ══════════════════════════════
//  FILTRAR
// ══════════════════════════════
function filterData(type, query) {
  const rows = DATA[type];
  if (!query.trim()) return rows;
  const q = query.toLowerCase().trim();
  return rows.filter(row =>
    Object.values(row).some(v =>
      String(v).toLowerCase().includes(q)
    )
  );
}

// ══════════════════════════════
//  RENDERIZAR TABLA
// ══════════════════════════════
function renderTable(type, query) {
  const cols = COLUMNS[type];
  const rows = filterData(type, query);
  const wrap = document.getElementById('tableWrap');
  const countEl = document.getElementById('countNum');

  countEl.textContent = rows.length;

  if (rows.length === 0) {
    wrap.innerHTML = `<div class="no-results"><span>🔍</span>Sin resultados para "<em>${query}</em>"</div>`;
    return;
  }

  const thead = cols.map(c => `<th>${c.label}</th>`).join('');
  const tbody = rows.map((row, i) => {
    const cells = cols.map(c => `<td>${c.render(row[c.key] ?? '—')}</td>`).join('');
    return `<tr class="row-appear" style="animation-delay:${i * 0.03}s">${cells}</tr>`;
  }).join('');

  wrap.innerHTML = `
    <table>
      <thead><tr>${thead}</tr></thead>
      <tbody>${tbody}</tbody>
    </table>
  `;
}

// ══════════════════════════════
//  EVENTOS
// ══════════════════════════════
document.querySelectorAll('.type-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentType = btn.dataset.type;
    currentQuery = '';
    document.getElementById('searchInput').value = '';
    renderTable(currentType, '');
  });
});

document.getElementById('btnSearch').addEventListener('click', () => {
  currentQuery = document.getElementById('searchInput').value;
  renderTable(currentType, currentQuery);
});

document.getElementById('searchInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    currentQuery = e.target.value;
    renderTable(currentType, currentQuery);
  }
});

document.getElementById('btnClear').addEventListener('click', () => {
  document.getElementById('searchInput').value = '';
  currentQuery = '';
  renderTable(currentType, '');
});

// ══════════════════════════════
//  INIT
// ══════════════════════════════
renderTable('enemigos', '');
