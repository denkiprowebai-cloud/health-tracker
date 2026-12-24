# 📋 SPEC: FoodTracker - Веб-приложение для учёта питания

## 1. Архитектура приложения

### 1.1. Технологический стек
- **HTML5**: Семантическая разметка
- **CSS3**: Переменные CSS, Flexbox/Grid, медиа-запросы
- **Vanilla JavaScript (ES6+)**: Модульная структура без фреймворков
- **Хранилище**: `localStorage` (ключ: `foodTracker_data_v1`)

### 1.2. Структура файлов
```
project/
├── index.html          # Разметка приложения
├── styles.css          # Стили и адаптивность
└── script.js           # Вся логика приложения
```

### 1.3. Архитектура script.js
```javascript
// Модульная структура внутри одного файла
const App = {
  state: {},           // Текущее состояние приложения
  database: {},        // База продуктов
  storage: {},         // Работа с localStorage
  calculator: {},      // Расчёт КБЖУ
  renderer: {},        // Отрисовка UI
  handlers: {},        // Обработчики событий
  utils: {}            // Утилиты
};
```

---

## 2. Модели данных

### 2.1. Модель продукта (Product)
```typescript
interface Product {
  id: string;                    // Уникальный идентификатор (slug)
  name: string;                  // Название продукта
  category: string;              // Категория из enum
  per100g: {
    calories: number;            // Калории на 100г
    proteins: number;            // Белки на 100г (г)
    fats: number;                // Жиры на 100г (г)
    carbs: number;               // Углеводы на 100г (г)
  };
}

enum ProductCategory {
  FRUITS = 'fruits',
  VEGETABLES = 'vegetables',
  MEAT = 'meat',
  FISH = 'fish',
  GRAINS = 'grains',
  SIDE_DISHES = 'side_dishes',
  DAIRY = 'dairy',
  EGGS = 'eggs',
  BAKERY = 'bakery'
}
```

### 2.2. Модель записи приёма пищи (MealEntry)
```typescript
interface MealEntry {
  id: string;                    // UUID v4
  date: string;                  // Формат: YYYY-MM-DD
  mealType: MealType;            // Тип приёма пищи
  productId: string;             // ID продукта из базы
  productName: string;           // Название продукта (для отображения)
  grams: number;                 // Масса порции (г)
  calories: number;              // Рассчитанные калории
  proteins: number;              // Рассчитанные белки (г)
  fats: number;                  // Рассчитанные жиры (г)
  carbs: number;                 // Рассчитанные углеводы (г)
  timestamp: number;             // Unix timestamp в миллисекундах
}

enum MealType {
  BREAKFAST = 'breakfast',       // Завтрак
  LUNCH = 'lunch',               // Обед
  DINNER = 'dinner',             // Ужин
  SNACK = 'snack'                // Перекус
}
```

### 2.3. Модель настроек (Settings)
```typescript
interface Settings {
  dailyNorm: {
    calories: number;            // Дневная норма калорий (по умолчанию: 2000)
    proteins: number;            // Дневная норма белков (по умолчанию: 90)
    fats: number;                // Дневная норма жиров (по умолчанию: 70)
    carbs: number;               // Дневная норма углеводов (по умолчанию: 250)
  };
}
```

### 2.4. Структура данных в localStorage
```typescript
interface StorageData {
  entries: Record<string, MealEntry[]>;  // Ключ: дата (YYYY-MM-DD), значение: массив записей
  settings: Settings;                     // Настройки пользователя
}
```

---

## 3. База продуктов (32 позиции)

### 3.1. Полный список продуктов
```javascript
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
```

---

## 4. Функциональные модули

### 4.1. Модуль Storage (работа с localStorage)

```javascript
const Storage = {
  STORAGE_KEY: 'foodTracker_data_v1',
  
  // Инициализация хранилища
  init() {
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      const initialData = {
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
      this.save(initialData);
    }
  },
  
  // Получить все данные
  load() {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  },
  
  // Сохранить все данные
  save(data) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
  },
  
  // Получить записи за конкретную дату
  getEntriesByDate(date) {
    const data = this.load();
    return data.entries[date] || [];
  },
  
  // Добавить запись
  addEntry(entry) {
    const data = this.load();
    if (!data.entries[entry.date]) {
      data.entries[entry.date] = [];
    }
    data.entries[entry.date].push(entry);
    this.save(data);
  },
  
  // Удалить запись
  deleteEntry(date, entryId) {
    const data = this.load();
    if (data.entries[date]) {
      data.entries[date] = data.entries[date].filter(e => e.id !== entryId);
      this.save(data);
    }
  },
  
  // Получить настройки
  getSettings() {
    const data = this.load();
    return data.settings;
  },
  
  // Обновить настройки
  updateSettings(settings) {
    const data = this.load();
    data.settings = settings;
    this.save(data);
  }
};
```

