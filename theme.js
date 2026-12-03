(function () {
  const THEMES = {
    latte: {
      name: '日系奶茶',
      dot: '#B3835C',
      bg: '#FAF6F0',
      header: '#F3ECE2',
      headerText: '#4A3B32',
      card: '#FFFFFF',
      subCard: '#F5EFE6',
      inputBg: '#FFFDF9',
      border: '#E6DCD0',
      text: '#3D312A',
      subText: '#7A6557',
      accent: '#8C6239',
      accentText: '#FFFFFF',
      chartPalette: ['#EADBC8', '#DEC5AC', '#D1AF90', '#C29975', '#B3835C', '#9E6F4A', '#875B39', '#70482A']
    },
    white: {
      name: '極簡純白',
      dot: '#2563EB',
      bg: '#F8FAFC',
      header: '#FFFFFF',
      headerText: '#0F172A',
      card: '#FFFFFF',
      subCard: '#F1F5F9',
      inputBg: '#FFFFFF',
      border: '#E2E8F0',
      text: '#1E293B',
      subText: '#64748B',
      accent: '#2563EB',
      accentText: '#FFFFFF',
      chartPalette: ['#DBEAFE', '#BFDBFE', '#93C5FD', '#60A5FA', '#3B82F6', '#2563EB', '#1D4ED8', '#1E40AF']
    },
    navy: {
      name: '商務深藍',
      dot: '#1E3A5F',
      bg: '#EFF3F8',
      header: '#1E3A5F',
      headerText: '#FFFFFF',
      card: '#FFFFFF',
      subCard: '#E2E8F0',
      inputBg: '#F8FAFC',
      border: '#CBD5E1',
      text: '#0F172A',
      subText: '#475569',
      accent: '#1E3A5F',
      accentText: '#FFFFFF',
      chartPalette: ['#CBD5E1', '#94A3B8', '#64748B', '#475569', '#334155', '#1E3A5F', '#2C5282', '#3B82F6']
    },
    sage: {
      name: '晨霧鼠尾草',
      dot: '#4A7C59',
      bg: '#F2F6F3',
      header: '#E4EDE6',
      headerText: '#1F362B',
      card: '#FFFFFF',
      subCard: '#EBF2EC',
      inputBg: '#FAFCFA',
      border: '#D0DFD3',
      text: '#233D32',
      subText: '#526E5E',
      accent: '#4A7C59',
      accentText: '#FFFFFF',
      chartPalette: ['#D8E8DC', '#BFD9C6', '#A3C9AE', '#85B895', '#68A67D', '#4A7C59', '#3A6347', '#2B4B35']
    }
  };

  const STORAGE_KEY = 'blackshiba_global_theme';

  const styleEl = document.createElement('style');
  styleEl.id = 'global-theme-style';
  document.head.appendChild(styleEl);

  function applyTheme(themeKey) {
    const t = THEMES[themeKey] || THEMES.latte;
    localStorage.setItem(STORAGE_KEY, themeKey);

    // 同時支援自訂 CSS 變數、Tailwind 結構與通用表單元素（保留 #FACC15 / #FEF08A 缺口亮黃區塊）
    styleEl.textContent = `
      :root {
        --bg-main: ${t.bg};
        --bg-card: ${t.card};
        --bg-sub: ${t.subCard};
        --border-color: ${t.border};
        --text-main: ${t.text};
        --text-sub: ${t.subText};
        --accent-color: ${t.accent};
      }

      html, body {
        background-color: ${t.bg} !important;
        color: ${t.text} !important;
        transition: background-color 0.25s ease, color 0.25s ease;
      }

      /* 頂部標題列 */
      header, .header, nav {
        background-color: ${t.header} !important;
        border-color: ${t.border} !important;
      }
      header h1, header h2, header p, header span, .header h1, .header p {
        color: ${t.headerText} !important;
      }

      /* 主要卡片與區塊容器（排除亮黃缺口卡片） */
      .latte-card, .card, .panel, .box,
      main section:not([class*="FACC15"]):not([class*="FEF08A"]),
      main > div > div:not([class*="FACC15"]):not([class*="FEF08A"]),
      .bg-white, [class*="bg-[#FFF"] {
        background-color: ${t.card} !important;
        border-color: ${t.border} !important;
        color: ${t.text} !important;
      }

      /* 次級底色區塊、表頭、表尾與淺色底（排除亮黃缺口與切換器本身） */
      thead tr, tfoot tr,
      .bg-\\[\\#F5EFE6\\], .bg-\\[\\#FAF6F0\\], .bg-\\[\\#F3ECE2\\],
      .bg-slate-50, .bg-slate-100, .bg-gray-50, .bg-gray-100, .bg-stone-50, .bg-amber-50 {
        background-color: ${t.subCard} !important;
        border-color: ${t.border} !important;
      }

      /* 所有文字與標籤 */
      h1, h2, h3, h4, strong, th, td {
        color: ${t.text};
      }
      label, small, .text-xs, .text-slate-500, .text-slate-600, .text-gray-500, .text-gray-600,
      .text-\\[\\#7A6557\\], .text-\\[\\#8C6D59\\], .text-\\[\\#6E5A4F\\] {
        color: ${t.subText} !important;
      }

      /* 強制保留缺口亮黃底 + 深藍字不被覆寫 */
      [class*="bg-[#FACC15]"] {
        background-color: #FACC15 !important;
        border-color: #EAB308 !important;
      }
      [class*="bg-[#FEF08A]"] {
        background-color: #FEF08A !important;
        border-color: #FACC15 !important;
      }
      [class*="text-[#1E3A8A]"], [class*="bg-[#FACC15]"] *, [class*="bg-[#FEF08A]"] * {
        color: #1E3A8A !important;
      }

      /* 所有輸入框與下拉選單 */
      input:not([type="checkbox"]):not([type="radio"]):not([type="range"]),
      select, textarea, .latte-input {
        background-color: ${t.inputBg} !important;
        border: 1px solid ${t.border} !important;
        color: ${t.text} !important;
      }
      input:focus, select:focus, textarea:focus {
        border-color: ${t.accent} !important;
        outline: none !important;
      }

      /* 滑桿 (Range Slider) 主色 */
      input[type="range"] {
        accent-color: ${t.accent} !important;
      }

      /* 主按鈕（排除重置/刪除等白底次要按鈕與切換器） */
      button.bg-\\[\\#8C6239\\], button.bg-\\[\\#B3835C\\],
      button[class*="bg-blue-"], button[class*="bg-indigo-"], button[class*="bg-amber-"], button[class*="bg-teal-"],
      .btn-primary {
        background-color: ${t.accent} !important;
        border-color: ${t.accent} !important;
        color: ${t.accentText} !important;
      }

      /* 表格與分隔線 */
      table, th, td, tr, hr {
        border-color: ${t.border} !important;
      }
    `;

    // 同步更新 Chart.js 圓餅圖色票（若有）
    if (typeof window.LATTE_PALETTE !== 'undefined' && Array.isArray(window.LATTE_PALETTE)) {
      window.LATTE_PALETTE.splice(0, window.LATTE_PALETTE.length, ...t.chartPalette);
      if (typeof window.calculate === 'function') {
        window.calculate();
      }
    }

    document.querySelectorAll('.bs-theme-opt').forEach(btn => {
      const active = btn.dataset.theme === themeKey;
      btn.style.fontWeight = active ? '700' : '500';
      btn.style.backgroundColor = active ? '#F1F5F9' : 'transparent';
    });
  }

  function mountSwitcher() {
    if (document.getElementById('bs-theme-switcher')) return;

    const wrap = document.createElement('div');
    wrap.id = 'bs-theme-switcher';
    wrap.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:9999;font-family:"Noto Sans TC",sans-serif;';

    const menu = document.createElement('div');
    menu.style.cssText = 'display:none;flex-direction:column;gap:4px;background:#FFFFFF;border:1px solid #CBD5E1;border-radius:12px;padding:6px;margin-bottom:8px;box-shadow:0 10px 25px rgba(0,0,0,0.14);min-width:138px;';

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
    toggleBtn.style.cssText = 'display:flex;align-items:center;gap:6px;padding:9px 14px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;color:#1E293B;font-size:13px;font-weight:600;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.12);';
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
