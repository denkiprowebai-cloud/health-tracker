// База продуктов (32 позиции)
const PRODUCTS_DATABASE = [
  // 🍎 Фрукты (4)
  { id: 'apple', name: 'Яблоко', category: 'fruits', per100g: { calories: 52, proteins: 0.3, fats: 0.2, carbs: 9.8 } },
  { id: 'banana', name: 'Банан', category: 'fruits', per100g: { calories: 95, proteins: 1.5, fats: 0.2, carbs: 21.8 } },
  { id: 'orange', name: 'Апельсин', category: 'fruits', per100g: { calories: 43, proteins: 0.9, fats: 0.2, carbs: 8.1 } },
  { id: 'grape', name: 'Виноград', category: 'fruits', per100g: { calories: 65, proteins: 0.6, fats: 0.2, carbs: 16.8 } },

  // 🥦 Овощи (4)
  { id: 'cucumber', name: 'Огурец', category: 'vegetables', per100g: { calories: 15, proteins: 0.8, fats: 0.1, carbs: 2.8 } },
  { id: 'tomato', name: 'Томат', category: 'vegetables', per100g: { calories: 18, proteins: 0.6, fats: 0.2, carbs: 4.2 } },
  { id: 'carrot', name: 'Морковь', category: 'vegetables', per100g: { calories: 41, proteins: 0.9, fats: 0.2, carbs: 9.6 } },
  { id: 'potato', name: 'Картофель', category: 'vegetables', per100g: { calories: 77, proteins: 2.0, fats: 0.4, carbs: 16.3 } },

  // 🥩 Мясо (4)
  { id: 'chicken_breast', name: 'Куриная грудка', category: 'meat', per100g: { calories: 110, proteins: 23.6, fats: 1.9, carbs: 0.4 } },
  { id: 'beef', name: 'Говядина', category: 'meat', per100g: { calories: 250, proteins: 18.6, fats: 16.0, carbs: 0.0 } },
  { id: 'pork', name: 'Свинина (нежирная)', category: 'meat', per100g: { calories: 242, proteins: 19.0, fats: 17.0, carbs: 0.0 } },
  { id: 'turkey', name: 'Индейка', category: 'meat', per100g: { calories: 189, proteins: 19.2, fats: 0.7, carbs: 0.0 } },

  // 🐟 Рыба (3)
  { id: 'salmon', name: 'Лосось', category: 'fish', per100g: { calories: 208, proteins: 20.0, fats: 13.0, carbs: 0.0 } },
  { id: 'tuna', name: 'Тунец', category: 'fish', per100g: { calories: 139, proteins: 29.0, fats: 1.0, carbs: 0.0 } },
  { id: 'cod', name: 'Треска', category: 'fish', per100g: { calories: 82, proteins: 17.8, fats: 0.7, carbs: 0.0 } },

  // 🍚 Крупы (3)
  { id: 'buckwheat', name: 'Гречка (сухая)', category: 'grains', per100g: { calories: 313, proteins: 12.6, fats: 3.3, carbs: 62.1 } },
  { id: 'rice', name: 'Рис (сухой)', category: 'grains', per100g: { calories: 344, proteins: 7.0, fats: 1.0, carbs: 74.0 } },
  { id: 'oatmeal', name: 'Овсянка (сухая)', category: 'grains', per100g: { calories: 366, proteins: 12.3, fats: 6.2, carbs: 59.5 } },

  // 🍝 Гарниры (2)
  { id: 'pasta', name: 'Макароны (сухие)', category: 'side_dishes', per100g: { calories: 338, proteins: 10.4, fats: 1.1, carbs: 71.5 } },
  { id: 'mashed_potatoes', name: 'Картофельное пюре (готовое)', category: 'side_dishes', per100g: { calories: 106, proteins: 2.5, fats: 3.8, carbs: 15.5 } },

  // 🥛 Молочные продукты (4)
  { id: 'milk_2.5', name: 'Молоко 2.5%', category: 'dairy', per100g: { calories: 52, proteins: 2.8, fats: 2.5, carbs: 4.7 } },
  { id: 'cottage_cheese_5', name: 'Творог 5%', category: 'dairy', per100g: { calories: 121, proteins: 17.2, fats: 5.0, carbs: 1.8 } },
  { id: 'kefir_2.5', name: 'Кефир 2.5%', category: 'dairy', per100g: { calories: 53, proteins: 2.9, fats: 2.5, carbs: 4.0 } },
  { id: 'hard_cheese', name: 'Сыр твёрдый', category: 'dairy', per100g: { calories: 350, proteins: 25.0, fats: 27.0, carbs: 0.0 } },

  // 🥚 Яйца (1)
  { id: 'egg', name: 'Яйцо куриное', category: 'eggs', per100g: { calories: 155, proteins: 12.7, fats: 10.9, carbs: 0.7 } },

  // 🍰 Выпечка и сладкое (5)
  { id: 'white_bread', name: 'Хлеб белый', category: 'bakery', per100g: { calories: 266, proteins: 8.1, fats: 1.0, carbs: 52.0 } },
  { id: 'rye_bread', name: 'Хлеб ржаной', category: 'bakery', per100g: { calories: 174, proteins: 6.6, fats: 1.2, carbs: 33.4 } },
  { id: 'milk_chocolate', name: 'Шоколад молочный', category: 'bakery', per100g: { calories: 535, proteins: 6.9, fats: 30.0, carbs: 59.4 } },
  { id: 'oatmeal_cookie', name: 'Печенье овсяное', category: 'bakery', per100g: { calories: 437, proteins: 6.5, fats: 14.4, carbs: 71.8 } },
  { id: 'ice_cream', name: 'Мороженое пломбир', category: 'bakery', per100g: { calories: 227, proteins: 3.2, fats: 15.0, carbs: 20.0 } },

  // 🥜 Бонус (2)
  { id: 'walnuts', name: 'Орехи грецкие', category: 'bakery', per100g: { calories: 654, proteins: 15.2, fats: 65.2, carbs: 7.0 } },
  { id: 'honey', name: 'Мёд', category: 'bakery', per100g: { calories: 329, proteins: 0.8, fats: 0.0, carbs: 81.5 } }
];

