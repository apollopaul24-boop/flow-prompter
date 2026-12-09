// App State
let scripts = [];
let categories = [];
let currentScript = null;
let settings = {
  fontSize: 48,
  speed: 1.0,
  countdown: 3,
  centerAlign: true,
  mirrorMode: false
};
let activeFilter = 'all';
let searchQuery = '';

// Earth-toned Editorial Category Palette (Claude Humanistic Minimalist)
const COLOR_THEMES = {
  blue: {
    dot: 'bg-[#52738A]',
    badge: 'bg-[#EEF3F6] text-[#3B596E] border border-[#D4E0E8]',
    borderColor: 'rgba(130, 166, 191, 0.45)',
    bgColor: 'rgba(82, 115, 138, 0.08)',
    accentHex: '#82A6BF'
  },
  cyan: {
    dot: 'bg-[#4A7D70]',
    badge: 'bg-[#ECF4F1] text-[#346155] border border-[#CEE0D9]',
    borderColor: 'rgba(116, 168, 154, 0.45)',
    bgColor: 'rgba(74, 125, 112, 0.08)',
    accentHex: '#74A89A'
  },
  purple: {
    dot: 'bg-[#856785]',
    badge: 'bg-[#F4EEF4] text-[#664A66] border border-[#E2D5E2]',
    borderColor: 'rgba(176, 146, 176, 0.45)',
    bgColor: 'rgba(133, 103, 133, 0.08)',
    accentHex: '#B092B0'
  },
  orange: {
    dot: 'bg-[#D97757]',
    badge: 'bg-[#FAF0EB] text-[#A84E30] border border-[#ECCAB9]',
    borderColor: 'rgba(217, 119, 87, 0.50)',
    bgColor: 'rgba(217, 119, 87, 0.08)',
    accentHex: '#D97757'
  },
  green: {
    dot: 'bg-[#637B54]',
    badge: 'bg-[#EFF3EC] text-[#485E3B] border border-[#D5E0CE]',
    borderColor: 'rgba(143, 171, 126, 0.45)',
    bgColor: 'rgba(99, 123, 84, 0.08)',
    accentHex: '#8FAB7E'
  },
  rose: {
    dot: 'bg-[#B85C54]',
    badge: 'bg-[#F8ECEB] text-[#8F3F38] border border-[#EAD0CE]',
    borderColor: 'rgba(209, 122, 114, 0.48)',
    bgColor: 'rgba(184, 92, 84, 0.08)',
    accentHex: '#D17A72'
  },
  gray: {
    dot: 'bg-[#8A8378]',
    badge: 'bg-[#F2EFE9] text-[#5C5852] border border-[#E2DDD2]',
    borderColor: 'rgba(217, 119, 87, 0.45)',
    bgColor: 'rgba(217, 119, 87, 0.07)',
    accentHex: '#D97757'
  }
};

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Bespoke Hand-Drawn Editorial Illustrations (Anthropic / Claude Ink + Terracotta Printmaking Style)
const HERO_ILLUSTRATION_SVG = `
<svg class="hand-drawn-float w-full max-w-[230px] h-auto select-none" viewBox="0 0 240 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Organic Terracotta Sun & Warm Paper Backdrop Shapes -->
  <circle cx="152" cy="76" r="46" fill="#F4DFD4"/>
  <path d="M40 142C66 130 164 128 206 144C214 147 210 162 194 166C152 176 74 174 36 162C24 158 26 148 40 142Z" fill="#EFEAE0"/>
  <!-- Offset Terracotta Accent Patch (Risograph style) -->
  <rect x="116" y="42" width="66" height="84" rx="8" transform="rotate(6 116 42)" fill="#D97757" opacity="0.22"/>

  <!-- Floating Flowing Manuscript Sheet -->
  <g transform="rotate(-4 138 86)">
    <path d="M104 34C104 30.5 106.8 28 110.5 28H170C173.8 28 176.5 30.8 176.5 34.5V120C176.5 123.5 173.8 126.5 170 126.5H110.5C106.8 126.5 104 123.5 104 120V34Z" fill="#FFFFFF" stroke="#1F1E1D" stroke-width="1.6" stroke-linejoin="round"/>
    <!-- Terracotta Highlight Bar (Eye Guide Line) -->
    <rect x="113" y="64" width="54" height="15" rx="3" fill="#FAF0EB" stroke="#D97757" stroke-width="1.2"/>
    <!-- Handwritten Script Lines -->
    <path d="M116 45C128 43.8 144 44.5 158 44" stroke="#1F1E1D" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M116 54C126 53.5 138 54 148 53.5" stroke="#8C867C" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M119 71.5C131 70.8 147 71.5 161 71" stroke="#C15F3C" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M116 90C130 89.2 148 89.8 162 89.2" stroke="#1F1E1D" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M116 99C128 98.4 142 99 154 98.5" stroke="#8C867C" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M116 108C125 107.6 136 108 145 107.6" stroke="#8C867C" stroke-width="1.3" stroke-linecap="round"/>
  </g>

  <!-- Vintage Hand-Drawn Studio Condenser Microphone -->
  <g>
    <!-- Mic Shadow -->
    <ellipse cx="74" cy="154" rx="22" ry="4.5" fill="#DFD8CA"/>
    <!-- Mic Base & Stand -->
    <path d="M56 153C56 148 64 146 74 146C84 146 92 148 92 153C92 154.5 90.5 155 88 155H60C57.5 155 56 154.5 56 153Z" fill="#FAF9F5" stroke="#1F1E1D" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M74 123V146" stroke="#1F1E1D" stroke-width="1.7" stroke-linecap="round"/>
    <!-- Cradle U-Bracket -->
    <path d="M55 96V104C55 114.5 63.5 123 74 123C84.5 123 93 114.5 93 104V96" stroke="#1F1E1D" stroke-width="1.6" stroke-linecap="round"/>
    <!-- Mic Capsule Body -->
    <rect x="61" y="64" width="26" height="48" rx="13" fill="#FFFFFF" stroke="#1F1E1D" stroke-width="1.6"/>
    <!-- Terracotta Top Grille Accent -->
    <path d="M61.8 77C61.8 70 67.3 64.8 74 64.8C80.7 64.8 86.2 70 86.2 77V84H61.8V77Z" fill="#D97757"/>
    <!-- Grille Lines -->
    <path d="M65 73H83" stroke="#1F1E1D" stroke-width="1.2" stroke-linecap="round" opacity="0.65"/>
    <path d="M64 78.5H84" stroke="#1F1E1D" stroke-width="1.2" stroke-linecap="round" opacity="0.65"/>
    <path d="M61 84H87" stroke="#1F1E1D" stroke-width="1.5"/>
    <!-- Little Indicator Dot -->
    <circle cx="74" cy="96" r="2.3" fill="#1F1E1D"/>
  </g>

  <!-- Hand-drawn Organic Voice Wave Arcs -->
  <path d="M44 76C40 81 40 89 44 94" stroke="#D97757" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M36 70C30 78 30 92 36 100" stroke="#D97757" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>

  <!-- Small Anthropic-style Hand-Drawn Sparkles -->
  <path d="M196 36L198 43L205 45L198 47L196 54L194 47L187 45L194 43L196 36Z" fill="#D97757"/>
  <path d="M48 44L49.2 48L53 49.2L49.2 50.4L48 54.4L46.8 50.4L43 49.2L46.8 48L48 44Z" fill="#1F1E1D" opacity="0.75"/>
  <circle cx="198" cy="116" r="2.2" fill="#1F1E1D" opacity="0.6"/>
  <path d="M190 138C194 134 200 135 204 132" stroke="#D97757" stroke-width="1.4" stroke-linecap="round"/>
</svg>
`;