### 4.2. Модуль Calculator (расчёт КБЖУ)

```javascript
const Calculator = {
  // Расчёт КБЖУ для порции
  calculateNutrients(product, grams) {
    const multiplier = grams / 100;
    return {
      calories: Math.round(product.per100g.calories * multiplier),
      proteins: parseFloat((product.per100g.proteins * multiplier).toFixed(1)),
      fats: parseFloat((product.per100g.fats * multiplier).toFixed(1)),
      carbs: parseFloat((product.per100g.carbs * multiplier).toFixed(1))
    };
  },
  
  // Подсчёт суммы КБЖУ за день
  calculateDailyTotal(entries) {
    return entries.reduce((total, entry) => {
      total.calories += entry.calories;
      total.proteins += entry.proteins;
      total.fats += entry.fats;
      total.carbs += entry.carbs;
      return total;
    }, { calories: 0, proteins: 0, fats: 0, carbs: 0 });
  },
  
  // Расчёт процента от нормы
  calculatePercentage(current, norm) {
    return Math.min(Math.round((current / norm) * 100), 100);
  },
  
  // Определение цвета прогресс-бара
  getProgressColor(percentage) {
    if (percentage < 70) return 'green';
    if (percentage < 100) return 'yellow';
    return 'red';
  }
};
```

### 4.3. Модуль Utils (утилиты)

```javascript
const Utils = {
  // Генерация UUID v4
  generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  },
  
  // Форматирование даты в YYYY-MM-DD
  formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  },
  
  // Форматирование даты для отображения
  formatDateDisplay(dateStr) {
    const date = new Date(dateStr);
    const options = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('ru-RU', options);
  },
  
  // Получение текущей даты
  getCurrentDate() {
    return this.formatDate(new Date());
  },
  
  // Сдвиг даты на N дней
  shiftDate(dateStr, days) {
    const date = new Date(dateStr);
    date.setDate(date.getDate() + days);
    return this.formatDate(date);
  },
  
  // Поиск продукта по названию
  searchProducts(query) {
    const normalizedQuery = query.toLowerCase().trim();
    return PRODUCTS_DATABASE.filter(product => 
      product.name.toLowerCase().includes(normalizedQuery)
    );
  },
  
  // Группировка записей по типу приёма пищи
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
  
  // Маппинг типов приёма пищи
  mealTypeLabels: {
    breakfast: { name: 'Завтрак', icon: '🌅' },
    lunch: { name: 'Обед', icon: '☀️' },
    dinner: { name: 'Ужин', icon: '🌙' },
    snack: { name: 'Перекус', icon: '🍪' }
  },
  
  // Маппинг категорий продуктов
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
```

### 4.4. Модуль Renderer (отрисовка UI)

```javascript
const Renderer = {
  // Отрисовка сводки за день
  renderDailySummary(date) {
    const entries = Storage.getEntriesByDate(date);
    const totals = Calculator.calculateDailyTotal(entries);
    const settings = Storage.getSettings();
    
    const summaryContainer = document.getElementById('daily-summary');
    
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
  
  // Отрисовка списка записей
  renderEntriesList(date) {
    const entries = Storage.getEntriesByDate(date);
    const groups = Utils.groupEntriesByMealType(entries);
    const container = document.getElementById('entries-list');
    
    container.innerHTML = Object.entries(groups).map(([mealType, mealEntries]) => {
      const mealInfo = Utils.mealTypeLabels[mealType];
      
      const entriesHTML = mealEntries.length > 0 
        ? mealEntries.map(entry => `
            <div class="entry-item" data-id="${entry.id}">
              <div class="entry-info">
                <span class="entry-name">${entry.productName}</span>
                <span class="entry-grams">${entry.grams} г</span>
                <span class="entry-calories">${entry.calories} ккал</span>
              </div>
              <button class="delete-btn" data-id="${entry.id}" data-date="${date}">🗑️</button>
            </div>
          `).join('')
        : '<div class="empty-message">Пусто</div>';
      
      return `
        <div class="meal-group">
          <div class="meal-header">
            <span class="meal-icon">${mealInfo.icon}</span>
            <span class="meal-name">${mealInfo.name}</span>
          </div>
          <div class="meal-entries">
            ${entriesHTML}
          </div>
        </div>
      `;
    }).join('');
  },
  
  // Отрисовка даты с навигацией
  renderDateNavigation(currentDate) {
    const dateDisplay = document.getElementById('date-display');
    dateDisplay.textContent = Utils.formatDateDisplay(currentDate);
  },
  
  // Отрисовка списка продуктов в select
  renderProductOptions() {
    const select = document.getElementById('product-select');
    select.innerHTML = '<option value="">Выберите продукт</option>' +
      PRODUCTS_DATABASE.map(product => 
        `<option value="${product.id}">${product.name}</option>`
      ).join('');
  },
  
  // Обновление всего интерфейса
  renderAll(date) {
    this.renderDateNavigation(date);
    this.renderDailySummary(date);
    this.renderEntriesList(date);
  }
};
```