const MealType = {
  BREAKFAST: 'breakfast',
  LUNCH: 'lunch',
  DINNER: 'dinner',
  SNACK: 'snack'
};

// Модуль Utils (утилиты)
const Utils = {
  generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  },

  parseLocalDate(dateStr) {
    const [year, month, day] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
  },

  formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  },

  formatDateDisplay(dateStr) {
    const date = this.parseLocalDate(dateStr);
    const options = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('ru-RU', options);
  },

  getCurrentDate() {
    try {
      const saved = sessionStorage.getItem('foodTracker_currentDate');
      if (saved && /^\d{4}-\d{2}-\d{2}$/.test(saved)) {
        return saved;
      }
    } catch (_) {
      // ignore sessionStorage errors
    }
    return this.formatDate(new Date());
  },

  setCurrentDate(dateStr) {
    try {
      sessionStorage.setItem('foodTracker_currentDate', dateStr);
    } catch (_) {
      // ignore sessionStorage errors
    }
  },

  shiftDate(dateStr, days) {
    const date = this.parseLocalDate(dateStr);
    date.setDate(date.getDate() + days);
    return this.formatDate(date);
  },

  searchProducts(query) {
    const normalizedQuery = query.toLowerCase().trim();
    return PRODUCTS_DATABASE.filter(product =>
      product.name.toLowerCase().includes(normalizedQuery)
    );
  },

  groupEntriesByMealType(entries) {
    const groups = {
      breakfast: [],
      lunch: [],
      dinner: [],
      snack: []
    };

    entries.forEach(entry => {
      if (groups[entry.mealType]) {
        groups[entry.mealType].push(entry);
      }
    });

    return groups;
  },

  mealTypeLabels: {
    breakfast: { name: 'Завтрак', icon: '🌅' },
    lunch: { name: 'Обед', icon: '☀️' },
    dinner: { name: 'Ужин', icon: '🌙' },
    snack: { name: 'Перекус', icon: '🍪' }
  },

  categoryLabels: {
    fruits: '🍎 Фрукты',
    vegetables: '🥦 Овощи',
    meat: '🥩 Мясо',
    fish: '🐟 Рыба',
    grains: '🍚 Крупы',
    side_dishes: '🍝 Гарниры',
    dairy: '🥛 Молочные продукты',
    eggs: '🥚 Яйца',
    bakery: '🍰 Выпечка и сладкое'
  }
};