const EMPTY_ILLUSTRATION_SVG = `
<svg class="w-36 h-28 mx-auto mb-5 select-none" viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <ellipse cx="80" cy="100" rx="54" ry="8" fill="#EFEAE0"/>
  <!-- Open Sketchbook -->
  <path d="M26 42C26 38 30 35 36 35C52 35 68 38 80 46C92 38 108 35 124 35C130 35 134 38 134 42V88C134 91 131 93 126 93C109 93 93 95 80 101C67 95 51 93 34 93C29 93 26 91 26 88V42Z" fill="#FFFFFF" stroke="#1F1E1D" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M80 46V101" stroke="#1F1E1D" stroke-width="1.5" stroke-linecap="round"/>
  <!-- Delicate Lines on Left Page -->
  <path d="M38 52C48 51.5 60 52.5 68 54" stroke="#8C867C" stroke-width="1.3" stroke-linecap="round"/>
  <path d="M38 62C47 61.5 58 62.5 67 64" stroke="#8C867C" stroke-width="1.3" stroke-linecap="round"/>
  <path d="M38 72C46 71.5 55 72.5 63 73.5" stroke="#8C867C" stroke-width="1.3" stroke-linecap="round"/>
  <!-- Fountain Pen Nib with Terracotta Ink Drop -->
  <path d="M114 22L126 34L103 65L92 68L95 57L114 22Z" fill="#FAF0EB" stroke="#1F1E1D" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M92 68L102 58" stroke="#1F1E1D" stroke-width="1.3" stroke-linecap="round"/>
  <circle cx="104" cy="56" r="1.8" fill="#1F1E1D"/>
  <path d="M91 74C91 74 96 79 96 82.5C96 85.2 93.8 87.5 91 87.5C88.2 87.5 86 85.2 86 82.5C86 79 91 74 91 74Z" fill="#D97757"/>
  <!-- Spark -->
  <path d="M138 20L139.5 24.5L144 26L139.5 27.5L138 32L136.5 27.5L132 26L136.5 24.5L138 20Z" fill="#D97757"/>
</svg>
`;

const EMPTY_ILLUSTRATION_HTML = `
  <img src="empty-sketch.jpg" alt="手绘提笔起草插画" class="w-36 h-36 mx-auto mb-5 rounded-[18px] object-cover border border-paper-hairline/80 shadow-sm select-none">
`;

function getHeroArtworkHtml() {
  const params = new URLSearchParams(window.location.search);
  const urlArt = params.get('art');
  const map = {
    a: { src: 'assets/style-a.jpg', alt: '纸剪扩音器与墨线人手插画' },
    b: { src: 'assets/style-b.jpg', alt: '陶土鹅卵石与一笔声波插画' },
    c: { src: 'assets/style-c.jpg', alt: '双手捧起纸剪演讲稿插画' },
    d: { src: 'assets/style-d.jpg', alt: '复古麦克风钢笔速写拼贴插画' },
    fusion: { src: 'hero-flow.jpg', alt: 'Flow 纸剪扩音器与陶土卵石声波手绘插画' }
  };
  const choice = (urlArt && map[urlArt]) ? map[urlArt] : map.fusion;
  return `<img src="${choice.src}" alt="${choice.alt}" class="w-48 h-48 lg:w-[216px] lg:h-[216px] rounded-[20px] object-cover border border-paper-hairline/80 shadow-sm select-none">`;
}

function updateGreeting() {
  const el = document.getElementById('greeting-headline');
  if (!el) return;
  const hour = new Date().getHours();
  let greeting = '你好，准备好开讲了吗？';
  if (hour >= 5 && hour < 12) {
    greeting = '早上好，准备好开讲了吗？';
  } else if (hour >= 12 && hour < 18) {
    greeting = '下午好，今天想讲述什么？';
  } else if (hour >= 18 && hour < 23) {
    greeting = '晚上好，从容开始你的表达';
  } else {
    greeting = '夜深了，记录一段安静的独白';
  }
  el.innerText = greeting;
}

function getCategoryTheme(name) {
  const cat = categories.find(c => c.name === name);
  return cat ? cat.theme : 'gray';
}

// Debounce helper
function debounce(func, delay) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), delay);
  };
}

// Default starter scripts seeded on first visit in standalone / cloud static mode
const DEFAULT_STARTER_SCRIPTS = [
  {
    id: 'local-welcome-1',
    title: '产品发布公告',
    content: '等待结束了。推出下一代无缝集成。我们在倾听了您对工作流程摩擦的反馈后，从头开始设计了这款产品。\n\n这不仅仅是一个小版本的更新，它代表了我们对效率和团队协作的全新理解。全新的插件化设计能够让您的团队在数小时内完成集成，而不是以前的数天。快来试试吧！',
    category: '未分类',
    isFavorite: true,
    lastModified: new Date().toISOString()
  },
  {
    id: 'local-welcome-2',
    title: '第三季度主题演讲介绍',
    content: '欢迎大家参加第三季度更新会。今天我们将介绍过去90天内取得的一些令人难以置信的里程碑。首先，让我们谈谈彻底改变了我们部署速度的新架构部署。\n\n我们在云基础设施、自动化管道以及边缘计算上都进行了深度的重构。通过这些优化，系统的可用性提升到了前所未有的高度。感谢所有为此付出辛勤努力的开发人员！',
    category: '技术',
    isFavorite: false,
    lastModified: new Date(Date.now() - 3600 * 1000).toISOString()
  },
  {
    id: 'local-welcome-3',
    title: '首席执行官每周更新 - 第42周',
    content: '团队，在本月底取得了惊人的成绩。我要特别表扬工程团队提前解决了延迟问题。展望下周，我们的目标是完成客户体验看板的第一阶段测试，并开始推进新版的内测。\n\n保持专注，保持激情，祝大家周末愉快！',
    category: '内部',
    isFavorite: false,
    lastModified: new Date(Date.now() - 7200 * 1000).toISOString()
  }
];

let isStaticHosting = false;

// LocalStorage Storage Engine (Standalone Cloud & Offline Support)
const LocalDb = {
  getScripts() {
    const data = localStorage.getItem('promptpro_scripts');
    if (data === null) {
      localStorage.setItem('promptpro_scripts', JSON.stringify(DEFAULT_STARTER_SCRIPTS));
      return [...DEFAULT_STARTER_SCRIPTS];
    }
    try {
      return JSON.parse(data);
    } catch (_e) {
      return [];
    }
  },
  saveScripts(list) {
    localStorage.setItem('promptpro_scripts', JSON.stringify(list));
  },
  getSettings() {
    const data = localStorage.getItem('promptpro_settings');
    return data ? JSON.parse(data) : {
      fontSize: 48,
      speed: 1.0,
      countdown: 3,
      centerAlign: true,
      mirrorMode: false
    };
  },
  saveSettings(settings) {
    localStorage.setItem('promptpro_settings', JSON.stringify(settings));
  },
  getCategories() {
    const data = localStorage.getItem('promptpro_categories');
    return data ? JSON.parse(data) : [
      { name: "技术", theme: "blue" },
      { name: "营销", theme: "purple" },
      { name: "内部", theme: "orange" },
      { name: "未分类", theme: "gray" }
    ];
  },
  saveCategories(categories) {
    localStorage.setItem('promptpro_categories', JSON.stringify(categories));
  }
};

// API Functions (Auto-detects local Python server vs standalone static cloud hosting)
async function apiRequest(url, options = {}) {
  if (isStaticHosting) return null;
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    });
    if (!response.ok) {
      if (response.status === 404 || response.status === 405) {
        isStaticHosting = true;
      }
      return null;
    }
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      isStaticHosting = true;
      return null;
    }
    return await response.json();
  } catch (_error) {
    isStaticHosting = true;
    return null;
  }
}

async function loadScripts() {
  const data = await apiRequest('/api/scripts');
  if (data) {
    scripts = data;
    LocalDb.saveScripts(data);
  } else {
    console.warn('Server offline. Loading scripts from local storage.');
    scripts = LocalDb.getScripts();
  }
  return scripts;
}

async function saveScriptData(script) {
  let data = null;
  if (script.id && !script.id.startsWith('local-')) {
    data = await apiRequest(`/api/scripts/${script.id}`, {
      method: 'PUT',
      body: JSON.stringify(script)
    });
  } else {
    data = await apiRequest('/api/scripts', {
      method: 'POST',
      body: JSON.stringify(script)
    });
  }
  
  if (data) {
    const localScripts = LocalDb.getScripts();
    const idx = localScripts.findIndex(s => s.id === data.id || s.id === script.id);
    if (idx !== -1) {
      localScripts[idx] = data;
    } else {
      localScripts.unshift(data);
    }
    LocalDb.saveScripts(localScripts);
    return data;
  } else {
    console.warn('Server offline. Saving script to local storage.');
    const localScripts = LocalDb.getScripts();
    if (script.id) {
      script.lastModified = new Date().toISOString();
      const idx = localScripts.findIndex(s => s.id === script.id);
      if (idx !== -1) {
        localScripts[idx] = script;
      }
    } else {
      script.id = 'local-' + Math.random().toString(36).substring(2, 9);
      script.lastModified = new Date().toISOString();
      localScripts.unshift(script);
    }
    LocalDb.saveScripts(localScripts);
    return script;
  }
}

