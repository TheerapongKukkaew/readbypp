// ===== DATA =====
const STORAGE_KEY = 'readbyPP_books';
const THEME_KEY = 'readbyPP_theme';

const GENRE_MAP = {
  'self-dev':   { label: 'พัฒนาตนเอง', css: 'genre-self-dev',   icon: '🌱' },
  'fiction':    { label: 'นิยาย',       css: 'genre-fiction',     icon: '📖' },
  'business':   { label: 'ธุรกิจ',      css: 'genre-business',    icon: '💼' },
  'science':    { label: 'วิทยาศาสตร์', css: 'genre-science',     icon: '🔬' },
  'history':    { label: 'ประวัติศาสตร์',css: 'genre-history',    icon: '🏛️' },
  'technology': { label: 'เทคโนโลยี',   css: 'genre-technology',  icon: '💻' },
  'psychology': { label: 'จิตวิทยา',    css: 'genre-psychology',  icon: '🧠' },
  'philosophy': { label: 'ปรัชญา',      css: 'genre-philosophy',  icon: '💭' },
  'other':      { label: 'อื่นๆ',        css: 'genre-other',       icon: '📚' },
};

const SAMPLE_BOOKS = [
  {
    id: 'sample-1',
    title: 'Atomic Habits',
    author: 'James Clear',
    cover: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1655988385i/40121378.jpg',
    genre: 'self-dev',
    rating: 5,
    description: 'หนังสือที่เปลี่ยนชีวิตได้จริง ผู้เขียนอธิบายว่าการเปลี่ยนแปลงที่ยิ่งใหญ่ไม่ได้เกิดจากการตัดสินใจครั้งเดียว แต่เกิดจากนิสัยเล็กๆ ที่ทำซ้ำทุกวัน\n\nหลักการสำคัญคือ "การปรับปรุง 1% ทุกวัน" ซึ่งในหนึ่งปีจะทำให้ดีขึ้น 37 เท่า เนื้อหาเต็มไปด้วยกลยุทธ์ที่ใช้ได้จริงในการสร้างนิสัยดีและทำลายนิสัยไม่ดี\n\nแนะนำอย่างยิ่งสำหรับทุกคนที่ต้องการพัฒนาตัวเอง',
    tags: ['นิสัย', 'พัฒนาตนเอง', 'จิตวิทยา'],
    createdAt: '2024-01-15',
  },
  {
    id: 'sample-2',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    cover: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1595674533i/23692271.jpg',
    genre: 'history',
    rating: 5,
    description: 'หนังสือที่พาเราย้อนกลับไปดูประวัติศาสตร์ของมนุษย์ตั้งแต่ยุคหินจนถึงปัจจุบัน\n\nHarari เล่าเรื่องราวที่ซับซ้อนได้อย่างน่าสนใจ ตั้งคำถามที่ไม่เคยมีใครถามว่า "ทำไมมนุษย์ Homo sapiens ถึงครองโลกได้?"\n\nคำตอบคือความสามารถในการ "เชื่อในสิ่งที่ไม่มีอยู่จริง" อย่างเงิน ศาสนา ชาติ ซึ่งทำให้เราสามารถร่วมมือกันในระดับมหาศาล เป็นหนังสือที่อ่านแล้วมองโลกต่างออกไป',
    tags: ['ประวัติศาสตร์', 'มนุษยศาสตร์', 'วิทยาศาสตร์'],
    createdAt: '2024-01-20',
  },
  {
    id: 'sample-3',
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    cover: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1581527774i/41881472.jpg',
    genre: 'business',
    rating: 5,
    description: 'หนังสือการเงินที่ดีที่สุดที่ไม่ได้พูดถึงตัวเลข แต่พูดถึงจิตใจของมนุษย์ต่อเงิน\n\nผู้เขียนชี้ให้เห็นว่าการตัดสินใจทางการเงินที่ดีไม่ได้ขึ้นอยู่กับความฉลาด แต่ขึ้นอยู่กับพฤติกรรมและทัศนคติ\n\nหนังสือเล่มนี้เปลี่ยนมุมมองของผมต่อการออมและการลงทุนอย่างสิ้นเชิง ใครที่คิดว่าการเงินเป็นเรื่องซับซ้อนต้องอ่านเล่มนี้',
    tags: ['การเงิน', 'จิตวิทยา', 'ลงทุน'],
    createdAt: '2024-02-01',
  },
  {
    id: 'sample-4',
    title: 'Deep Work',
    author: 'Cal Newport',
    cover: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1447957962i/25744928.jpg',
    genre: 'self-dev',
    rating: 4,
    description: 'ในโลกที่เต็มไปด้วยการรบกวน Cal Newport เสนอแนวคิด "Deep Work" หรือการทำงานอย่างลึกซึ้งโดยไม่มีสิ่งรบกวน\n\nเขาโต้เถียงว่าความสามารถในการโฟกัสอย่างลึกซึ้งกำลังกลายเป็นทักษะที่หายากและมีค่ามากขึ้นในยุคเศรษฐกิจดิจิทัล\n\nหนังสือเล่มนี้ให้กลยุทธ์ที่ปฏิบัติได้จริงในการพัฒนาความสามารถในการโฟกัส เหมาะมากสำหรับนักเรียน นักศึกษา และผู้ทำงานสร้างสรรค์',
    tags: ['โฟกัส', 'ผลิตภาพ', 'การทำงาน'],
    createdAt: '2024-02-10',
  },
  {
    id: 'sample-5',
    title: 'ยักษ์หลับ',
    author: 'Kazuo Ishiguro',
    cover: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1430220371i/25298439.jpg',
    genre: 'fiction',
    rating: 4,
    description: 'นวนิยายที่งดงามและลึกซึ้งของ Kazuo Ishiguro ผู้ได้รับรางวัลโนเบลสาขาวรรณกรรม\n\nเรื่องราวของคู่รักสูงวัยในอังกฤษยุคกลางที่ออกเดินทางเพื่อค้นหาลูกชายที่หายไปนาน ท่ามกลางโลกที่ถูกหมอกแห่งการลืมลงคลุม\n\nหนังสือเล่มนี้เป็นการสำรวจเรื่องความทรงจำ ความรัก การให้อภัย และสิ่งที่เราเลือกจะจดจำหรือลืม',
    tags: ['นวนิยาย', 'วรรณกรรม', 'แฟนตาซี'],
    createdAt: '2024-02-20',
  },
  {
    id: 'sample-6',
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    cover: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1317793965i/11468377.jpg',
    genre: 'psychology',
    rating: 5,
    description: 'งานชิ้นเอกของนักจิตวิทยารางวัลโนเบล Daniel Kahneman ที่อธิบายว่าสมองมนุษย์มี 2 ระบบในการคิด\n\nระบบที่ 1: เร็ว อัตโนมัติ อิงอารมณ์\nระบบที่ 2: ช้า มีเหตุผล ต้องใช้ความพยายาม\n\nการเข้าใจสองระบบนี้ช่วยให้เราเข้าใจว่าทำไมมนุษย์ถึงตัดสินใจผิดพลาดซ้ำๆ และวิธีหลีกเลี่ยง Bias ต่างๆ ที่เราทุกคนมี',
    tags: ['จิตวิทยา', 'การตัดสินใจ', 'พฤติกรรมมนุษย์'],
    createdAt: '2024-03-01',
  },
];

