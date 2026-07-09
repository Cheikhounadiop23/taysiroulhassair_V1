const API_BASE = window.__API_BASE__ || 'https://taysiroul-hassir-backend.onrender.com';
const STORAGE_TOKEN_KEY = 'taysir_admin_token';
const STATUS_CLASSES = [
  'status-new',
  'status-reviewing',
  'status-pending_documents',
  'status-accepted',
  'status-rejected'
];

const state = {
  token: '',
  dossiers: [],
  filtered: [],
  selectedReference: ''
};

const el = {
  email: document.getElementById('admin-email'),
  password: document.getElementById('admin-password'),
  loginBtn: document.getElementById('login-btn'),
  logoutBtn: document.getElementById('logout-btn'),
  emailField: document.getElementById('email-field'),
  passwordField: document.getElementById('password-field'),
  refreshBtn: document.getElementById('refresh-btn'),
  search: document.getElementById('search-input'),
  statusFilter: document.getElementById('status-filter'),
  parcoursFilter: document.getElementById('parcours-filter'),
  globalMessage: document.getElementById('global-message'),
  tbody: document.getElementById('dossiers-tbody'),
  detailEmpty: document.getElementById('detail-empty'),
  detailContent: document.getElementById('detail-content'),
  detailRef: document.getElementById('detail-ref'),
  detailStatusChip: document.getElementById('detail-status-chip'),
  detailName: document.getElementById('detail-name'),
  detailEmail: document.getElementById('detail-email'),
  detailPhone: document.getElementById('detail-phone'),
  detailParcours: document.getElementById('detail-parcours'),
  detailCreated: document.getElementById('detail-created'),
  detailUpdated: document.getElementById('detail-updated'),
  detailFiles: document.getElementById('detail-files'),
  detailPayload: document.getElementById('detail-payload'),
  detailStatusSelect: document.getElementById('detail-status-select'),
  detailNote: document.getElementById('detail-note'),
  statusForm: document.getElementById('status-form'),
  statusSubmitBtn: document.getElementById('status-submit-btn'),
  detailMessage: document.getElementById('detail-message'),
  detailDeleteBtn: null // Created dynamically or we can just append it
};

function formatDate(iso) {
  if (!iso) return '-';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(date);
}

function showBoxMessage(node, message, type) {
  if (!node) return;
  node.hidden = false;
  node.className = type === 'error' ? 'global-message msg-error' : 'global-message msg-success';
  if (node.id === 'detail-message') {
    node.className = type === 'error' ? 'detail-message msg-error' : 'detail-message msg-success';
  }
  node.textContent = message;
}

function hideBoxMessage(node) {
  if (!node) return;
  node.hidden = true;
  node.textContent = '';
}

function getAdminHeaders(includeJson) {
  const headers = {};
  if (state.token) headers['Authorization'] = `Bearer ${state.token}`;
  if (includeJson) headers['Content-Type'] = 'application/json';
  return headers;
}

async function apiGet(path) {
  const response = await fetch(API_BASE + path, {
    headers: getAdminHeaders(false)
  });
  const data = await response.json().catch(() => ({}));
  if (response.status === 401) { logout(); throw new Error("Session expirée, veuillez vous reconnecter."); }
  if (!response.ok) {
    throw new Error(data?.error?.message || data?.detail || 'Erreur API');
  }
  return data;
}

async function apiPost(path, payload) {
  const response = await fetch(API_BASE + path, {
    method: 'POST',
    headers: getAdminHeaders(true),
    body: JSON.stringify(payload)
  });
  const data = await response.json().catch(() => ({}));
  if (response.status === 401) { logout(); throw new Error("Session expirée, veuillez vous reconnecter."); }
  if (!response.ok) {
    throw new Error(data?.error?.message || data?.detail || 'Erreur API');
  }
  return data;
}

async function apiDelete(path) {
  const response = await fetch(API_BASE + path, {
    method: 'DELETE',
    headers: getAdminHeaders(false)
  });
  const data = await response.json().catch(() => ({}));
  if (response.status === 401) { logout(); throw new Error("Session expirée, veuillez vous reconnecter."); }
  if (!response.ok) {
    throw new Error(data?.error?.message || data?.detail || 'Erreur API');
  }
  return data;
}

function hydrateParcoursFilter() {
  const current = el.parcoursFilter.value;
  const values = Array.from(new Set(state.dossiers.map((item) => item.parcours).filter(Boolean))).sort();
  el.parcoursFilter.innerHTML = '<option value="">Tous</option>';
  values.forEach((value) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    el.parcoursFilter.appendChild(option);
  });
  if (values.includes(current)) {
    el.parcoursFilter.value = current;
  }
}

function applyFilters() {
  const term = (el.search.value || '').trim().toLowerCase();
  const status = el.statusFilter.value;
  const parcours = el.parcoursFilter.value;

  state.filtered = state.dossiers.filter((item) => {
    if (status && item.status !== status) return false;
    if (parcours && item.parcours !== parcours) return false;
    if (!term) return true;

    const haystack = [
      item.reference,
      item.fullName,
      item.email,
      item.parcours,
      item.status
    ].join(' ').toLowerCase();

    return haystack.includes(term);
  });
}