async function deleteScriptData(id) {
  let success = false;
  if (!id.startsWith('local-')) {
    const res = await apiRequest(`/api/scripts/${id}`, {
      method: 'DELETE'
    });
    success = res && res.success;
  } else {
    success = true;
  }
  
  const localScripts = LocalDb.getScripts().filter(s => s.id !== id);
  LocalDb.saveScripts(localScripts);
  return true;
}

async function loadCategories() {
  const data = await apiRequest('/api/categories');
  if (data) {
    categories = data;
    LocalDb.saveCategories(data);
  } else {
    console.warn('Server offline. Loading categories from local storage.');
    categories = LocalDb.getCategories();
  }
  return categories;
}

async function saveCategoriesList() {
  const res = await apiRequest('/api/categories', {
    method: 'POST',
    body: JSON.stringify(categories)
  });
  if (!res) {
    console.warn('Server offline. Saving categories to local storage.');
    LocalDb.saveCategories(categories);
  }
  return res;
}

async function loadSettingsData() {
  const data = await apiRequest('/api/settings');
  if (data) {
    settings = data;
    LocalDb.saveSettings(data);
  } else {
    console.warn('Server offline. Loading settings from local storage.');
    settings = LocalDb.getSettings();
  }
  return settings;
}

async function saveSettingsData() {
  const res = await apiRequest('/api/settings', {
    method: 'POST',
    body: JSON.stringify(settings)
  });
  if (!res) {
    console.warn('Server offline. Saving settings to local storage.');
    LocalDb.saveSettings(settings);
  }
  return res;
}

// Word Count & Reading Time Helpers
function getWordCount(text) {
  if (!text) return 0;
  // Count CJK characters
  const cjkCharCount = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
  // Replace CJK characters with space and count Western words
  const westernText = text.replace(/[\u4e00-\u9fa5]/g, " ");
  const westernWords = westernText.trim().split(/\s+/).filter(w => w.length > 0).length;
  return cjkCharCount + westernWords;
}

function formatReadingTime(words) {
  const speed = 200; // Average characters/words per minute
  const totalSeconds = Math.ceil((words / speed) * 60);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')} 分钟`;
}

function formatTimeAgo(isoString) {
  if (!isoString) return '刚刚';
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return '刚刚';
  if (diffMins < 60) return `${diffMins}分钟前`;
  if (diffHours < 24) return `${diffHours}小时前`;
  if (diffDays === 1) return '昨天';
  if (diffDays < 30) return `${diffDays}天前`;
  return date.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' });
}

// Navigation / Router
function showView(viewName) {
  // Hide all view sections
  document.querySelectorAll('.view-section').forEach(view => view.classList.add('hidden'));
  
  // Show target view
  const targetView = document.getElementById(`${viewName}-view`);
  if (targetView) targetView.classList.remove('hidden');
  
  // Stop prompter play if leaving prompter
  if (viewName !== 'prompter') {
    stopPrompter();
  }

  // Update Nav links active states
  updateNavActiveState(viewName);

  // Focus inputs if relevant
  if (viewName === 'editor' && currentScript === null) {
    document.getElementById('editor-title').focus();
  }
}

function updateNavActiveState(viewName) {
  // Mobile Nav Update
  const mobileNavs = document.querySelectorAll('nav.md\\:hidden');
  mobileNavs.forEach(nav => {
    nav.querySelectorAll('a, button').forEach(btn => {
      const isLib = btn.classList.contains('nav-lib-btn');
      const isNew = btn.classList.contains('nav-new-btn');
      const isSettings = btn.classList.contains('nav-settings-btn');

      let isActive = false;
      if (viewName === 'library' && isLib) isActive = true;
      if (viewName === 'editor' && isNew) isActive = true;
      if (viewName === 'settings' && isSettings) isActive = true;

      const icon = btn.querySelector('.material-symbols-outlined');
      if (icon) {
        icon.style.fontVariationSettings = isActive ? "'FILL' 1" : "'FILL' 0";
      }

      if (isActive) {
        btn.classList.add('text-clay', 'font-medium');
        btn.classList.remove('text-ink-muted');
      } else {
        btn.classList.remove('text-clay', 'font-medium');
        btn.classList.add('text-ink-muted');
      }
    });
  });

  // Desktop Segmented Nav Update
  document.querySelectorAll('header.hidden.md\\:flex nav').forEach(nav => {
    nav.querySelectorAll('a, button').forEach(btn => {
      const isLib = btn.classList.contains('nav-lib-btn');
      const isSettings = btn.classList.contains('nav-settings-btn');

      let isActive = false;
      if (viewName === 'library' && isLib) isActive = true;
      if (viewName === 'settings' && isSettings) isActive = true;

      const icon = btn.querySelector('.material-symbols-outlined');
      if (isActive) {
        btn.classList.add('bg-paper-surface', 'text-ink', 'shadow-sm');
        btn.classList.remove('text-ink-secondary');
        if (icon) icon.style.fontVariationSettings = "'FILL' 1";
      } else {
        btn.classList.remove('bg-paper-surface', 'text-ink', 'shadow-sm');
        btn.classList.add('text-ink-secondary');
        if (icon) icon.style.fontVariationSettings = "'FILL' 0";
      }
    });
  });
}

// View-specific Initialization & Handlers

// 1. Library View
function initLibraryView() {
  // Search input
  const searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase();
    renderScripts();
  });

  renderFilterTabs();

  // Close script cards dropdowns when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.relative')) {
      document.querySelectorAll('.options-dropdown').forEach(d => d.classList.add('hidden'));
    }
  });
}

function renderFilterTabs() {
  const container = document.getElementById('filter-container');
  if (!container) return;
  container.innerHTML = '';

  const staticFilters = [
    { id: 'all', name: '全部' },
    { id: 'recent', name: '最近' },
    { id: 'favorite', name: '收藏' }
  ];

  staticFilters.forEach(f => {
    const active = activeFilter === f.id;
    const btn = document.createElement('button');
    btn.className = `filter-btn px-3.5 py-1.5 rounded-full border text-xs font-medium whitespace-nowrap transition-all ${
      active
        ? 'border-clay bg-clay-tint text-clay-deep'
        : 'border-paper-hairline bg-paper-surface text-ink-secondary hover:bg-paper-recessed hover:text-ink'
    }`;
    btn.innerText = f.name;
    btn.addEventListener('click', () => {
      activeFilter = f.id;
      renderFilterTabs();
      renderScripts();
    });
    container.appendChild(btn);
  });

  categories.forEach(cat => {
    const active = activeFilter === `cat:${cat.name}`;
    const themeColors = COLOR_THEMES[cat.theme] || COLOR_THEMES.gray;

    const btn = document.createElement('button');
    btn.className = `filter-btn px-3.5 py-1.5 rounded-full border text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
      active
        ? 'border-clay bg-clay-tint text-clay-deep'
        : 'border-paper-hairline bg-paper-surface text-ink-secondary hover:bg-paper-recessed hover:text-ink'
    }`;

    btn.innerHTML = `<span class="w-2 h-2 rounded-full ${themeColors.dot}"></span><span>${escapeHtml(cat.name)}</span>`;

    btn.addEventListener('click', () => {
      activeFilter = `cat:${cat.name}`;
      renderFilterTabs();
      renderScripts();
    });
    container.appendChild(btn);
  });
}