// Модуль Storage (работа с Backend API + fallback в localStorage)
const Storage = {
  STORAGE_KEY: 'foodTracker_data_v1',
  useApi: true,
  cache: {
    entriesByDate: {},
    settings: null
  },

  getDefaultData() {
    return {
      entries: {},
      settings: {
        dailyNorm: {
          calories: 2000,
          proteins: 90,
          fats: 70,
          carbs: 250
        }
      }
    };
  },

  async init(initialDate) {
    try {
      const [productsRes, settingsRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/settings')
      ]);

      if (!productsRes.ok || !settingsRes.ok) {
        throw new Error('Backend API unavailable');
      }

      const products = await productsRes.json();
      if (Array.isArray(products) && products.length > 0) {
        PRODUCTS_DATABASE.splice(0, PRODUCTS_DATABASE.length, ...products);
      }

      this.cache.settings = await settingsRes.json();
      this.useApi = true;
      await this.fetchDateRange(Utils.shiftDate(initialDate, -6), initialDate);
    } catch (_) {
      this.useApi = false;
      const existing = this.load();
      if (!existing) {
        this.save(this.getDefaultData());
      }
    }
  },

  async fetchDate(date) {
    if (!this.useApi) return;
    try {
      const res = await fetch(`/api/entries?date=${encodeURIComponent(date)}`);
      if (res.ok) {
        this.cache.entriesByDate[date] = await res.json();
      }
    } catch (error) {
      console.error('Ошибка загрузки записей:', error);
    }
  },

  async fetchDateRange(from, to) {
    if (!this.useApi) return;
    try {
      const res = await fetch(`/api/entries?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`);
      if (!res.ok) return;
      const entries = await res.json();

      // Инициализируем все дни диапазона пустыми массивами
      let cursor = from;
      while (cursor <= to) {
        this.cache.entriesByDate[cursor] = [];
        cursor = Utils.shiftDate(cursor, 1);
      }
      entries.forEach(entry => {
        if (!this.cache.entriesByDate[entry.date]) {
          this.cache.entriesByDate[entry.date] = [];
        }
        this.cache.entriesByDate[entry.date].push(entry);
      });
    } catch (error) {
      console.error('Ошибка загрузки диапазона записей:', error);
    }
  },

  load() {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (error) {
      console.error('Ошибка чтения localStorage:', error);
    }
    return null;
  },

  save(data) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Ошибка записи localStorage:', error);
    }
  },

  getEntriesByDate(date) {
    if (this.useApi) {
      return this.cache.entriesByDate[date] || [];
    }
    const data = this.load() || this.getDefaultData();
    return data.entries[date] || [];
  },

  async addEntry(entry) {
    if (this.useApi) {
      const res = await fetch('/api/entries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: entry.date,
          mealType: entry.mealType,
          productId: entry.productId,
          grams: entry.grams
        })
      });
      if (!res.ok) {
        throw new Error('Ошибка сохранения записи на сервере');
      }
      const created = await res.json();
      if (!this.cache.entriesByDate[created.date]) {
        this.cache.entriesByDate[created.date] = [];
      }
      this.cache.entriesByDate[created.date].push(created);
      return created;
    }

    const data = this.load() || this.getDefaultData();
    if (!data.entries[entry.date]) {
      data.entries[entry.date] = [];
    }
    data.entries[entry.date].push(entry);
    this.save(data);
    return entry;
  },

  async deleteEntry(date, entryId) {
    if (this.useApi) {
      const res = await fetch(`/api/entries/${encodeURIComponent(entryId)}`, {
        method: 'DELETE'
      });
      if (!res.ok) {
        throw new Error('Ошибка удаления записи на сервере');
      }
      if (this.cache.entriesByDate[date]) {
        this.cache.entriesByDate[date] = this.cache.entriesByDate[date].filter(e => e.id !== entryId);
      }
      return;
    }

    const data = this.load() || this.getDefaultData();
    if (data.entries[date]) {
      data.entries[date] = data.entries[date].filter(e => e.id !== entryId);
      this.save(data);
    }
  },

  getSettings() {
    if (this.useApi && this.cache.settings) {
      return this.cache.settings;
    }
    const data = this.load() || this.getDefaultData();
    return data.settings;
  },

  async updateSettings(settings) {
    if (this.useApi) {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });
      if (!res.ok) {
        throw new Error('Ошибка сохранения настроек на сервере');
      }
      this.cache.settings = await res.json();
      return;
    }

    const data = this.load() || this.getDefaultData();
    data.settings = settings;
    this.save(data);
  }
};

