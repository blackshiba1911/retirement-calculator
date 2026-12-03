(function () {
  const THEMES = {
    latte: {
      name: '日系奶茶',
      dot: '#B3835C',
      bg: '#FAF6F0',
      header: '#F3ECE2',
      card: '#FFFFFF',
      subCard: '#F5EFE6',
      border: '#E6DCD0',
      text: '#3D312A',
      subText: '#7A6557',
      accent: '#8C6239',
      chartPalette: ['#EADBC8', '#DEC5AC', '#D1AF90', '#C29975', '#B3835C', '#9E6F4A', '#875B39', '#70482A']
    },
    white: {
      name: '極簡純白',
      dot: '#2563EB',
      bg: '#FFFFFF',
      header: '#F8FAFC',
      card: '#FFFFFF',
      subCard: '#F1F5F9',
      border: '#E2E8F0',
      text: '#1E293B',
      subText: '#64748B',
      accent: '#2563EB',
      chartPalette: ['#DBEAFE', '#BFDBFE', '#93C5FD', '#60A5FA', '#3B82F6', '#2563EB', '#1D4ED8', '#1E40AF']
    },
    navy: {
      name: '商務深藍',
      dot: '#1E3A5F',
      bg: '#F1F5F9',
      header: '#1E3A5F',
      headerText: '#FFFFFF',
      card: '#FFFFFF',
      subCard: '#E2E8F0',
      border: '#CBD5E1',
      text: '#0F172A',
      subText: '#475569',
      accent: '#1E3A5F',
      chartPalette: ['#CBD5E1', '#94A3B8', '#64748B', '#475569', '#334155', '#1E3A5F', '#2C5282', '#3B82F6']
    },
    sage: {
      name: '晨霧鼠尾草',
      dot: '#4A7C59',
      bg: '#F4F7F4',
      header: '#E8EFE9',
      card: '#FFFFFF',
      subCard: '#EBF2EC',
      border: '#D5E2D7',
      text: '#233D32',
      subText: '#557363',
      accent: '#4A7C59',
      chartPalette: ['#D8E8DC', '#BFD9C6', '#A3C9AE', '#85B895', '#68A67D', '#4A7C59', '#3A6347', '#2B4B35']
    }
  };

  const STORAGE_KEY = 'blackshiba_global_theme';

  // 1. 注入主題樣式覆寫規則
  const styleEl = document.createElement('style');
  styleEl.id = 'global-theme-style';
  document.head.appendChild(styleEl);

  function applyTheme(themeKey) {
    const t = THEMES[themeKey] || THEMES.latte;
    localStorage.setItem(STORAGE_KEY, themeKey);

    // 針對奶茶風色碼與常見 Tailwind 淺色底做統一平滑映射（保留 #FACC15 亮黃缺口不覆寫）
    styleEl.textContent = `
      body {
        background-color: ${t.bg} !important;
        color: ${t.text} !important;
        transition: background-color 0.25s ease, color 0.25s ease;
      }
      header {
        background-color: ${t.header} !important;
        border-color: ${t.border} !important;
      }
      ${t.headerText ? `header h1, header h2, header span { color: ${t.headerText} !important; }` : ''}
      .latte-card, .bg-white {
        background-color: ${t.card} !important;
        border-color: ${t.border} !important;
      }
      .bg-\\[\\#F5EFE6\\], .bg-\\[\\#FAF6F0\\], .bg-slate-50, .bg-gray-50 {
        background-color: ${t.subCard} !important;
        border-color: ${t.border} !important;
      }
      .text-\\[\\#4A3B32\\], .text-\\[\\#3D312A\\], .text-\\[\\#5C493E\\] {
        color: ${t.text} !important;
      }
      .text-\\[\\#7A6557\\], .text-\\[\\#8C6D59\\], .text-\\[\\#6E5A4F\\] {
        color: ${t.subText} !important;
      }
      .bg-\\[\\#8C6239\\], .bg-\\[\\#B3835C\\] {
        background-color: ${t.accent} !important;
      }
      .border-\\[\\#E6DCD0\\], .border-\\[\\#EFE7DC\\], .divide-\\[\\#EFE7DC\\] > :not([hidden]) ~ :not([hidden]) {
        border-color: ${t.border} !important;
      }
    `;

    // 若頁面有 Chart.js 圓餅圖（如 goalPieChart），同步更新非缺口色票
    if (typeof window.LATTE_PALETTE !== 'undefined' && Array.isArray(window.LATTE_PALETTE)) {
      window.LATTE_PALETTE.splice(0, window.LATTE_PALETTE.length, ...t.chartPalette);
      if (typeof window.calculate === 'function') {
        window.calculate();
      }
    }

    // 更新切換器按鈕選中狀態
    document.querySelectorAll('.bs-theme-opt').forEach(btn => {
      const active = btn.dataset.theme === themeKey;
      btn.style.fontWeight = active ? '700' : '500';
      btn.style.backgroundColor = active ? '#F1F5F9' : 'transparent';
    });
  }

  // 2. 建立右下角懸浮配色切換膠囊
  function mountSwitcher() {
    if (document.getElementById('bs-theme-switcher')) return;

    const wrap = document.createElement('div');
    wrap.id = 'bs-theme-switcher';
    wrap.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:9999;font-family:"Noto Sans TC",sans-serif;';

    const menu = document.createElement('div');
    menu.style.cssText = 'display:none;flex-direction:column;gap:4px;background:#FFFFFF;border:1px solid #CBD5E1;border-radius:12px;padding:6px;margin-bottom:8px;box-shadow:0 10px 25px rgba(0,0,0,0.12);min-width:136px;';

    Object.entries(THEMES).forEach(([key, cfg]) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'bs-theme-opt';
      item.dataset.theme = key;
      item.style.cssText = 'display:flex;align-items:center;gap:8px;width:100%;padding:7px 10px;border:none;border-radius:8px;cursor:pointer;font-size:13px;color:#1E293B;text-align:left;transition:background 0.15s;';
      item.innerHTML = `<span style="width:12px;height:12px;border-radius:50%;background:${cfg.dot};border:1px solid rgba(0,0,0,0.15);flex-shrink:0;"></span><span>${cfg.name}</span>`;
      item.onclick = () => {
        applyTheme(key);
        menu.style.display = 'none';
      };
      menu.appendChild(item);
    });

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.style.cssText = 'display:flex;align-items:center;gap:6px;padding:9px 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#1E293B;font-size:13px;font-weight:600;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.1);';
    toggleBtn.innerHTML = '<span>🎨</span><span>切換配色</span>';
    toggleBtn.onclick = (e) => {
      e.stopPropagation();
      menu.style.display = menu.style.display === 'none' ? 'flex' : 'none';
    };

    document.addEventListener('click', () => {
      menu.style.display = 'none';
    });

    wrap.appendChild(menu);
    wrap.appendChild(toggleBtn);
    document.body.appendChild(wrap);

    const saved = localStorage.getItem(STORAGE_KEY) || 'latte';
    applyTheme(saved);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountSwitcher);
  } else {
    mountSwitcher();
  }
})();