// ===== STATE =====
let allBooks = [];
let currentGenre = 'all';
let currentSearch = '';
let modalBook = null;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  loadBooks();
  setupThemeSwitcher();
  setupSearch();
  setupModal();
  render();
});

// ===== THEME =====
function loadTheme() {
  const saved = localStorage.getItem(THEME_KEY) || 'light';
  setTheme(saved);
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === theme);
  });
}

function setupThemeSwitcher() {
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => setTheme(btn.dataset.theme));
  });
}

// ===== BOOKS DATA =====
function loadBooks() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    allBooks = JSON.parse(stored);
  } else {
    allBooks = SAMPLE_BOOKS;
    saveBooks();
  }
}

function saveBooks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(allBooks));
}

// ===== SEARCH =====
function setupSearch() {
  const input = document.getElementById('searchInput');
  if (!input) return;
  input.addEventListener('input', (e) => {
    currentSearch = e.target.value.toLowerCase();
    render();
  });
}

// ===== FILTER =====
function buildGenreTabs() {
  const container = document.getElementById('genreTabs');
  if (!container) return;

  const usedGenres = [...new Set(allBooks.map(b => b.genre))];
  const allTab = `<button class="genre-tab ${currentGenre === 'all' ? 'active' : ''}" data-genre="all">ทั้งหมด (${allBooks.length})</button>`;

  const tabs = usedGenres.map(g => {
    const info = GENRE_MAP[g] || GENRE_MAP.other;
    const count = allBooks.filter(b => b.genre === g).length;
    return `<button class="genre-tab ${currentGenre === g ? 'active' : ''}" data-genre="${g}">${info.icon} ${info.label} (${count})</button>`;
  }).join('');

  container.innerHTML = allTab + tabs;
  container.querySelectorAll('.genre-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      currentGenre = btn.dataset.genre;
      render();
    });
  });
}