// Модуль Calculator (расчёт КБЖУ)
const Calculator = {
  calculateNutrients(product, grams) {
    const multiplier = grams / 100;
    return {
      calories: Math.round(product.per100g.calories * multiplier),
      proteins: parseFloat((product.per100g.proteins * multiplier).toFixed(1)),
      fats: parseFloat((product.per100g.fats * multiplier).toFixed(1)),
      carbs: parseFloat((product.per100g.carbs * multiplier).toFixed(1))
    };
  },

  calculateDailyTotal(entries) {
    const raw = entries.reduce((total, entry) => {
      total.calories += entry.calories;
      total.proteins += entry.proteins;
      total.fats += entry.fats;
      total.carbs += entry.carbs;
      return total;
    }, { calories: 0, proteins: 0, fats: 0, carbs: 0 });

    return {
      calories: Math.round(raw.calories),
      proteins: parseFloat(raw.proteins.toFixed(1)),
      fats: parseFloat(raw.fats.toFixed(1)),
      carbs: parseFloat(raw.carbs.toFixed(1))
    };
  },

  calculatePercentage(current, norm) {
    if (!norm || norm <= 0) return 0;
    return Math.min(Math.round((current / norm) * 100), 100);
  },

  getProgressColor(percentage) {
    if (percentage < 70) return 'green';
    if (percentage < 100) return 'yellow';
    return 'red';
  }
};

