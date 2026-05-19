// ===== ADMIN CONFIG =====
const ADMIN_PASSWORD = 'readbyPP2024';
const STORAGE_KEY = 'readbyPP_books';
const THEME_KEY = 'readbyPP_theme';

const GENRE_MAP = {
  'self-dev':   { label: 'พัฒนาตนเอง', icon: '🌱' },
  'fiction':    { label: 'นิยาย',       icon: '📖' },
  'business':   { label: 'ธุรกิจ',      icon: '💼' },
  'science':    { label: 'วิทยาศาสตร์', icon: '🔬' },
  'history':    { label: 'ประวัติศาสตร์',icon: '🏛️' },
  'technology': { label: 'เทคโนโลยี',   icon: '💻' },
  'psychology': { label: 'จิตวิทยา',    icon: '🧠' },
  'philosophy': { label: 'ปรัชญา',      icon: '💭' },
  'other':      { label: 'อื่นๆ',        icon: '📚' },
};

// ===== STATE =====
let books = [];
let editingId = null;
let selectedRating = 5;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  setupTheme();
  setupLogin();
  checkAuth();
});

// ===== THEME =====
function loadTheme() {
  const saved = localStorage.getItem(THEME_KEY) || 'light';
  document.documentElement.setAttribute('data-theme', saved);
}

function setupTheme() {
  document.querySelectorAll('.theme-btn').forEach(btn => {
    const current = localStorage.getItem(THEME_KEY) || 'light';
    btn.classList.toggle('active', btn.dataset.theme === current);
    btn.addEventListener('click', () => {
      const theme = btn.dataset.theme;
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem(THEME_KEY, theme);
      document.querySelectorAll('.theme-btn').forEach(b => b.classList.toggle('active', b.dataset.theme === theme));
    });
  });
}

// ===== AUTH =====
function checkAuth() {
  const authed = sessionStorage.getItem('readbyPP_admin');
  if (authed === 'true') {
    showDashboard();
  }
}

function setupLogin() {
  const form = document.getElementById('loginForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const pw = document.getElementById('loginPassword').value;
    const errEl = document.getElementById('loginError');
    if (pw === ADMIN_PASSWORD) {
      sessionStorage.setItem('readbyPP_admin', 'true');
      errEl.classList.remove('show');
      showDashboard();
    } else {
      errEl.textContent = 'รหัสผ่านไม่ถูกต้อง';
      errEl.classList.add('show');
      document.getElementById('loginPassword').value = '';
    }
  });
}

function showDashboard() {
  document.getElementById('loginOverlay').style.display = 'none';
  document.getElementById('dashboard').style.display = 'block';
  loadBooks();
  setupForm();
  setupImagePreview();
  setupStarRating();
  renderDashboard();
}

function logout() {
  sessionStorage.removeItem('readbyPP_admin');
  document.getElementById('loginOverlay').style.display = 'flex';
  document.getElementById('dashboard').style.display = 'none';
  document.getElementById('loginPassword').value = '';
}

// ===== DATA =====
function loadBooks() {
  const stored = localStorage.getItem(STORAGE_KEY);
  books = stored ? JSON.parse(stored) : [];
}

function saveBooks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function generateId() {
  return 'book-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
}

// ===== STATS =====
function renderDashboard() {
  document.getElementById('statTotal').textContent = books.length;
  const genres = [...new Set(books.map(b => b.genre))].length;
  document.getElementById('statGenres').textContent = genres;
  const top = books.reduce((a, b) => b.rating > a.rating ? b : a, { rating: 0 });
  document.getElementById('statTop').textContent = top.title ? top.rating + '★' : '-';

  renderTable();
  updateStats();
}

function updateStats() {
  document.getElementById('statTotal').textContent = books.length;
  const genres = [...new Set(books.map(b => b.genre))].length;
  document.getElementById('statGenres').textContent = genres;
}

// ===== FORM =====
function setupForm() {
  const form = document.getElementById('bookForm');
  if (!form) return;
  document.getElementById('cancelEdit').addEventListener('click', resetForm);
}

function setupImagePreview() {
  const urlInput = document.getElementById('fieldCoverUrl');
  const preview = document.getElementById('coverPreview');

  urlInput.addEventListener('input', () => {
    const url = urlInput.value.trim();
    if (url) {
      preview.innerHTML = `<img src="${url}" onerror="this.parentElement.innerHTML='<span>ไม่พบภาพ</span>'" alt="preview">`;
    } else {
      preview.innerHTML = '📚';
    }
  });

  const fileInput = document.getElementById('fieldCoverFile');
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      urlInput.value = '';
      urlInput.dataset.base64 = ev.target.result;
      preview.innerHTML = `<img src="${ev.target.result}" alt="preview">`;
    };
    reader.readAsDataURL(file);
  });
}

function setupStarRating() {
  const container = document.getElementById('starRatingInput');
  if (!container) return;
  container.querySelectorAll('.star-input').forEach((star, i) => {
    star.addEventListener('click', () => {
      selectedRating = i + 1;
      updateStarDisplay();
    });
    star.addEventListener('mouseenter', () => {
      container.querySelectorAll('.star-input').forEach((s, j) => {
        s.classList.toggle('active', j <= i);
      });
    });
    star.addEventListener('mouseleave', updateStarDisplay);
  });
  updateStarDisplay();
}

function updateStarDisplay() {
  document.querySelectorAll('.star-input').forEach((s, i) => {
    s.classList.toggle('active', i < selectedRating);
  });
}