### 4.5. Модуль Handlers (обработчики событий)

```javascript
const Handlers = {
  currentDate: Utils.getCurrentDate(),
  
  // Инициализация обработчиков
  init() {
    // Добавление записи
    document.getElementById('add-entry-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleAddEntry(e.target);
    });
    
    // Удаление записи (делегирование)
    document.getElementById('entries-list').addEventListener('click', (e) => {
      if (e.target.classList.contains('delete-btn')) {
        const entryId = e.target.dataset.id;
        const date = e.target.dataset.date;
        this.handleDeleteEntry(date, entryId);
      }
    });
    
    // Навигация по датам
    document.getElementById('prev-date').addEventListener('click', () => {
      this.currentDate = Utils.shiftDate(this.currentDate, -1);
      Renderer.renderAll(this.currentDate);
    });
    
    document.getElementById('next-date').addEventListener('click', () => {
      this.currentDate = Utils.shiftDate(this.currentDate, 1);
      Renderer.renderAll(this.currentDate);
    });
    
    // Открытие настроек
    document.getElementById('settings-btn').addEventListener('click', () => {
      this.openSettingsModal();
    });
    
    // Сохранение настроек
    document.getElementById('save-settings').addEventListener('click', () => {
      this.handleSaveSettings();
    });
  },
  
  // Обработка добавления записи
  handleAddEntry(form) {
    const mealType = form.mealType.value;
    const productId = form.product.value;
    const grams = parseFloat(form.grams.value);
    
    if (!mealType || !productId || !grams || grams <= 0) {
      alert('Пожалуйста, заполните все поля корректно');
      return;
    }
    
    const product = PRODUCTS_DATABASE.find(p => p.id === productId);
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
    
    Storage.addEntry(entry);
    Renderer.renderAll(this.currentDate);
    form.reset();
    
    this.showToast('Продукт добавлен');
  },
  
  // Обработка удаления записи
  handleDeleteEntry(date, entryId) {
    if (confirm('Удалить эту запись?')) {
      Storage.deleteEntry(date, entryId);
      Renderer.renderAll(date);
      this.showToast('Запись удалена');
    }
  },
  
  // Открытие модального окна настроек
  openSettingsModal() {
    const settings = Storage.getSettings();
    const modal = document.getElementById('settings-modal');
    
    document.getElementById('norm-calories').value = settings.dailyNorm.calories;
    document.getElementById('norm-proteins').value = settings.dailyNorm.proteins;
    document.getElementById('norm-fats').value = settings.dailyNorm.fats;
    document.getElementById('norm-carbs').value = settings.dailyNorm.carbs;
    
    modal.style.display = 'flex';
  },
  
  // Закрытие модального окна
  closeSettingsModal() {
    document.getElementById('settings-modal').style.display = 'none';
  },
  
  // Сохранение настроек
  handleSaveSettings() {
    const calories = parseInt(document.getElementById('norm-calories').value);
    const proteins = parseInt(document.getElementById('norm-proteins').value);
    const fats = parseInt(document.getElementById('norm-fats').value);
    const carbs = parseInt(document.getElementById('norm-carbs').value);
    
    if (!calories || !proteins || !fats || !carbs) {
      alert('Пожалуйста, заполните все поля');
      return;
    }
    
    const settings = {
      dailyNorm: { calories, proteins, fats, carbs }
    };
    
    Storage.updateSettings(settings);
    this.closeSettingsModal();
    Renderer.renderAll(this.currentDate);
    this.showToast('Настройки сохранены');
  },
  
  // Показ toast-уведомления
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
```