function renderHeroStation() {
  const container = document.getElementById('hero-station');
  const summaryMeta = document.getElementById('library-summary-meta');
  if (!container) return;

  if (!scripts || scripts.length === 0) {
    if (summaryMeta) summaryMeta.innerHTML = '';
    container.innerHTML = `
      <div class="bg-paper-surface border border-paper-hairline rounded-[24px] p-8 md:p-11 text-center shadow-paper">
        ${EMPTY_ILLUSTRATION_HTML}
        <h2 class="font-serif text-2xl font-medium text-ink mb-2">开启你的第一篇演说稿</h2>
        <p class="text-ink-secondary text-sm max-w-md mx-auto mb-6 leading-relaxed">
          写下想说的话，Flow 会用最舒适的节奏与字号，陪你从容面对每一次镜头与听众。
        </p>
        <button class="btn-create-script inline-flex items-center gap-2 bg-clay hover:bg-clay-hover text-white text-sm font-medium px-6 py-2.5 rounded-xl shadow-clay active:scale-[0.98] transition-all">
          <span class="material-symbols-outlined text-[18px]">edit_square</span>
          <span>创建第一篇文稿</span>
        </button>
      </div>
    `;
    container.querySelector('.btn-create-script')?.addEventListener('click', () => openEditor(null));
    return;
  }

  // Pick the most recent favorite script, or most recently modified script
  const sortedByRecent = [...scripts].sort((a, b) => new Date(b.lastModified) - new Date(a.lastModified));
  const featured = sortedByRecent.find(s => s.isFavorite) || sortedByRecent[0];
  const wordCount = getWordCount(featured.content);
  const readingTime = formatReadingTime(wordCount);
  const timeAgo = formatTimeAgo(featured.lastModified);
  const theme = getCategoryTheme(featured.category);
  const themeColors = COLOR_THEMES[theme] || COLOR_THEMES.gray;

  // Global metrics
  const totalWords = scripts.reduce((sum, s) => sum + getWordCount(s.content), 0);
  const totalScripts = scripts.length;

  if (summaryMeta) {
    summaryMeta.innerHTML = `
      <span>共 <strong class="font-medium text-ink tabular-nums">${totalScripts}</strong> 篇文稿</span>
      <span class="text-paper-strong">·</span>
      <span>累计 <strong class="font-medium text-ink tabular-nums">${totalWords.toLocaleString()}</strong> 字</span>
    `;
  }

  container.innerHTML = `
    <div class="bg-paper-surface border border-paper-hairline rounded-[24px] p-6 sm:p-8 md:p-9 shadow-paper relative overflow-hidden">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <!-- Left: Editorial Manuscript Focus -->
        <div class="flex-1 min-w-0">
          <div class="flex flex-wrap items-center gap-2.5 mb-3.5">
            <span class="inline-flex items-center gap-1.5 text-xs font-medium text-clay-deep bg-clay-tint border border-clay-border/80 px-2.5 py-0.5 rounded-full">
              <span class="w-1.5 h-1.5 rounded-full bg-clay"></span>
              <span>${featured.isFavorite ? '置顶精选' : '最近编辑'}</span>
            </span>
            <span class="${themeColors.badge} px-2.5 py-0.5 rounded-full text-xs font-medium">
              ${escapeHtml(featured.category || '未分类')}
            </span>
            <span class="text-xs text-ink-muted">更新于 ${timeAgo}</span>
          </div>

          <h2 class="font-serif text-2xl sm:text-[28px] md:text-[32px] font-medium text-ink tracking-tight leading-snug mb-3 truncate" title="${escapeHtml(featured.title)}">
            ${escapeHtml(featured.title)}
          </h2>

          <p class="text-ink-secondary text-sm sm:text-[15px] line-clamp-2 mb-6 leading-[1.75] max-w-2xl">
            ${escapeHtml(featured.content || '暂无正文内容，点击下方按钮开始撰写...')}
          </p>

          <!-- Quiet Editorial Metadata & Actions -->
          <div class="flex flex-col lg:flex-row lg:items-center gap-3.5 lg:gap-5">
            <div class="flex items-center gap-3 flex-wrap">
              <button id="btn-hero-launch" class="bg-clay hover:bg-clay-hover active:scale-[0.98] text-white font-medium text-sm px-6 py-2.5 rounded-xl inline-flex items-center justify-center gap-2 shadow-clay transition-all whitespace-nowrap shrink-0">
                <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">play_arrow</span>
                <span>立即提词</span>
              </button>
              <button id="btn-hero-edit" class="bg-paper-canvas hover:bg-paper-recessed text-ink border border-paper-hairline font-medium text-sm px-4 py-2.5 rounded-xl inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0">
                <span class="material-symbols-outlined text-[17px] text-ink-secondary">edit_note</span>
                <span>编辑文稿</span>
              </button>
            </div>

            <div class="flex items-center gap-3 text-xs text-ink-muted lg:pl-3 lg:border-l lg:border-paper-hairline whitespace-nowrap">
              <span class="inline-flex items-center gap-1 tabular-nums">
                <span class="material-symbols-outlined text-[15px] text-clay">schedule</span>
                预估 ${readingTime}
              </span>
              <span class="text-paper-strong">·</span>
              <span class="tabular-nums">${wordCount} 字</span>
            </div>
          </div>
        </div>

        <!-- Right: Bespoke Hand-Drawn Studio Illustration -->
        <div class="hidden md:flex items-center justify-center shrink-0 pr-1">
          ${getHeroArtworkHtml()}
        </div>
      </div>
    </div>
  `;

  document.getElementById('btn-hero-launch')?.addEventListener('click', () => {
    startPrompter(featured);
  });
  document.getElementById('btn-hero-edit')?.addEventListener('click', () => {
    openEditor(featured);
  });
}