// Модуль Renderer (отрисовка UI)
const Renderer = {
  renderDailySummary(date) {
    const summaryContainer = document.getElementById('daily-summary');
    if (!summaryContainer) return;

    const entries = Storage.getEntriesByDate(date);
    const totals = Calculator.calculateDailyTotal(entries);
    const settings = Storage.getSettings();

    const metrics = [
      { label: 'Калории', icon: '🔥', current: totals.calories, norm: settings.dailyNorm.calories, unit: 'ккал' },
      { label: 'Белки', icon: '🥩', current: totals.proteins, norm: settings.dailyNorm.proteins, unit: 'г' },
      { label: 'Жиры', icon: '🧈', current: totals.fats, norm: settings.dailyNorm.fats, unit: 'г' },
      { label: 'Углеводы', icon: '🍞', current: totals.carbs, norm: settings.dailyNorm.carbs, unit: 'г' }
    ];

    summaryContainer.innerHTML = metrics.map(metric => {
      const percentage = Calculator.calculatePercentage(metric.current, metric.norm);
      const color = Calculator.getProgressColor(percentage);

      return `
        <div class="metric">
          <div class="metric-header">
            <span class="metric-icon">${metric.icon}</span>
            <span class="metric-label">${metric.label}</span>
            <span class="metric-value">${metric.current} / ${metric.norm} ${metric.unit}</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill ${color}" style="width: ${percentage}%"></div>
          </div>
        </div>
      `;
    }).join('');
  },

  renderEntriesList(date) {
    const container = document.getElementById('entries-list');
    if (!container) return;

    const entries = Storage.getEntriesByDate(date);
    const groups = Utils.groupEntriesByMealType(entries);
    container.innerHTML = '';

    Object.entries(groups).forEach(([mealType, mealEntries]) => {
      const mealInfo = Utils.mealTypeLabels[mealType];
      const mealTotals = Calculator.calculateDailyTotal(mealEntries);

      const groupEl = document.createElement('div');
      groupEl.className = 'meal-group';

      const headerEl = document.createElement('div');
      headerEl.className = 'meal-header';

      const dotSpan = document.createElement('span');
      dotSpan.className = `meal-color-dot ${mealType}`;

      const nameSpan = document.createElement('span');
      nameSpan.className = 'meal-name';
      nameSpan.textContent = `${mealInfo.icon} ${mealInfo.name}`;

      const badgeSpan = document.createElement('span');
      badgeSpan.className = 'meal-kcal-badge';
      badgeSpan.textContent = `${mealTotals.calories} ккал`;

      headerEl.append(dotSpan, nameSpan, badgeSpan);

      const entriesEl = document.createElement('div');
      entriesEl.className = 'meal-entries';

      if (mealEntries.length > 0) {
        mealEntries.forEach(entry => {
          const itemEl = document.createElement('div');
          itemEl.className = 'entry-item';
          itemEl.dataset.id = entry.id;

          const infoEl = document.createElement('div');
          infoEl.className = 'entry-info';

          const prodName = document.createElement('span');
          prodName.className = 'entry-name';
          prodName.textContent = entry.productName;

          const metaEl = document.createElement('span');
          metaEl.className = 'entry-meta';
          metaEl.textContent = `${entry.grams} г · ${entry.calories} ккал (Б ${entry.proteins} / Ж ${entry.fats} / У ${entry.carbs})`;

          infoEl.append(prodName, metaEl);

          const delBtn = document.createElement('button');
          delBtn.className = 'delete-btn';
          delBtn.dataset.id = entry.id;
          delBtn.dataset.date = date;
          delBtn.setAttribute('aria-label', 'Удалить запись');
          delBtn.textContent = '🗑️';

          itemEl.append(infoEl, delBtn);
          entriesEl.appendChild(itemEl);
        });
      } else {
        const emptyEl = document.createElement('div');
        emptyEl.className = 'empty-message';
        emptyEl.textContent = 'Пусто';
        entriesEl.appendChild(emptyEl);
      }

      groupEl.append(headerEl, entriesEl);
      container.appendChild(groupEl);
    });
  },

  renderDateNavigation(currentDate) {
    const dateDisplay = document.getElementById('date-display');
    if (dateDisplay) {
      dateDisplay.textContent = Utils.formatDateDisplay(currentDate);
    }
  },

  renderProductOptions() {
    const select = document.getElementById('product');
    if (!select) return;
    select.innerHTML = '<option value="">Выберите продукт</option>';
    PRODUCTS_DATABASE.forEach(product => {
      const option = document.createElement('option');
      option.value = product.id;
      option.textContent = product.name;
      select.appendChild(option);
    });
  },

  renderCalorieGridSummary(date) {
    const container = document.getElementById('calorie-grid-summary');
    if (!container) return;

    const entries = Storage.getEntriesByDate(date);
    const totals = Calculator.calculateDailyTotal(entries);
    const norm = Storage.getSettings().dailyNorm.calories;
    const remaining = Math.max(norm - totals.calories, 0);
    const rawPct = norm > 0 ? Math.round((totals.calories / norm) * 100) : 0;
    const totalCells = 50;
    const filledCells = Math.min(Math.round((totals.calories / norm) * totalCells), totalCells);
    const isOver = totals.calories > norm;

    let gridHTML = '';
    for (let i = 0; i < totalCells; i++) {
      const cls = i < filledCells ? (isOver ? 'grid-cell over' : 'grid-cell filled') : 'grid-cell';
      gridHTML += `<span class="${cls}"></span>`;
    }

    container.innerHTML = `
      <div class="calorie-stats-left">
        <div class="calorie-stats-title">Сводка</div>
        <div class="calorie-stat-line">
          <span>Осталось Калорий</span>
          <strong>${remaining}</strong>
        </div>
        <div class="calorie-stat-line">
          <span>Употреблено Калорий</span>
          <strong>${totals.calories}</strong>
        </div>
        <div class="calorie-stat-line muted">
          <span>${rawPct}% от РСК</span>
          <span>${norm}</span>
        </div>
      </div>
      <div class="calorie-grid" aria-label="Прогресс калорий: ${rawPct}%">${gridHTML}</div>
    `;
  },

  renderMacroDonut(date) {
    const container = document.getElementById('macro-donut-card');
    if (!container) return;

    const entries = Storage.getEntriesByDate(date);
    const totals = Calculator.calculateDailyTotal(entries);
    const totalGrams = totals.carbs + totals.fats + totals.proteins;

    const carbsPct = totalGrams > 0 ? Math.round((totals.carbs / totalGrams) * 100) : 0;
    const fatsPct = totalGrams > 0 ? Math.round((totals.fats / totalGrams) * 100) : 0;
    const proteinsPct = totalGrams > 0 ? Math.max(100 - carbsPct - fatsPct, 0) : 0;

    const gradient = totalGrams > 0
      ? `conic-gradient(var(--color-carbs) 0% ${carbsPct}%, var(--color-fats) ${carbsPct}% ${carbsPct + fatsPct}%, var(--color-proteins) ${carbsPct + fatsPct}% 100%)`
      : '#e6e6e6';

    container.innerHTML = `
      <div class="macro-legend">
        <div class="macro-legend-item">
          <span class="macro-dot carbs"></span>
          <span>Углеводы: <strong>${carbsPct}%</strong> (${totals.carbs} г)</span>
        </div>
        <div class="macro-legend-item">
          <span class="macro-dot fats"></span>
          <span>Жиры: <strong>${fatsPct}%</strong> (${totals.fats} г)</span>
        </div>
        <div class="macro-legend-item">
          <span class="macro-dot proteins"></span>
          <span>Белки: <strong>${proteinsPct}%</strong> (${totals.proteins} г)</span>
        </div>
      </div>
      <div class="donut-chart" style="background: ${gradient}">
        <div class="donut-hole"></div>
      </div>
    `;
  },

  renderMealBreakdown(date) {
    const container = document.getElementById('meal-breakdown');
    if (!container) return;

    const entries = Storage.getEntriesByDate(date);
    const totals = Calculator.calculateDailyTotal(entries);
    const groups = Utils.groupEntriesByMealType(entries);

    container.innerHTML = Object.entries(groups).map(([mealType, mealEntries]) => {
      const mealInfo = Utils.mealTypeLabels[mealType];
      const mealTotal = Calculator.calculateDailyTotal(mealEntries);
      const pct = totals.calories > 0 ? Math.round((mealTotal.calories / totals.calories) * 100) : 0;

      return `
        <div class="breakdown-row">
          <div class="breakdown-left">
            <span class="meal-color-dot ${mealType}"></span>
            <span>${mealInfo.name}</span>
          </div>
          <div class="breakdown-right">
            <span class="breakdown-pct">(${pct}%)</span>
            <span class="breakdown-kcal">${mealTotal.calories}</span>
          </div>
        </div>
      `;
    }).join('');
  },

  renderWeeklyStats(endDate) {
    const container = document.getElementById('weekly-stats');
    if (!container) return;

    const normCalories = Storage.getSettings().dailyNorm.calories;
    const days = [];
    let totalWeekCalories = 0;
    let activeDays = 0;
    let maxDayCal = normCalories;

    for (let i = 6; i >= 0; i--) {
      const dayStr = Utils.shiftDate(endDate, -i);
      const entries = Storage.getEntriesByDate(dayStr);
      const groups = Utils.groupEntriesByMealType(entries);
      const dayTotal = Calculator.calculateDailyTotal(entries);

      if (dayTotal.calories > 0) {
        totalWeekCalories += dayTotal.calories;
        activeDays++;
      }
      if (dayTotal.calories > maxDayCal) {
        maxDayCal = dayTotal.calories;
      }

      const d = Utils.parseLocalDate(dayStr);
      const shortDay = d.toLocaleDateString('ru-RU', { weekday: 'short', day: 'numeric' });

      days.push({
        label: shortDay,
        isToday: i === 0,
        total: dayTotal.calories,
        byMeal: {
          breakfast: Calculator.calculateDailyTotal(groups.breakfast).calories,
          lunch: Calculator.calculateDailyTotal(groups.lunch).calories,
          dinner: Calculator.calculateDailyTotal(groups.dinner).calories,
          snack: Calculator.calculateDailyTotal(groups.snack).calories
        }
      });
    }

    const avgCalories = activeDays > 0 ? Math.round(totalWeekCalories / activeDays) : 0;

    const barsHTML = days.map(day => {
      const heightPct = maxDayCal > 0 ? Math.min(Math.round((day.total / maxDayCal) * 100), 100) : 0;
      const segs = ['breakfast', 'lunch', 'dinner', 'snack'].map(type => {
        const segPct = day.total > 0 ? (day.byMeal[type] / day.total) * 100 : 0;
        return `<div class="stack-seg ${type}" style="height: ${segPct}%"></div>`;
      }).join('');

      return `
        <div class="chart-col" title="${day.label}: ${day.total} ккал">
          <div class="chart-stack" style="height: ${heightPct}%">
            ${segs}
          </div>
        </div>
      `;
    }).join('');

    const labelsHTML = days.map(day =>
      `<span class="chart-day-label ${day.isToday ? 'today' : ''}">${day.label}</span>`
    ).join('');

    container.innerHTML = `
      <div class="weekly-header">
        <div class="weekly-title">Калории (за 7 дней)</div>
        <div class="weekly-big-num">${totalWeekCalories}</div>
        <div class="weekly-sub-row">
          <span>Среднесуточная норма: ${avgCalories}</span>
          <span>Цель: ${normCalories} ккал</span>
        </div>
      </div>
      <div class="chart-area">${barsHTML}</div>
      <div class="chart-labels">${labelsHTML}</div>
    `;
  },

  renderAll(date) {
    App.state.currentDate = date;
    App.state.entries = Storage.getEntriesByDate(date);
    App.state.settings = Storage.getSettings();
    this.renderDateNavigation(date);
    this.renderCalorieGridSummary(date);
    this.renderMacroDonut(date);
    this.renderDailySummary(date);
    this.renderEntriesList(date);
    this.renderMealBreakdown(date);
    this.renderWeeklyStats(date);
  }
};