// ===== FILTER BOOKS =====
function filteredBooks() {
  return allBooks.filter(book => {
    const matchGenre = currentGenre === 'all' || book.genre === currentGenre;
    const q = currentSearch;
    const matchSearch = !q ||
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      (book.description || '').toLowerCase().includes(q) ||
      (book.tags || []).some(t => t.toLowerCase().includes(q));
    return matchGenre && matchSearch;
  }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

// ===== RENDER =====
function render() {
  buildGenreTabs();
  renderBooks();
  updateCount();
}

function updateCount() {
  const el = document.getElementById('booksCount');
  if (!el) return;
  const books = filteredBooks();
  el.textContent = `${books.length} เล่ม`;
}

function renderBooks() {
  const grid = document.getElementById('booksGrid');
  if (!grid) return;
  const books = filteredBooks();

  if (books.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📭</div>
        <h3>${currentSearch ? 'ไม่พบหนังสือที่ค้นหา' : 'ยังไม่มีหนังสือ'}</h3>
        <p>${currentSearch ? `ลองค้นหาด้วยคำอื่น` : 'แอดมินสามารถเพิ่มหนังสือได้ที่หน้า Admin'}</p>
      </div>`;
    return;
  }

  grid.innerHTML = books.map(book => bookCard(book)).join('');
  grid.querySelectorAll('.book-card').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.id));
  });
}

function starsHtml(rating, size = 'small') {
  return Array.from({ length: 5 }, (_, i) =>
    `<span class="star ${i < rating ? 'filled' : 'empty'}">${i < rating ? '★' : '☆'}</span>`
  ).join('');
}

function genreBadge(genre) {
  const info = GENRE_MAP[genre] || GENRE_MAP.other;
  return `<span class="genre-badge ${info.css}">${info.icon} ${info.label}</span>`;
}

function coverHtml(book, size = 'card') {
  if (book.cover) {
    return `<img src="${escHtml(book.cover)}" alt="${escHtml(book.title)}" loading="lazy" onerror="this.parentElement.innerHTML=coverFallback('${escHtml(book.title)}')">`;
  }
  return coverFallback(book.title);
}

function coverFallback(title) {
  const icon = '📚';
  return `<div class="cover-placeholder">${icon}<span>${escHtml(title)}</span></div>`;
}

function bookCard(book) {
  const info = GENRE_MAP[book.genre] || GENRE_MAP.other;
  const cover = book.cover
    ? `<img src="${escHtml(book.cover)}" alt="${escHtml(book.title)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
    : '';
  const fallback = `<div class="cover-placeholder" ${book.cover ? 'style="display:none"' : ''}>${info.icon}<span>${escHtml(book.title)}</span></div>`;

  return `
    <div class="book-card" data-id="${book.id}">
      <div class="book-cover">${cover}${fallback}</div>
      <div class="book-body">
        ${genreBadge(book.genre)}
        <div class="book-title">${escHtml(book.title)}</div>
        <div class="book-author">✍️ ${escHtml(book.author)}</div>
        <div class="book-rating">
          <div class="stars">${starsHtml(book.rating)}</div>
          <span class="rating-num">${book.rating}/5</span>
        </div>
        <div class="book-desc">${escHtml(book.description || '')}</div>
        <div class="read-more-btn">อ่านรีวิวเพิ่มเติม →</div>
      </div>
    </div>`;
}

// ===== MODAL =====
function setupModal() {
  const overlay = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');
  if (!overlay || !closeBtn) return;

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

function openModal(id) {
  const book = allBooks.find(b => b.id === id);
  if (!book) return;
  modalBook = book;

  const info = GENRE_MAP[book.genre] || GENRE_MAP.other;

  document.getElementById('modalGenreBadge').className = `genre-badge modal-genre ${info.css}`;
  document.getElementById('modalGenreBadge').textContent = `${info.icon} ${info.label}`;
  document.getElementById('modalTitle').textContent = book.title;
  document.getElementById('modalAuthor').innerHTML = `✍️ ${escHtml(book.author)}`;
  document.getElementById('modalRating').innerHTML = `
    <div class="stars">${starsHtml(book.rating)}</div>
    <span class="rating-num">${book.rating}/5 ดาว</span>`;
  document.getElementById('modalDescription').className = 'modal-desc';
  document.getElementById('modalDescription').textContent = book.description || '';

  const tagsEl = document.getElementById('modalTags');
  tagsEl.innerHTML = (book.tags || []).map(t => `<span class="tag">#${escHtml(t)}</span>`).join('');

  document.getElementById('modalDate').textContent = `เพิ่มเมื่อ ${formatDate(book.createdAt)}`;

  const coverEl = document.getElementById('modalCover');
  const fallbackEl = document.getElementById('modalCoverFallback');

  if (book.cover) {
    coverEl.src = book.cover;
    coverEl.style.display = 'block';
    coverEl.onerror = () => {
      coverEl.style.display = 'none';
      fallbackEl.style.display = 'flex';
      fallbackEl.innerHTML = `<span style="font-size:4rem">${info.icon}</span><span>${escHtml(book.title)}</span>`;
    };
    fallbackEl.style.display = 'none';
  } else {
    coverEl.style.display = 'none';
    fallbackEl.style.display = 'flex';
    fallbackEl.innerHTML = `<span style="font-size:4rem">${info.icon}</span><span>${escHtml(book.title)}</span>`;
  }

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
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
      year: 'numeric', month: 'long', day: 'numeric'
    });
  } catch { return dateStr; }
}

// Expose for admin.js cross-page usage
window.readbyPP = { STORAGE_KEY, GENRE_MAP, saveBooks, loadBooks };