function renderScripts() {
  const grid = document.getElementById('script-grid');
  grid.innerHTML = '';

  // Render hero station
  renderHeroStation();

  // Update scripts counter
  const counter = document.getElementById('scripts-counter');
  if (counter) {
    counter.innerText = `${scripts.length} 篇`;
  }

  let filtered = scripts;

  // Search filter
  if (searchQuery) {
    filtered = filtered.filter(s =>
      s.title.toLowerCase().includes(searchQuery) ||
      s.content.toLowerCase().includes(searchQuery)
    );
  }

  // Active filter tab
  if (activeFilter === 'favorite') {
    filtered = filtered.filter(s => s.isFavorite);
  } else if (activeFilter === 'recent') {
    filtered = [...filtered].sort((a, b) => new Date(b.lastModified) - new Date(a.lastModified));
  } else if (activeFilter.startsWith('cat:')) {
    const catName = activeFilter.substring(4);
    filtered = filtered.filter(s => s.category === catName);
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full py-14 flex flex-col items-center justify-center text-ink-secondary bg-paper-surface/60 border border-dashed border-paper-strong rounded-[20px]">
        ${EMPTY_ILLUSTRATION_HTML}
        <p class="font-serif text-lg text-ink mb-1">没有找到匹配的文稿</p>
        <p class="text-xs text-ink-muted">试试更换搜索关键词，或点击右上角新建一篇演说文稿。</p>
      </div>
    `;
    return;
  }

  filtered.forEach(script => {
    const wordCount = getWordCount(script.content);
    const readingTime = formatReadingTime(wordCount);
    const timeAgo = formatTimeAgo(script.lastModified);

    const theme = getCategoryTheme(script.category);
    const themeColors = COLOR_THEMES[theme] || COLOR_THEMES.gray;

    const card = document.createElement('article');
    card.className = "editorial-card bg-paper-surface rounded-[20px] border border-paper-hairline p-6 group cursor-pointer relative flex flex-col min-h-[224px] shadow-paper";

    card.innerHTML = `
      <div class="flex justify-between items-start gap-2 mb-3">
        <div class="flex items-center gap-2 min-w-0">
          ${script.isFavorite ? `<span class="material-symbols-outlined text-[16px] text-clay shrink-0" style="font-variation-settings: 'FILL' 1;" title="已收藏">star</span>` : ''}
          <h3 class="font-serif text-[18px] font-medium text-ink truncate group-hover:text-clay-deep transition-colors" title="${escapeHtml(script.title)}">
            ${escapeHtml(script.title)}
          </h3>
        </div>

        <!-- Options Menu Container -->
        <div class="relative z-20 shrink-0 -mr-1.5 -mt-1">
          <button class="options-trigger text-ink-muted hover:text-ink transition-colors p-1.5 rounded-full hover:bg-paper-recessed flex items-center justify-center" aria-label="更多操作">
            <span class="material-symbols-outlined text-[19px]">more_horiz</span>
          </button>

          <div class="options-dropdown absolute right-0 top-9 bg-paper-surface border border-paper-hairline rounded-xl shadow-float py-1.5 w-32 hidden z-30">
            <button class="menu-fav w-full text-left px-3.5 py-2 hover:bg-paper-recessed text-xs font-medium text-ink flex items-center gap-2 transition-colors">
              <span class="material-symbols-outlined text-[16px] text-clay" style="${script.isFavorite ? "font-variation-settings: 'FILL' 1;" : ""}">star</span>
              <span>${script.isFavorite ? '取消收藏' : '收藏文稿'}</span>
            </button>
            <button class="menu-edit w-full text-left px-3.5 py-2 hover:bg-paper-recessed text-xs font-medium text-ink flex items-center gap-2 transition-colors">
              <span class="material-symbols-outlined text-[16px] text-ink-secondary">edit</span>
              <span>编辑文稿</span>
            </button>
            <div class="my-1 border-t border-paper-hairline"></div>
            <button class="menu-delete w-full text-left px-3.5 py-2 hover:bg-[#FAF0EE] text-xs font-medium text-error flex items-center gap-2 transition-colors">
              <span class="material-symbols-outlined text-[16px]">delete</span>
              <span>删除文稿</span>
            </button>
          </div>
        </div>
      </div>

      <p class="text-sm text-ink-secondary line-clamp-3 mb-auto leading-[1.75]">
        ${escapeHtml(script.content || '暂无内容...')}
      </p>

      <div class="flex justify-between items-center mt-5 pt-3.5 border-t border-paper-hairline">
        <div class="flex items-center gap-2 min-w-0">
          <span class="${themeColors.badge} px-2 py-0.5 rounded-md text-[11px] font-medium truncate">${escapeHtml(script.category || '未分类')}</span>
          <span class="text-[11px] text-ink-muted tabular-nums whitespace-nowrap">${readingTime}</span>
        </div>
        <div class="flex items-center gap-2.5 shrink-0">
          <span class="text-[11px] text-ink-muted hidden sm:inline">${timeAgo}</span>
          <button class="btn-card-play inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-clay-tint hover:bg-clay text-clay-deep hover:text-white border border-clay-border/80 hover:border-clay text-xs font-medium transition-all active:scale-95" title="立即提词">
            <span class="material-symbols-outlined text-[15px]" style="font-variation-settings: 'FILL' 1;">play_arrow</span>
            <span>提词</span>
          </button>
        </div>
      </div>
    `;

    // Event listener to open editor when clicking card (except options and play click)
    card.addEventListener('click', (e) => {
      if (e.target.closest('.options-trigger') || e.target.closest('.options-dropdown') || e.target.closest('.btn-card-play')) {
        return;
      }
      openEditor(script);
    });

    // Quick Play click
    card.querySelector('.btn-card-play').addEventListener('click', (e) => {
      e.stopPropagation();
      startPrompter(script);
    });

    // Dropdown toggle
    const trigger = card.querySelector('.options-trigger');
    const dropdown = card.querySelector('.options-dropdown');
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.options-dropdown').forEach(d => {
        if (d !== dropdown) d.classList.add('hidden');
      });
      dropdown.classList.toggle('hidden');
    });

    // Favorite Action
    card.querySelector('.menu-fav').addEventListener('click', async (e) => {
      e.stopPropagation();
      dropdown.classList.add('hidden');
      script.isFavorite = !script.isFavorite;
      await saveScriptData(script);
      renderScripts();
    });

    // Edit Action
    card.querySelector('.menu-edit').addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.add('hidden');
      openEditor(script);
    });

    // Delete Action
    card.querySelector('.menu-delete').addEventListener('click', async (e) => {
      e.stopPropagation();
      dropdown.classList.add('hidden');
      if (confirm(`确认要删除文稿《${script.title}》吗？`)) {
        const success = await deleteScriptData(script.id);
        if (success) {
          scripts = scripts.filter(s => s.id !== script.id);
          renderScripts();
        }
      }
    });

    grid.appendChild(card);
  });
}

// 2. Editor View
let autoSaveTimeout = null;

function initEditorView() {
  const titleInput = document.getElementById('editor-title');
  const editorArea = document.getElementById('script-editor');
  const catSelect = document.getElementById('editor-category');
  const catSelectMobile = document.getElementById('editor-category-mobile');
  const saveBtn = document.getElementById('btn-save-script');
  const saveBtnMobile = document.getElementById('btn-save-script-mobile');

  // Input listeners for real-time word count and auto-save
  const handleInput = () => {
    const text = editorArea.value;
    const words = getWordCount(text);
    const timeStr = formatReadingTime(words);

    document.getElementById('word-count-display').innerText = `${words} 字`;
    document.getElementById('word-count-display-mobile').innerText = `${words} 字`;
    document.getElementById('duration-display').innerText = `~${timeStr}`;

    triggerAutoSave();
  };

  editorArea.addEventListener('input', handleInput);
  titleInput.addEventListener('input', triggerAutoSave);
  catSelect.addEventListener('change', () => {
    if (catSelectMobile) catSelectMobile.value = catSelect.value;
    triggerAutoSave();
  });
  if (catSelectMobile) {
    catSelectMobile.addEventListener('change', () => {
      catSelect.value = catSelectMobile.value;
      triggerAutoSave();
    });
  }

  // Manual Save buttons
  const handleSaveClick = async () => {
    await saveCurrentScript(false);
  };
  saveBtn?.addEventListener('click', handleSaveClick);
  saveBtnMobile?.addEventListener('click', handleSaveClick);

  // Start Prompter Buttons
  const handleStartPrompter = async () => {
    await saveCurrentScript(false);
    if (!currentScript || !currentScript.content.trim()) {
      alert("提词内容不能为空，请输入一些文字！");
      return;
    }
    startPrompter(currentScript);
  };
  document.getElementById('btn-start-prompter')?.addEventListener('click', handleStartPrompter);
  document.getElementById('btn-start-prompter-mobile')?.addEventListener('click', handleStartPrompter);

  // Back Button Navigation
  const handleBack = () => {
    if (autoSaveTimeout) {
      clearTimeout(autoSaveTimeout);
      saveCurrentScript(true);
    }
    showView('library');
    loadScripts().then(() => renderScripts());
  };

  document.getElementById('btn-editor-back')?.addEventListener('click', handleBack);
  document.getElementById('btn-editor-back-desk')?.addEventListener('click', handleBack);
}

function populateEditorCategoryDropdown() {
  const selects = [
    document.getElementById('editor-category'),
    document.getElementById('editor-category-mobile')
  ].filter(Boolean);
  selects.forEach(select => {
    select.innerHTML = '';
    categories.forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat.name;
      opt.innerText = cat.name;
      select.appendChild(opt);
    });
  });
}

function updateEditorHeaderTheme() {
  // Calm warm paper editor keeps a clean consistent hairline border
}

function openEditor(script = null) {
  currentScript = script;

  populateEditorCategoryDropdown();

  const titleInput = document.getElementById('editor-title');
  const editorArea = document.getElementById('script-editor');
  const catSelect = document.getElementById('editor-category');
  const catSelectMobile = document.getElementById('editor-category-mobile');

  if (script) {
    titleInput.value = script.title;
    editorArea.value = script.content;
    catSelect.value = script.category || '未分类';
  } else {
    titleInput.value = '';
    editorArea.value = '';
    catSelect.value = '未分类';
  }
  if (catSelectMobile) catSelectMobile.value = catSelect.value;

  const words = getWordCount(editorArea.value);
  const timeStr = formatReadingTime(words);
  document.getElementById('word-count-display').innerText = `${words} 字`;
  document.getElementById('word-count-display-mobile').innerText = `${words} 字`;
  document.getElementById('duration-display').innerText = `~${timeStr}`;

  updateSaveButtonState('normal');

  showView('editor');
}

function triggerAutoSave() {
  updateSaveButtonState('typing');
  if (autoSaveTimeout) clearTimeout(autoSaveTimeout);
  autoSaveTimeout = setTimeout(() => {
    saveCurrentScript(true);
  }, 1500);
}

function updateSaveButtonState(state) {
  const saveBtn = document.getElementById('btn-save-script');
  const saveBtnMobile = document.getElementById('btn-save-script-mobile');

  if (saveBtn) {
    if (state === 'typing') {
      saveBtn.innerHTML = `<span class="material-symbols-outlined text-[16px] text-clay">edit</span><span>未保存</span>`;
      saveBtn.disabled = false;
      saveBtn.className = "bg-clay-tint text-clay-deep border border-clay-border rounded-xl px-3.5 py-2 text-xs font-medium flex items-center gap-1.5 transition-all";
    } else if (state === 'saving') {
      saveBtn.innerHTML = `<span class="material-symbols-outlined text-[16px] animate-spin">sync</span><span>保存中</span>`;
      saveBtn.disabled = true;
    } else if (state === 'saved') {
      saveBtn.innerHTML = `<span class="material-symbols-outlined text-[16px] text-[#536E47]">check_circle</span><span>已保存</span>`;
      saveBtn.disabled = false;
      saveBtn.className = "bg-[#EFF3EC] text-[#485E3B] border border-[#D5E0CE] rounded-xl px-3.5 py-2 text-xs font-medium flex items-center gap-1.5 transition-all";
    } else {
      saveBtn.innerHTML = `<span class="material-symbols-outlined text-[16px]">check</span><span>保存</span>`;
      saveBtn.disabled = false;
      saveBtn.className = "bg-paper-surface hover:bg-paper-recessed text-ink-secondary border border-paper-hairline rounded-xl px-3.5 py-2 text-xs font-medium flex items-center gap-1.5 transition-all";
    }
  }

  if (saveBtnMobile) {
    if (state === 'typing') saveBtnMobile.innerText = '保存*';
    else if (state === 'saving') saveBtnMobile.innerText = '保存中';
    else if (state === 'saved') saveBtnMobile.innerText = '已保存';
    else saveBtnMobile.innerText = '保存';
  }
}

async function saveCurrentScript(isAuto = false) {
  const titleInput = document.getElementById('editor-title');
  const editorArea = document.getElementById('script-editor');
  const catSelect = document.getElementById('editor-category');

  const title = titleInput.value.trim() || '无标题脚本';
  const content = editorArea.value;
  const category = catSelect.value;

  // Don't autosave empty new scripts
  if (isAuto && !currentScript && !content.trim() && title === '无标题脚本') {
    return;
  }

  updateSaveButtonState('saving');

  const scriptPayload = {
    title,
    content,
    category,
    isFavorite: currentScript ? currentScript.isFavorite : false
  };

  if (currentScript && currentScript.id) {
    scriptPayload.id = currentScript.id;
  }

  const saved = await saveScriptData(scriptPayload);
  if (saved) {
    currentScript = saved;
    updateSaveButtonState('saved');
    
    // Update local scripts array
    const idx = scripts.findIndex(s => s.id === saved.id);
    if (idx !== -1) {
      scripts[idx] = saved;
    } else {
      scripts.unshift(saved);
    }
  } else {
    updateSaveButtonState('normal');
    if (!isAuto) alert("保存失败，请检查网络！");
  }
}

// 3. Settings View
let settingsSaveTimeout = null;

function initSettingsView() {
  const fsSlider = document.getElementById('fontSizeSlider');
  const fsDisplay = document.getElementById('fontSizeDisplay');
  const speedSlider = document.getElementById('speedSlider');
  const speedDisplay = document.getElementById('speedDisplay');
  const alignToggle = document.getElementById('alignToggle');
  const mirrorToggle = document.getElementById('mirrorToggle');
  const preview = document.getElementById('fontPreview');

  // Load Settings from UI
  const applySettingsToUI = () => {
    fsSlider.value = settings.fontSize;
    fsDisplay.innerText = `${settings.fontSize}px`;
    preview.style.fontSize = `${settings.fontSize}px`;

    speedSlider.value = settings.speed;
    speedDisplay.innerText = `x${settings.speed.toFixed(1)}`;

    alignToggle.checked = settings.centerAlign;
    preview.style.textAlign = settings.centerAlign ? 'center' : 'left';

    mirrorToggle.checked = settings.mirrorMode;
    if (settings.mirrorMode) {
      preview.classList.add('prompter-mirror');
    } else {
      preview.classList.remove('prompter-mirror');
    }

    // Set countdown button states
    updateCountdownButtons(settings.countdown);
  };

  // Listeners
  fsSlider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    settings.fontSize = val;
    fsDisplay.innerText = `${val}px`;
    preview.style.fontSize = `${val}px`;
    triggerSettingsSave();
  });

  speedSlider.addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    settings.speed = val;
    speedDisplay.innerText = `x${val.toFixed(1)}`;
    triggerSettingsSave();
  });

  alignToggle.addEventListener('change', (e) => {
    settings.centerAlign = e.target.checked;
    preview.style.textAlign = settings.centerAlign ? 'center' : 'left';
    triggerSettingsSave();
  });

  mirrorToggle.addEventListener('change', (e) => {
    settings.mirrorMode = e.target.checked;
    if (settings.mirrorMode) {
      preview.classList.add('prompter-mirror');
    } else {
      preview.classList.remove('prompter-mirror');
    }
    triggerSettingsSave();
  });

  // Countdown click handlers
  document.querySelectorAll('#countdown-btn-group button').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = parseInt(btn.dataset.value);
      settings.countdown = val;
      updateCountdownButtons(val);
      triggerSettingsSave();
    });
  });

  // Render categories in settings list
  renderSettingsCategories();

  // Fetch settings on startup
  loadSettingsData().then(() => {
    applySettingsToUI();
  });
}

function renderSettingsCategories() {
  const container = document.getElementById('settings-categories-list');
  if (!container) return;
  container.innerHTML = '';

  categories.forEach(cat => {
    const themeColors = COLOR_THEMES[cat.theme] || COLOR_THEMES.gray;
    const chip = document.createElement('div');
    chip.className = "flex items-center gap-2 px-3.5 py-2 bg-paper-canvas border border-paper-hairline rounded-xl hover:border-paper-strong transition-colors";

    const isSystem = cat.name === '未分类';

    chip.innerHTML = `
      <span class="w-2.5 h-2.5 rounded-full ${themeColors.dot}"></span>
      <span class="text-sm font-medium text-ink">${escapeHtml(cat.name)}</span>
      ${isSystem ? '' : `
        <button class="btn-edit-cat text-ink-muted hover:text-ink transition-colors flex items-center justify-center p-0.5 rounded-md hover:bg-paper-recessed ml-1" title="编辑分类">
          <span class="material-symbols-outlined text-[15px]">edit</span>
        </button>
        <button class="btn-delete-cat text-ink-muted hover:text-error transition-colors flex items-center justify-center p-0.5 rounded-md hover:bg-[#FAF0EE]" title="删除分类">
          <span class="material-symbols-outlined text-[15px]">delete</span>
        </button>
      `}
    `;

    if (!isSystem) {
      chip.querySelector('.btn-edit-cat').addEventListener('click', (e) => {
        e.stopPropagation();
        openCategoryModal(cat);
      });

      chip.querySelector('.btn-delete-cat').addEventListener('click', async (e) => {
        e.stopPropagation();
        if (confirm(`确认要删除分类《${cat.name}》吗？删除后此分类下的文稿将自动归为《未分类》。`)) {
          scripts.forEach(s => {
            if (s.category === cat.name) {
              s.category = '未分类';
              saveScriptData(s);
            }
          });
          categories = categories.filter(c => c.name !== cat.name);
          await saveCategoriesList();

          renderSettingsCategories();
          renderFilterTabs();
          populateEditorCategoryDropdown();
          renderScripts();
        }
      });
    }
    container.appendChild(chip);
  });
}

// Category modal UI controllers
let currentEditCategory = null;
let selectedCategoryTheme = 'orange';

function initCategoryModal() {
  const modal = document.getElementById('category-modal');
  const content = document.getElementById('category-modal-content');
  const nameInput = document.getElementById('category-name-input');
  const saveBtn = document.getElementById('btn-save-category-modal');
  const cancelBtn = document.getElementById('btn-cancel-category-modal');
  const closeBtn = document.getElementById('btn-close-category-modal');
  const backdrop = document.getElementById('category-modal-backdrop');

  const closeModal = () => {
    content.classList.remove('scale-100', 'opacity-100');
    content.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
      modal.classList.add('hidden');
    }, 150);
  };

  // Color selector click handler
  document.querySelectorAll('#category-color-selector button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#category-color-selector button').forEach(b => {
        b.classList.remove('ring-2', 'ring-offset-2', 'ring-ink', 'scale-105');
      });
      btn.classList.add('ring-2', 'ring-offset-2', 'ring-ink', 'scale-105');
      selectedCategoryTheme = btn.dataset.theme;
    });
  });

  // Open Category Modal
  window.openCategoryModal = (cat = null) => {
    currentEditCategory = cat;
    modal.classList.remove('hidden');

    modal.offsetHeight;

    content.classList.remove('scale-95', 'opacity-0');
    content.classList.add('scale-100', 'opacity-100');

    if (cat) {
      document.getElementById('category-modal-title').innerText = "编辑分类";
      nameInput.value = cat.name;
      selectedCategoryTheme = cat.theme;
    } else {
      document.getElementById('category-modal-title').innerText = "新建分类";
      nameInput.value = '';
      selectedCategoryTheme = 'orange';
    }

    document.querySelectorAll('#category-color-selector button').forEach(btn => {
      if (btn.dataset.theme === selectedCategoryTheme) {
        btn.classList.add('ring-2', 'ring-offset-2', 'ring-ink', 'scale-105');
      } else {
        btn.classList.remove('ring-2', 'ring-offset-2', 'ring-ink', 'scale-105');
      }
    });

    nameInput.focus();
  };

  document.getElementById('btn-add-category').addEventListener('click', () => {
    openCategoryModal(null);
  });

  saveBtn.addEventListener('click', async () => {
    const name = nameInput.value.trim();
    if (!name) {
      alert("分类名称不能为空！");
      return;
    }

    if (name === '未分类') {
      alert("不能创建名为《未分类》的分类，这是系统保留分类。");
      return;
    }

    const dup = categories.find(c => c.name === name && c !== currentEditCategory);
    if (dup) {
      alert("已存在同名分类，请选择其他名称！");
      return;
    }

    if (currentEditCategory) {
      if (currentEditCategory.name !== name) {
        scripts.forEach(s => {
          if (s.category === currentEditCategory.name) {
            s.category = name;
            saveScriptData(s);
          }
        });
      }
      currentEditCategory.name = name;
      currentEditCategory.theme = selectedCategoryTheme;
    } else {
      categories.push({ name, theme: selectedCategoryTheme });
    }

    await saveCategoriesList();
    closeModal();

    renderSettingsCategories();
    renderFilterTabs();
    populateEditorCategoryDropdown();
    renderScripts();
  });

  cancelBtn.addEventListener('click', closeModal);
  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
}

function updateCountdownButtons(activeValue) {
  document.querySelectorAll('#countdown-btn-group button').forEach(btn => {
    const btnVal = parseInt(btn.dataset.value);
    if (btnVal === activeValue) {
      btn.className = "countdown-btn py-2 rounded-xl bg-clay-tint border border-clay text-clay-deep font-semibold text-center text-xs transition-all";
    } else {
      btn.className = "countdown-btn py-2 rounded-xl bg-paper-recessed border border-transparent text-ink-secondary hover:text-ink hover:border-paper-hairline transition-all text-center text-xs font-medium";
    }
  });
}

function triggerSettingsSave() {
  if (settingsSaveTimeout) clearTimeout(settingsSaveTimeout);
  settingsSaveTimeout = setTimeout(() => {
    saveSettingsData();
  }, 500); // 500ms debounce
}


// 4. Prompter Play View
let isPlaying = false;
let scrollPosition = 0;
let lastFrameTime = 0;
let animationFrameId = null;
let prompterActiveScript = null;
let prompterReturnView = 'library';
let prompterSettings = {}; // Session-specific options that don't overwrite settings immediately
let controlsVisible = true;
let controlsTimeout = null;

function initPrompterView() {
  const container = document.getElementById('prompter-scroll-container');
  const playBtn = document.getElementById('btn-prompter-play');
  const exitBtn = document.getElementById('btn-prompter-exit');
  
  // Track scroll position manually on scroll event
  container.addEventListener('scroll', () => {
    if (!isPlaying) {
      scrollPosition = container.scrollTop;
    }
  });

  // Touch Pinch-to-Zoom gesture support for iPhone / iPad font sizing
  let startPinchDistance = 0;
  let startPinchFontSize = 48;

  container.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) {
      e.preventDefault(); // Stop default browser zoom
      startPinchDistance = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      startPinchFontSize = prompterSettings.fontSize;
    }
  }, { passive: false });

  container.addEventListener('touchmove', (e) => {
    if (e.touches.length === 2 && startPinchDistance > 0) {
      e.preventDefault();
      const currentDistance = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const ratio = currentDistance / startPinchDistance;
      const targetSize = Math.round(startPinchFontSize * ratio);
      prompterSettings.fontSize = Math.min(120, Math.max(16, targetSize));
      applyPrompterStyles();
    }
  }, { passive: false });

  container.addEventListener('touchend', (e) => {
    if (e.touches.length < 2) {
      startPinchDistance = 0;
    }
  });

  // Controls Visibility / Auto-hide
  const prompterView = document.getElementById('prompter-view');
  
  const resetControlsTimer = () => {
    showPrompterControls();
    if (controlsTimeout) clearTimeout(controlsTimeout);
    
    // Auto-hide after 2.5 seconds if playing
    if (isPlaying) {
      controlsTimeout = setTimeout(() => {
        hidePrompterControls();
      }, 2500);
    }
  };

  prompterView.addEventListener('mousemove', resetControlsTimer);
  prompterView.addEventListener('touchstart', resetControlsTimer);
  prompterView.addEventListener('click', resetControlsTimer);

  // Play / Pause button
  playBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isPlaying) {
      pausePrompter();
    } else {
      playPrompter();
    }
  });

  // Exit Button
  exitBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    stopPrompter();
    showView(prompterReturnView || 'library');
  });

  // On-the-fly Font Size Select Popover Toggle
  const fontSelectBtn = document.getElementById('btn-prompter-font-select');
  const fontPopover = document.getElementById('prompter-font-popover');
  
  fontSelectBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    fontPopover.classList.toggle('hidden');
    if (!fontPopover.classList.contains('hidden')) {
      renderFontSizesInPopover();
    }
  });

  // Close popover when clicking anywhere else
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#btn-prompter-font-select') && !e.target.closest('#prompter-font-popover')) {
      fontPopover.classList.add('hidden');
    }
  });

  // On-the-fly Speed Adjust
  document.getElementById('btn-prompter-speed-dec').addEventListener('click', (e) => {
    e.stopPropagation();
    adjustPrompterSpeed(-0.1);
  });
  document.getElementById('btn-prompter-speed-inc').addEventListener('click', (e) => {
    e.stopPropagation();
    adjustPrompterSpeed(0.1);
  });

  // On-the-fly Mirror Toggle
  document.getElementById('btn-prompter-mirror').addEventListener('click', (e) => {
    e.stopPropagation();
    togglePrompterMirror();
  });

  // On-the-fly Align Toggle
  document.getElementById('btn-prompter-align').addEventListener('click', (e) => {
    e.stopPropagation();
    togglePrompterAlign();
  });

  // Keyboard Shortcuts Handler
  window.addEventListener('keydown', handleKeyDown);
}

function renderFontSizesInPopover() {
  const grid = document.getElementById('prompter-font-size-grid');
  if (!grid) return;
  grid.innerHTML = '';

  const fontSizes = [16, 20, 24, 28, 32, 40, 48, 56, 64, 72, 84, 96, 108, 120];
  fontSizes.forEach(size => {
    const btn = document.createElement('button');
    const isActive = prompterSettings.fontSize === size;
    btn.className = `py-2 rounded-xl border text-xs font-medium tabular-nums transition-all text-center ${
      isActive
        ? 'bg-clay border-clay text-white shadow-sm'
        : 'border-obsidian-border text-[#C8C2B8] hover:bg-white/10 active:scale-95'
    }`;
    btn.innerText = `${size}px`;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      prompterSettings.fontSize = size;
      applyPrompterStyles();
      document.getElementById('prompter-font-popover').classList.add('hidden');
    });
    grid.appendChild(btn);
  });
}

function updatePrompterTheme(categoryName) {
  const guide = document.getElementById('prompter-eye-guide');
  if (!guide) return;
  const theme = getCategoryTheme(categoryName);
  const colors = COLOR_THEMES[theme] || COLOR_THEMES.gray;
  guide.style.borderColor = colors.borderColor;
  guide.style.backgroundColor = colors.bgColor;
  guide.style.transition = 'all 300ms ease';

  guide.querySelectorAll('span').forEach(span => {
    span.style.color = colors.accentHex || '#D97757';
  });
}

function startPrompter(script) {
  const editorVisible = !document.getElementById('editor-view').classList.contains('hidden');
  prompterReturnView = editorVisible ? 'editor' : 'library';
  prompterActiveScript = script;
  
  // Clone global settings for session
  prompterSettings = { ...settings };
  
  const textContainer = document.getElementById('prompter-text');
  textContainer.innerText = script.content;

  // Apply visual settings
  applyPrompterStyles();
  
  // Apply dynamic color mapping to the prompter guide-rail bar
  updatePrompterTheme(script.category);

  // Reset scroll
  const container = document.getElementById('prompter-scroll-container');
  container.scrollTop = 0;
  scrollPosition = 0;
  isPlaying = false;
  lastFrameTime = 0;
  
  // Reset play icon
  document.getElementById('prompter-play-icon').innerText = 'play_arrow';
  
  showView('prompter');
  showPrompterControls();

  // Handle countdown
  if (prompterSettings.countdown > 0) {
    runCountdown(prompterSettings.countdown, () => {
      playPrompter();
    });
  } else {
    // Start playback immediately
    playPrompter();
  }
}

function runCountdown(seconds, callback) {
  const overlay = document.getElementById('prompter-countdown');
  const number = document.getElementById('countdown-number');
  
  overlay.classList.remove('hidden');
  
  let count = seconds;
  
  const tick = () => {
    number.innerText = count;
    // Animation reset
    number.style.transition = 'none';
    number.style.transform = 'scale(0.5)';
    number.style.opacity = '0';
    
    // Trigger layout reflow
    number.offsetHeight;
    
    // Animate in
    number.style.transition = 'all 300ms cubic-bezier(0.34, 1.56, 0.64, 1)';
    number.style.transform = 'scale(1)';
    number.style.opacity = '1';
    
    count--;
    
    if (count < 0) {
      setTimeout(() => {
        overlay.classList.add('hidden');
        callback();
      }, 500);
    } else {
      setTimeout(tick, 1000);
    }
  };
  
  tick();
}

function applyPrompterStyles() {
  const textContainer = document.getElementById('prompter-text');
  
  // Font Size
  textContainer.style.fontSize = `${prompterSettings.fontSize}px`;
  document.getElementById('prompter-font-display').innerText = `${prompterSettings.fontSize}px`;
  
  // Dynamic eye guide line height adjustment based on font size
  const eyeGuide = document.getElementById('prompter-eye-guide');
  if (eyeGuide) {
    const targetHeight = Math.round(prompterSettings.fontSize * 1.625) + 16;
    eyeGuide.style.height = `${targetHeight}px`;
  }
  
  // Speed Display
  document.getElementById('prompter-speed-display').innerText = `x${prompterSettings.speed.toFixed(1)}`;
  
  // Alignment
  const alignBtn = document.getElementById('btn-prompter-align');
  if (prompterSettings.centerAlign) {
    textContainer.style.textAlign = 'center';
    alignBtn?.classList.add('text-clay');
    alignBtn?.classList.remove('text-[#A8A298]');
  } else {
    textContainer.style.textAlign = 'left';
    alignBtn?.classList.remove('text-clay');
    alignBtn?.classList.add('text-[#A8A298]');
  }

  // Mirror Mode
  const mirrorBtn = document.getElementById('btn-prompter-mirror');
  if (prompterSettings.mirrorMode) {
    textContainer.classList.add('prompter-mirror');
    mirrorBtn?.classList.add('text-clay');
    mirrorBtn?.classList.remove('text-[#A8A298]');
  } else {
    textContainer.classList.remove('prompter-mirror');
    mirrorBtn?.classList.remove('text-clay');
    mirrorBtn?.classList.add('text-[#A8A298]');
  }
}

function adjustPrompterFont(delta) {
  prompterSettings.fontSize = Math.min(120, Math.max(16, prompterSettings.fontSize + delta));
  applyPrompterStyles();
}

function adjustPrompterSpeed(delta) {
  prompterSettings.speed = Math.min(5.0, Math.max(0.2, prompterSettings.speed + delta));
  applyPrompterStyles();
}

function togglePrompterMirror() {
  prompterSettings.mirrorMode = !prompterSettings.mirrorMode;
  applyPrompterStyles();
}

function togglePrompterAlign() {
  prompterSettings.centerAlign = !prompterSettings.centerAlign;
  applyPrompterStyles();
}

function playPrompter() {
  if (isPlaying) return;
  
  isPlaying = true;
  document.getElementById('prompter-play-icon').innerText = 'pause';
  lastFrameTime = 0;
  
  // Start scroll animation frame
  animationFrameId = requestAnimationFrame(scrollLoop);
  
  // Fade out controls after delay
  if (controlsTimeout) clearTimeout(controlsTimeout);
  controlsTimeout = setTimeout(() => {
    hidePrompterControls();
  }, 2000);
}

function pausePrompter() {
  if (!isPlaying) return;
  
  isPlaying = false;
  document.getElementById('prompter-play-icon').innerText = 'play_arrow';
  if (animationFrameId) cancelAnimationFrame(animationFrameId);
  
  showPrompterControls();
}

function stopPrompter() {
  isPlaying = false;
  if (animationFrameId) cancelAnimationFrame(animationFrameId);
  const overlay = document.getElementById('prompter-countdown');
  overlay.classList.add('hidden');
  
  // If exit, remove listener for keydowns or just let handleKeyDown check active state
}

function scrollLoop(timestamp) {
  if (!isPlaying) return;
  if (!lastFrameTime) lastFrameTime = timestamp;
  
  const delta = (timestamp - lastFrameTime) / 1000; // time elapsed in seconds
  lastFrameTime = timestamp;

  const container = document.getElementById('prompter-scroll-container');
  
  // Calculate scroll velocity (pixels per second)
  // Base velocity: 40px/s at 1.0x speed, scaled by font size ratio to keep line speed readable
  const baseVelocity = 40;
  const fontSizeFactor = prompterSettings.fontSize / 48; // scale speed slightly based on text size
  const velocity = baseVelocity * prompterSettings.speed * fontSizeFactor;

  scrollPosition += delta * velocity;
  container.scrollTop = scrollPosition;

  // Check if we hit the bottom
  const maxScroll = container.scrollHeight - container.clientHeight;
  // Ensure maxScroll has loaded and is valid (greater than 10) before auto-pausing.
  // This solves layout lag bugs where clientHeight/scrollHeight are initially 0.
  if (maxScroll > 10 && container.scrollTop >= maxScroll - 5) {
    pausePrompter();
  } else {
    animationFrameId = requestAnimationFrame(scrollLoop);
  }
}

function showPrompterControls() {
  const controls = document.getElementById('prompter-controls');
  controls.style.opacity = '1';
  controls.style.transform = 'translate(-50%, 0)';
  controls.style.pointerEvents = 'auto';
  controlsVisible = true;
}

function hidePrompterControls() {
  if (!isPlaying) return; // Keep controls visible if paused
  const controls = document.getElementById('prompter-controls');
  controls.style.opacity = '0';
  controls.style.transform = 'translate(-50%, 20px)';
  controls.style.pointerEvents = 'none';
  controlsVisible = false;
}

function handleKeyDown(e) {
  // Only handle shortcuts if prompter view is active
  const prompterView = document.getElementById('prompter-view');
  if (prompterView.classList.contains('hidden')) return;

  switch (e.key) {
    case ' ':
      e.preventDefault();
      if (isPlaying) {
        pausePrompter();
      } else {
        playPrompter();
      }
      break;
    case 'ArrowUp':
      e.preventDefault();
      adjustPrompterSpeed(0.1);
      break;
    case 'ArrowDown':
      e.preventDefault();
      adjustPrompterSpeed(-0.1);
      break;
    case '[':
      adjustPrompterFont(-2);
      break;
    case ']':
      adjustPrompterFont(2);
      break;
    case 'm':
    case 'M':
      togglePrompterMirror();
      break;
    case 'Escape':
      stopPrompter();
      showView(prompterReturnView || 'library');
      break;
  }
}

// Global Initialization
document.addEventListener('DOMContentLoaded', async () => {
  // Bind navigation links
  document.querySelectorAll('.nav-lib-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      showView('library');
      loadScripts().then(() => renderScripts());
    });
  });

  document.querySelectorAll('.nav-new-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openEditor(null);
    });
  });

  document.querySelectorAll('.btn-create-script').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openEditor(null);
    });
  });

  document.querySelectorAll('.nav-settings-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      showView('settings');
    });
  });

  // Register PWA Service Worker for complete offline capabilities
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
      .then(() => console.log('[PWA] Service Worker registered successfully.'))
      .catch(err => console.error('[PWA] Service Worker registration failed:', err));
  }

  // Update time-aware humanistic greeting
  updateGreeting();

  // Initialize Modal logic
  initCategoryModal();

  // Initialize view modules
  initLibraryView();
  initEditorView();
  initSettingsView();
  initPrompterView();

  // Load initial data
  await loadCategories();
  await loadScripts();
  
  // Populate dropdowns & tab views dynamically
  populateEditorCategoryDropdown();
  renderFilterTabs();
  renderSettingsCategories();
  
  renderScripts();
  
  // Default view is Library
  showView('library');
});