function handleSubmit(e) {
  e.preventDefault();
  const titleInput = document.getElementById('fieldTitle');
  const title = titleInput.value.trim();
  if (!title) { titleInput.focus(); return; }

  const urlInput = document.getElementById('fieldCoverUrl');
  let cover = '';
  if (urlInput.dataset.base64) {
    cover = urlInput.dataset.base64;
  } else {
    cover = urlInput.value.trim();
  }

  const rawTags = document.getElementById('fieldTags').value;
  const tags = rawTags.split(',').map(t => t.trim()).filter(Boolean);

  const bookData = {
    title,
    author: document.getElementById('fieldAuthor').value.trim(),
    cover,
    genre: document.getElementById('fieldGenre').value,
    rating: selectedRating,
    description: document.getElementById('fieldDescription').value.trim(),
    tags,
    createdAt: new Date().toISOString().split('T')[0],
  };

  if (editingId) {
    const idx = books.findIndex(b => b.id === editingId);
    if (idx >= 0) {
      books[idx] = { ...books[idx], ...bookData };
      showToast('แก้ไขหนังสือสำเร็จ ✓', 'success');
    }
  } else {
    books.unshift({ id: generateId(), ...bookData });
    showToast('เพิ่มหนังสือสำเร็จ ✓', 'success');
  }

  saveBooks();
  resetForm();
  renderDashboard();
}

function resetForm() {
  editingId = null;
  selectedRating = 5;
  updateStarDisplay();
  document.getElementById('bookForm').reset();
  document.getElementById('fieldCoverUrl').dataset.base64 = '';
  document.getElementById('coverPreview').innerHTML = '📚';
  document.getElementById('formTitle').textContent = 'เพิ่มหนังสือใหม่';
  document.getElementById('submitBtn').textContent = 'เพิ่มหนังสือ';
  document.getElementById('cancelEdit').style.display = 'none';
}

function editBook(id) {
  const book = books.find(b => b.id === id);
  if (!book) return;
  editingId = id;

  document.getElementById('fieldTitle').value = book.title;
  document.getElementById('fieldAuthor').value = book.author || '';
  document.getElementById('fieldGenre').value = book.genre || 'other';
  document.getElementById('fieldDescription').value = book.description || '';
  document.getElementById('fieldTags').value = (book.tags || []).join(', ');

  const urlInput = document.getElementById('fieldCoverUrl');
  urlInput.dataset.base64 = '';
  if (book.cover && book.cover.startsWith('data:')) {
    urlInput.value = '';
    urlInput.dataset.base64 = book.cover;
    document.getElementById('coverPreview').innerHTML = `<img src="${book.cover}" alt="cover">`;
  } else {
    urlInput.value = book.cover || '';
    document.getElementById('coverPreview').innerHTML = book.cover
      ? `<img src="${book.cover}" onerror="this.parentElement.innerHTML='📚'" alt="cover">`
      : '📚';
  }

  selectedRating = book.rating || 5;
  updateStarDisplay();

  document.getElementById('formTitle').textContent = 'แก้ไขหนังสือ';
  document.getElementById('submitBtn').textContent = 'บันทึกการแก้ไข';
  document.getElementById('cancelEdit').style.display = 'block';
  document.getElementById('bookForm').scrollIntoView({ behavior: 'smooth' });
}

function deleteBook(id) {
  const book = books.find(b => b.id === id);
  if (!book) return;
  if (!confirm(`ลบหนังสือ "${book.title}" ใช่ไหม?`)) return;
  books = books.filter(b => b.id !== id);
  if (editingId === id) resetForm();
  saveBooks();
  renderDashboard();
  showToast('ลบหนังสือแล้ว', 'error');
}

// ===== TABLE =====
function renderTable() {
  const tbody = document.getElementById('booksTableBody');
  if (!tbody) return;

  if (books.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="table-empty">ยังไม่มีหนังสือในระบบ</td></tr>`;
    return;
  }

  tbody.innerHTML = books.map(book => {
    const info = GENRE_MAP[book.genre] || GENRE_MAP.other;
    const coverHtml = book.cover
      ? `<div class="table-cover"><img src="${escHtml(book.cover)}" alt="" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="table-cover-placeholder" style="display:none">${info.icon}</div></div>`
      : `<div class="table-cover"><div class="table-cover-placeholder">${info.icon}</div></div>`;
    const stars = Array.from({ length: 5 }, (_, i) =>
      `<span style="color:${i < book.rating ? '#f59e0b' : 'var(--border)'}">${i < book.rating ? '★' : '☆'}</span>`
    ).join('');

    return `
      <tr>
        <td>
          <div class="table-book-info">
            ${coverHtml}
            <div>
              <div class="table-title">${escHtml(book.title)}</div>
              <div class="table-author">${escHtml(book.author || '-')}</div>
            </div>
          </div>
        </td>
        <td><span style="font-size:0.85rem">${info.icon} ${info.label}</span></td>
        <td><span style="font-size:1rem">${stars}</span></td>
        <td style="font-size:0.8rem;color:var(--text-muted)">${formatDate(book.createdAt)}</td>
        <td>
          <div class="table-actions">
            <button class="action-btn btn-edit" onclick="editBook('${book.id}')" title="แก้ไข">✏️</button>
            <button class="action-btn btn-delete" onclick="deleteBook('${book.id}')" title="ลบ">🗑️</button>
          </div>
        </td>
      </tr>`;
  }).join('');
}

// ===== TOAST =====
let toastTimer;
function showToast(msg, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = `toast ${type} show`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== UTILS =====
function escHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatDate(dateStr) {
  try {
    return new Date(dateStr).toLocaleDateString('th-TH', {
      year: 'numeric', month: 'short', day: 'numeric'
    });
  } catch { return dateStr || '-'; }
}