function createStatusChip(statusText) {
  const status = statusText || 'new';
  const chip = document.createElement('span');
  chip.className = 'status-chip status-' + status;
  chip.textContent = status;
  return chip;
}

function renderDossiersTable() {
  el.tbody.innerHTML = '';
  if (state.filtered.length === 0) {
    const tr = document.createElement('tr');
    tr.innerHTML = '<td colspan="6">Aucun dossier.</td>';
    el.tbody.appendChild(tr);
    return;
  }

  state.filtered.forEach((item) => {
    const tr = document.createElement('tr');

    const refTd = document.createElement('td');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'row-btn';
    btn.textContent = item.reference;
    btn.addEventListener('click', () => loadDetail(item.reference));
    refTd.appendChild(btn);
    tr.appendChild(refTd);

    const candidateTd = document.createElement('td');
    candidateTd.textContent = item.fullName || '-';
    tr.appendChild(candidateTd);

    const parcoursTd = document.createElement('td');
    parcoursTd.textContent = item.parcours || '-';
    tr.appendChild(parcoursTd);

    const statusTd = document.createElement('td');
    statusTd.appendChild(createStatusChip(item.status));
    tr.appendChild(statusTd);

    const filesTd = document.createElement('td');
    filesTd.textContent = String(item.fileCount || 0);
    tr.appendChild(filesTd);

    const dateTd = document.createElement('td');
    dateTd.textContent = formatDate(item.createdAt);
    tr.appendChild(dateTd);

    el.tbody.appendChild(tr);
  });
}

function renderFiles(files) {
  el.detailFiles.innerHTML = '';
  if (!Array.isArray(files) || files.length === 0) {
    el.detailFiles.textContent = 'Aucun fichier.';
    return;
  }

  files.forEach((file) => {
    const card = document.createElement('div');
    card.className = 'file-item';

    const title = document.createElement('strong');
    title.textContent = file.originalName || file.storedName || 'fichier';
    card.appendChild(title);

    const meta = document.createElement('div');
    meta.className = 'file-meta';
    meta.textContent = [
      file.docKey || 'document',
      file.contentType || 'n/a',
      file.size ? (file.size + ' bytes') : 'taille n/a',
      file.relativePath || ''
    ].join(' · ');
    card.appendChild(meta);

    el.detailFiles.appendChild(card);
  });
}

function renderDetail(item) {
  el.detailEmpty.hidden = true;
  el.detailContent.hidden = false;

  el.detailRef.textContent = item.reference || '-';
  el.detailStatusChip.textContent = item.status || 'new';
  STATUS_CLASSES.forEach((cls) => el.detailStatusChip.classList.remove(cls));
  el.detailStatusChip.classList.add('status-' + (item.status || 'new'));

  el.detailName.textContent = item.fullName || '-';
  el.detailEmail.textContent = item.email || '-';
  el.detailPhone.textContent = item.telephone || '-';
  el.detailParcours.textContent = item.parcours || '-';
  el.detailCreated.textContent = formatDate(item.createdAt);
  el.detailUpdated.textContent = formatDate(item.updatedAt);

  el.detailStatusSelect.value = item.status || 'new';
  el.detailNote.value = item.adminNote || '';
  el.detailPayload.textContent = JSON.stringify(item.payload || {}, null, 2);
  renderFiles(item.files || []);

  // Injecter le bouton Supprimer s'il n'existe pas déjà
  const formActions = el.statusForm.querySelector('.form-actions');
  if (formActions && !document.getElementById('detail-delete-btn')) {
    const delBtn = document.createElement('button');
    delBtn.id = 'detail-delete-btn';
    delBtn.type = 'button';
    delBtn.className = 'btn-danger';
    delBtn.style.marginLeft = 'auto'; // pour le pousser a droite (ou s'adapter a la disposition)
    delBtn.style.backgroundColor = '#d32f2f'; // Rouge
    delBtn.style.color = 'white';
    delBtn.style.border = 'none';
    delBtn.style.padding = '8px 16px';
    delBtn.style.borderRadius = '4px';
    delBtn.style.cursor = 'pointer';
    delBtn.textContent = '🗑️ Supprimer le dossier';
    delBtn.addEventListener('click', confirmDeleteDossier);
    formActions.appendChild(delBtn);
  }
}

async function loadDossiers() {
  hideBoxMessage(el.globalMessage);
  el.refreshBtn.disabled = true;
  try {
    const data = await apiGet('/api/admin/dossiers?limit=200');
    state.dossiers = data.items || [];
    hydrateParcoursFilter();
    applyFilters();
    renderDossiersTable();

    if (state.selectedReference && state.dossiers.some((d) => d.reference === state.selectedReference)) {
      await loadDetail(state.selectedReference);
    }
  } catch (error) {
    showBoxMessage(el.globalMessage, String(error.message || error), 'error');
  } finally {
    el.refreshBtn.disabled = false;
  }
}