// Модуль Handlers (обработчики событий)
const Handlers = {
  currentDate: Utils.getCurrentDate(),

  init() {
    const addForm = document.getElementById('add-entry-form');
    if (addForm) {
      addForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleAddEntry(e.target);
      });
    }

    const entriesList = document.getElementById('entries-list');
    if (entriesList) {
      entriesList.addEventListener('click', (e) => {
        const deleteBtn = e.target.closest('.delete-btn');
        if (deleteBtn) {
          const entryId = deleteBtn.dataset.id;
          const date = deleteBtn.dataset.date;
          this.handleDeleteEntry(date, entryId);
        }
      });
    }

    const prevBtn = document.getElementById('prev-date');
    if (prevBtn) {
      prevBtn.addEventListener('click', async () => {
        this.currentDate = Utils.shiftDate(this.currentDate, -1);
        Utils.setCurrentDate(this.currentDate);
        await Storage.fetchDateRange(Utils.shiftDate(this.currentDate, -6), this.currentDate);
        Renderer.renderAll(this.currentDate);
      });
    }

    const nextBtn = document.getElementById('next-date');
    if (nextBtn) {
      nextBtn.addEventListener('click', async () => {
        this.currentDate = Utils.shiftDate(this.currentDate, 1);
        Utils.setCurrentDate(this.currentDate);
        await Storage.fetchDateRange(Utils.shiftDate(this.currentDate, -6), this.currentDate);
        Renderer.renderAll(this.currentDate);
      });
    }

    const settingsBtn = document.getElementById('settings-btn');
    if (settingsBtn) {
      settingsBtn.addEventListener('click', () => {
        this.openSettingsModal();
      });
    }

    const closeSettingsBtn = document.getElementById('close-settings-btn');
    if (closeSettingsBtn) {
      closeSettingsBtn.addEventListener('click', () => {
        this.closeSettingsModal();
      });
    }

    const settingsModal = document.getElementById('settings-modal');
    if (settingsModal) {
      settingsModal.addEventListener('click', (e) => {
        if (e.target.id === 'settings-modal') {
          this.closeSettingsModal();
        }
      });
    }

    const saveSettingsBtn = document.getElementById('save-settings');
    if (saveSettingsBtn) {
      saveSettingsBtn.addEventListener('click', () => {
        this.handleSaveSettings();
      });
    }

    const subTabs = document.querySelectorAll('.sub-tab');
    if (subTabs.length > 0) {
      subTabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const target = tab.dataset.tab;
          subTabs.forEach(t => {
            t.classList.toggle('active', t === tab);
            t.setAttribute('aria-selected', String(t === tab));
          });
          document.querySelectorAll('.tab-panel').forEach(panel => {
            panel.classList.toggle('active', panel.id === `tab-${target}`);
          });
        });
      });
    }
  },

  async handleAddEntry(form) {
    const mealType = form.mealType.value;
    const productId = form.product.value;
    const grams = parseFloat(form.grams.value);

    if (!Object.values(MealType).includes(mealType) || !productId || !grams || grams <= 0 || grams > 10000) {
      alert('Пожалуйста, заполните все поля корректно');
      return;
    }

    const product = PRODUCTS_DATABASE.find(p => p.id === productId);
    if (!product) {
      alert('Продукт не найден');
      return;
    }

    const nutrients = Calculator.calculateNutrients(product, grams);

    const entry = {
      id: Utils.generateUUID(),
      date: this.currentDate,
      mealType: mealType,
      productId: productId,
      productName: product.name,
      grams: grams,
      calories: nutrients.calories,
      proteins: nutrients.proteins,
      fats: nutrients.fats,
      carbs: nutrients.carbs,
      timestamp: Date.now()
    };

    try {
      await Storage.addEntry(entry);
      Renderer.renderAll(this.currentDate);
      form.reset();
      this.showToast('Продукт добавлен');
    } catch (error) {
      alert(error.message || 'Ошибка при добавлении записи');
    }
  },

  async handleDeleteEntry(date, entryId) {
    if (confirm('Удалить эту запись?')) {
      try {
        await Storage.deleteEntry(date, entryId);
        Renderer.renderAll(date);
        this.showToast('Запись удалена');
      } catch (error) {
        alert(error.message || 'Ошибка при удалении записи');
      }
    }
  },

  openSettingsModal() {
    const settings = Storage.getSettings();
    const modal = document.getElementById('settings-modal');

    document.getElementById('norm-calories').value = settings.dailyNorm.calories;
    document.getElementById('norm-proteins').value = settings.dailyNorm.proteins;
    document.getElementById('norm-fats').value = settings.dailyNorm.fats;
    document.getElementById('norm-carbs').value = settings.dailyNorm.carbs;

    modal.style.display = 'flex';
  },

  closeSettingsModal() {
    document.getElementById('settings-modal').style.display = 'none';
  },

  async handleSaveSettings() {
    const calories = parseInt(document.getElementById('norm-calories').value, 10);
    const proteins = parseInt(document.getElementById('norm-proteins').value, 10);
    const fats = parseInt(document.getElementById('norm-fats').value, 10);
    const carbs = parseInt(document.getElementById('norm-carbs').value, 10);

    if (!calories || !proteins || !fats || !carbs || calories < 1000 || calories > 10000 || proteins < 10 || proteins > 500 || fats < 10 || fats > 500 || carbs < 10 || carbs > 1000) {
      alert('Пожалуйста, заполните все поля корректными значениями');
      return;
    }

    const settings = {
      dailyNorm: { calories, proteins, fats, carbs }
    };

    try {
      await Storage.updateSettings(settings);
      this.closeSettingsModal();
      Renderer.renderAll(this.currentDate);
      this.showToast('Настройки сохранены');
    } catch (error) {
      alert(error.message || 'Ошибка при сохранении настроек');
    }
  },

  showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 2000);
  }
};

// Модульная структура приложения
const App = {
  state: {
    currentDate: Handlers.currentDate,
    entries: [],
    settings: Storage.getDefaultData().settings
  },
  database: PRODUCTS_DATABASE,
  storage: Storage,
  calculator: Calculator,
  renderer: Renderer,
  handlers: Handlers,
  utils: Utils
};

// Точка входа
document.addEventListener('DOMContentLoaded', async () => {
  await Storage.init(Handlers.currentDate);
  Renderer.renderProductOptions();
  Handlers.init();
  Renderer.renderAll(Handlers.currentDate);
});