---

## 5. HTML структура (index.html)

```html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FoodTracker - Учёт питания</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="container">
    <!-- Header -->
    <header class="header">
      <h1 class="logo">🍽️ FoodTracker</h1>
      <button id="settings-btn" class="icon-btn">⚙️</button>
    </header>
    
    <!-- Date Navigation -->
    <div class="date-nav">
      <button id="prev-date" class="nav-btn">←</button>
      <span id="date-display" class="date-display"></span>
      <button id="next-date" class="nav-btn">→</button>
    </div>
    
    <!-- Daily Summary -->
    <section class="card">
      <h2 class="card-title">📊 Сводка за день</h2>
      <div id="daily-summary" class="summary"></div>
    </section>
    
    <!-- Add Entry Form -->
    <section class="card">
      <h2 class="card-title">➕ Добавить продукт</h2>
      <form id="add-entry-form" class="form">
        <div class="form-group">
          <label for="meal-type">Приём пищи</label>
          <select id="meal-type" name="mealType" required>
            <option value="">Выберите тип</option>
            <option value="breakfast">🌅 Завтрак</option>
            <option value="lunch">☀️ Обед</option>
            <option value="dinner">🌙 Ужин</option>
            <option value="snack">🍪 Перекус</option>
          </select>
        </div>
        
        <div class="form-group">
          <label for="product">Продукт</label>
          <select id="product" name="product" required>
            <!-- Заполняется динамически -->
          </select>
        </div>
        
        <div class="form-group">
          <label for="grams">Масса (г)</label>
          <input type="number" id="grams" name="grams" min="1" step="1" required>
        </div>
        
        <button type="submit" class="btn-primary">Добавить</button>
      </form>
    </section>
    
    <!-- Entries List -->
    <section class="card">
      <h2 class="card-title">📋 Записи за день</h2>
      <div id="entries-list" class="entries-list"></div>
    </section>
  </div>
  
  <!-- Settings Modal -->
  <div id="settings-modal" class="modal">
    <div class="modal-content">
      <div class="modal-header">
        <h2>⚙️ Настройки дневной нормы</h2>
        <button class="close-btn" onclick="Handlers.closeSettingsModal()">×</button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label for="norm-calories">Калории (ккал)</label>
          <input type="number" id="norm-calories" min="1000" max="10000">
        </div>
        <div class="form-group">
          <label for="norm-proteins">Белки (г)</label>
          <input type="number" id="norm-proteins" min="10" max="500">
        </div>
        <div class="form-group">
          <label for="norm-fats">Жиры (г)</label>
          <input type="number" id="norm-fats" min="10" max="500">
        </div>
        <div class="form-group">
          <label for="norm-carbs">Углеводы (г)</label>
          <input type="number" id="norm-carbs" min="10" max="1000">
        </div>
      </div>
      <div class="modal-footer">
        <button id="save-settings" class="btn-primary">Сохранить</button>
      </div>
    </div>
  </div>
  
  <script src="script.js"></script>
</body>
</html>
```

---

## 6. CSS стили (styles.css)