async function loadDetail(reference) {
  hideBoxMessage(el.detailMessage);
  state.selectedReference = reference;
  try {
    const data = await apiGet('/api/admin/dossiers/' + encodeURIComponent(reference));
    renderDetail(data.item || {});
  } catch (error) {
    showBoxMessage(el.detailMessage, String(error.message || error), 'error');
  }
}

async function submitStatusUpdate(event) {
  event.preventDefault();
  if (!state.selectedReference) return;

  hideBoxMessage(el.detailMessage);
  el.statusSubmitBtn.disabled = true;
  try {
    const payload = {
      status: el.detailStatusSelect.value,
      note: el.detailNote.value
    };
    await apiPost('/api/admin/dossiers/' + encodeURIComponent(state.selectedReference) + '/status', payload);
    showBoxMessage(el.detailMessage, 'Statut mis a jour.', 'success');
    await loadDetail(state.selectedReference);
    await loadDossiers();
  } catch (error) {
    showBoxMessage(el.detailMessage, String(error.message || error), 'error');
  } finally {
    el.statusSubmitBtn.disabled = false;
  }
}

async function confirmDeleteDossier() {
  if (!state.selectedReference) return;

  const isConfirmed = confirm("Êtes-vous sûr de vouloir supprimer DÉFINITIVEMENT ce dossier (" + state.selectedReference + ") et tous ses fichiers joints sur Cloudinary ? Cette action est irréversible.");
  if (!isConfirmed) return;

  const btn = document.getElementById('detail-delete-btn');
  if (btn) btn.disabled = true;

  try {
    const data = await apiDelete('/api/admin/dossiers/' + encodeURIComponent(state.selectedReference));
    alert(data.message || 'Dossier supprimé.');
    el.detailEmpty.hidden = false;
    el.detailContent.hidden = true;
    state.selectedReference = '';
    await loadDossiers();
  } catch (error) {
    showBoxMessage(el.detailMessage, String(error.message || error), 'error');
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function login() {
  const email = (el.email.value || '').trim();
  const password = (el.password.value || '').trim();
  if (!email || !password) return showBoxMessage(el.globalMessage, "Veuillez entrer vos identifiants", "error");
  
  el.loginBtn.disabled = true;
  hideBoxMessage(el.globalMessage);
  try {
    const formData = new URLSearchParams();
    formData.append("username", email);
    formData.append("password", password);
    const response = await fetch(API_BASE + '/api/v1/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formData
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.detail || "Erreur de connexion");
    
    state.token = data.access_token;
    localStorage.setItem(STORAGE_TOKEN_KEY, state.token);
    showBoxMessage(el.globalMessage, "Connecté avec succès.", "success");
    
    el.emailField.style.display = 'none';
    el.passwordField.style.display = 'none';
    el.loginBtn.style.display = 'none';
    el.logoutBtn.style.display = 'inline-block';
    
    loadDossiers();
  } catch (error) {
    showBoxMessage(el.globalMessage, String(error.message || error), "error");
  } finally {
    el.loginBtn.disabled = false;
  }
}

function logout() {
  state.token = '';
  localStorage.removeItem(STORAGE_TOKEN_KEY);
  el.emailField.style.display = 'inline-block';
  el.passwordField.style.display = 'inline-block';
  el.loginBtn.style.display = 'inline-block';
  el.logoutBtn.style.display = 'none';
  state.dossiers = [];
  state.filtered = [];
  renderDossiersTable();
  el.detailEmpty.hidden = false;
  el.detailContent.hidden = true;
  showBoxMessage(el.globalMessage, "Déconnecté.", "success");
}

function bindEvents() {
  el.loginBtn.addEventListener('click', login);
  el.logoutBtn.addEventListener('click', logout);
  el.refreshBtn.addEventListener('click', loadDossiers);
  el.search.addEventListener('input', () => {
    applyFilters();
    renderDossiersTable();
  });
  el.statusFilter.addEventListener('change', () => {
    applyFilters();
    renderDossiersTable();
  });
  el.parcoursFilter.addEventListener('change', () => {
    applyFilters();
    renderDossiersTable();
  });
  el.statusForm.addEventListener('submit', submitStatusUpdate);
}

function bootstrap() {
  state.token = localStorage.getItem(STORAGE_TOKEN_KEY) || '';
  bindEvents();
  
  if (state.token && state.token !== 'taysir-admin') {
    el.emailField.style.display = 'none';
    el.passwordField.style.display = 'none';
    el.loginBtn.style.display = 'none';
    el.logoutBtn.style.display = 'inline-block';
    loadDossiers();
  } else {
    state.token = '';
    localStorage.removeItem(STORAGE_TOKEN_KEY);
  }
}

document.addEventListener('DOMContentLoaded', bootstrap);