```css
/* Переменные CSS */
:root {
  --primary-color: #4CAF50;
  --secondary-color: #FF9800;
  --danger-color: #F44336;
  --success-color: #4CAF50;
  --warning-color: #FFC107;
  --bg-color: #f5f5f5;
  --card-bg: #ffffff;
  --text-primary: #333333;
  --text-secondary: #666666;
  --border-color: #e0e0e0;
  --shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  --radius: 8px;
}

/* Базовые стили */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  background-color: var(--bg-color);
  color: var(--text-primary);
  line-height: 1.6;
}

.container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

/* Header */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.logo {
  font-size: 24px;
  font-weight: 700;
}

.icon-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  padding: 8px;
  border-radius: var(--radius);
  transition: background-color 0.2s;
}

.icon-btn:hover {
  background-color: var(--border-color);
}

/* Date Navigation */
.date-nav {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}

.nav-btn {
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  padding: 8px 16px;
  border-radius: var(--radius);
  cursor: pointer;
  font-size: 18px;
  transition: all 0.2s;
}

.nav-btn:hover {
  background-color: var(--primary-color);
  color: white;
}

.date-display {
  font-size: 18px;
  font-weight: 600;
  min-width: 200px;
  text-align: center;
}

/* Cards */
.card {
  background-color: var(--card-bg);
  border-radius: var(--radius);
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: var(--shadow);
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
}

/* Daily Summary */
.summary {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.metric {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.metric-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.metric-icon {
  font-size: 20px;
}

.metric-label {
  font-weight: 600;
  flex: 1;
}

.metric-value {
  color: var(--text-secondary);
  font-size: 14px;
}

.progress-bar {
  height: 24px;
  background-color: var(--border-color);
  border-radius: 12px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  transition: width 0.4s ease, background-color 0.3s;
  border-radius: 12px;
}

.progress-fill.green {
  background-color: var(--success-color);
}

.progress-fill.yellow {
  background-color: var(--warning-color);
}

.progress-fill.red {
  background-color: var(--danger-color);
}

/* Form */
.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-weight: 500;
  font-size: 14px;
}

.form-group select,
.form-group input {
  padding: 10px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  font-size: 16px;
  transition: border-color 0.2s;
}

.form-group select:focus,
.form-group input:focus {
  outline: none;
  border-color: var(--primary-color);
}

.btn-primary {
  background-color: var(--primary-color);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: var(--radius);
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-primary:hover {
  background-color: #45a049;
}

/* Entries List */
.entries-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.meal-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.meal-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
}

.meal-icon {
  font-size: 20px;
}

.meal-entries {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.entry-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background-color: var(--bg-color);
  border-radius: var(--radius);
  transition: background-color 0.2s;
}

.entry-item:hover {
  background-color: var(--border-color);
}

.entry-info {
  display: flex;
  gap: 12px;
  align-items: center;
}

.entry-name {
  font-weight: 500;
}

.entry-grams,
.entry-calories {
  color: var(--text-secondary);
  font-size: 14px;
}

.delete-btn {
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: var(--radius);
  transition: background-color 0.2s;
}

.delete-btn:hover {
  background-color: var(--danger-color);
}

.empty-message {
  text-align: center;
  color: var(--text-secondary);
  padding: 20px;
  font-style: italic;
}

/* Modal */
.modal {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background-color: var(--card-bg);
  border-radius: var(--radius);
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid var(--border-color);
}

.modal-header h2 {
  font-size: 20px;
}

.close-btn {
  background: none;
  border: none;
  font-size: 28px;
  cursor: pointer;
  color: var(--text-secondary);
  line-height: 1;
}

.close-btn:hover {
  color: var(--danger-color);
}

.modal-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.modal-footer {
  padding: 20px;
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: flex-end;
}

/* Toast */
.toast {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%) translateY(100px);
  background-color: var(--text-primary);
  color: white;
  padding: 12px 24px;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  opacity: 0;
  transition: all 0.3s;
  z-index: 2000;
}

.toast.show {
  transform: translateX(-50%) translateY(0);
  opacity: 1;
}

/* Адаптивность */
@media (max-width: 600px) {
  .container {
    padding: 10px;
  }
  
  .card {
    padding: 16px;
  }
  
  .date-display {
    font-size: 16px;
    min-width: 160px;
  }
  
  .entry-info {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
}
```

---

## 7. Инициализация приложения

```javascript
// Точка входа
document.addEventListener('DOMContentLoaded', () => {
  // Инициализация хранилища
  Storage.init();
  
  // Отрисовка списка продуктов
  Renderer.renderProductOptions();
  
  // Инициализация обработчиков
  Handlers.init();
  
  // Первоначальная отрисовка
  Renderer.renderAll(Handlers.currentDate);
});
```

---

## 8. Ключевые алгоритмы

### 8.1. Расчёт КБЖУ
```
Входные данные: product (объект с per100g), grams (число)
Алгоритм:
1. multiplier = grams / 100
2. calories = round(product.per100g.calories * multiplier)
3. proteins = round(product.per100g.proteins * multiplier, 1)
4. fats = round(product.per100g.fats * multiplier, 1)
5. carbs = round(product.per100g.carbs * multiplier, 1)
6. Вернуть объект { calories, proteins, fats, carbs }
```

### 8.2. Подсчёт дневной суммы
```
Входные данные: entries (массив записей)
Алгоритм:
1. Инициализировать total = { calories: 0, proteins: 0, fats: 0, carbs: 0 }
2. Для каждой записи в entries:
   - total.calories += entry.calories
   - total.proteins += entry.proteins
   - total.fats += entry.fats
   - total.carbs += entry.carbs
3. Вернуть total
```

### 8.3. Цветовая индикация прогресс-бара
```
Входные данные: percentage (число от 0 до 100+)
Алгоритм:
1. Если percentage < 70 → вернуть 'green'
2. Если percentage < 100 → вернуть 'yellow'
3. Иначе → вернуть 'red'
```

---

## 9. Состояния приложения

### 9.1. Глобальное состояние
```javascript
const state = {
  currentDate: '2026-12-23',           // Текущая выбранная дата
  entries: [],                          // Записи за текущую дату
  settings: {                           // Настройки пользователя
    dailyNorm: {
      calories: 2000,
      proteins: 90,
      fats: 70,
      carbs: 250
    }
  }
};
```

### 9.2. Жизненный цикл данных
```
1. Инициализация:
   - Проверка localStorage
   - Если данных нет → создать структуру по умолчанию
   - Загрузить данные в state

2. Добавление записи:
   - Валидация формы
   - Расчёт КБЖУ
   - Создание объекта записи
   - Сохранение в localStorage
   - Обновление state
   - Перерисовка UI

3. Удаление записи:
   - Подтверждение действия
   - Удаление из localStorage
   - Обновление state
   - Перерисовка UI

4. Смена даты:
   - Обновление currentDate
   - Загрузка записей за новую дату
   - Перерисовка UI
```

---

## 10. Обработка ошибок

### 10.1. Валидация ввода
```javascript
// Проверка массы порции
if (!grams || grams <= 0 || grams > 10000) {
  throw new Error('Некорректная масса порции');
}

// Проверка существования продукта
if (!product) {
  throw new Error('Продукт не найден');
}

// Проверка типа приёма пищи
if (!Object.values(MealType).includes(mealType)) {
  throw new Error('Некорректный тип приёма пищи');
}
```

### 10.2. Обработка localStorage
```javascript
try {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    return JSON.parse(data);
  }
} catch (error) {
  console.error('Ошибка чтения localStorage:', error);
  return null;
}
```

---

## 11. Тестовые сценарии

### 11.1. Добавление продукта
```
Дано: Пользователь на странице приложения
Когда: Выбирает "Обед", "Куриная грудка", вводит "150" г
Тогда: 
  - Запись добавляется в localStorage
  - Сводка обновляется: +165 ккал, +35.4г белков, +2.85г жиров, +0.6г углеводов
  - Запись появляется в группе "Обед"
  - Показывается toast "Продукт добавлен"
```

### 11.2. Удаление записи
```
Дано: Есть запись "Яблоко 150г" в "Перекус"
Когда: Пользователь нажимает кнопку удаления
Тогда:
  - Появляется подтверждение
  - При подтверждении запись удаляется
  - Сводка пересчитывается
  - Показывается toast "Запись удалена"
```

### 11.3. Смена даты
```
Дано: Текущая дата "2026-12-23"
Когда: Пользователь нажимает "←"
Тогда:
  - Отображается дата "2026-12-22"
  - Загружаются записи за 22 декабря
  - Сводка пересчитывается для новой даты
```

### 11.4. Превышение нормы
```
Дано: Норма калорий 2000, текущее потребление 1900
Когда: Добавляется продукт на 200 ккал
Тогда:
  - Прогресс-бар калорий становится красным
  - Отображается "2100 / 2000 ккал"
  - Процент заполнения = 100% (ограничение)
```

---

## 12. Производительность

### 12.1. Оптимизации
- **Делегирование событий**: Один обработчик на контейнере вместо отдельных на каждой кнопке
- **Минимизация перерисовок**: Обновление только изменённых секций
- **Кэширование**: Хранение рассчитанных значений в записях
- **Lazy rendering**: Отрисовка только видимых данных

### 12.2. Целевые метрики
- Время загрузки: < 1 сек
- Время отклика на действия: < 100 мс
- Размер script.js: < 50 KB (минифицированный)
- Размер styles.css: < 20 KB (минифицированный)

---

## 13. Безопасность

### 13.1. Защита данных
- Все данные хранятся локально в localStorage
- Нет сетевых запросов
- Нет передачи данных третьим сторонам
- Нет использования внешних API

### 13.2. Валидация ввода
- Проверка всех пользовательских вводов
- Защита от XSS через textContent вместо innerHTML для пользовательских данных
- Ограничение диапазонов числовых значений

---

**Конец спецификации**

Версия: 1.0
Дата: 23 декабря 2026
Статус: ✅ Готов к реализации