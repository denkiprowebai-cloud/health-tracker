const { createClient } = require('@libsql/client');

const dbUrl = process.env.TURSO_DATABASE_URL || 'file:foodtracker.db';
const authToken = process.env.TURSO_AUTH_TOKEN;

const db = createClient({
  url: dbUrl,
  ...(authToken ? { authToken } : {})
});

const INITIAL_PRODUCTS = [
  { id: 'apple', name: 'Яблоко', category: 'fruits', per100g: { calories: 52, proteins: 0.3, fats: 0.2, carbs: 9.8 } },
  { id: 'banana', name: 'Банан', category: 'fruits', per100g: { calories: 95, proteins: 1.5, fats: 0.2, carbs: 21.8 } },
  { id: 'orange', name: 'Апельсин', category: 'fruits', per100g: { calories: 43, proteins: 0.9, fats: 0.2, carbs: 8.1 } },
  { id: 'grape', name: 'Виноград', category: 'fruits', per100g: { calories: 65, proteins: 0.6, fats: 0.2, carbs: 16.8 } },
  { id: 'cucumber', name: 'Огурец', category: 'vegetables', per100g: { calories: 15, proteins: 0.8, fats: 0.1, carbs: 2.8 } },
  { id: 'tomato', name: 'Томат', category: 'vegetables', per100g: { calories: 18, proteins: 0.6, fats: 0.2, carbs: 4.2 } },
  { id: 'carrot', name: 'Морковь', category: 'vegetables', per100g: { calories: 41, proteins: 0.9, fats: 0.2, carbs: 9.6 } },
  { id: 'potato', name: 'Картофель', category: 'vegetables', per100g: { calories: 77, proteins: 2.0, fats: 0.4, carbs: 16.3 } },
  { id: 'chicken_breast', name: 'Куриная грудка', category: 'meat', per100g: { calories: 110, proteins: 23.6, fats: 1.9, carbs: 0.4 } },
  { id: 'beef', name: 'Говядина', category: 'meat', per100g: { calories: 250, proteins: 18.6, fats: 16.0, carbs: 0.0 } },
  { id: 'pork', name: 'Свинина (нежирная)', category: 'meat', per100g: { calories: 242, proteins: 19.0, fats: 17.0, carbs: 0.0 } },
  { id: 'turkey', name: 'Индейка', category: 'meat', per100g: { calories: 189, proteins: 19.2, fats: 0.7, carbs: 0.0 } },
  { id: 'salmon', name: 'Лосось', category: 'fish', per100g: { calories: 208, proteins: 20.0, fats: 13.0, carbs: 0.0 } },
  { id: 'tuna', name: 'Тунец', category: 'fish', per100g: { calories: 139, proteins: 29.0, fats: 1.0, carbs: 0.0 } },
  { id: 'cod', name: 'Треска', category: 'fish', per100g: { calories: 82, proteins: 17.8, fats: 0.7, carbs: 0.0 } },
  { id: 'buckwheat', name: 'Гречка (сухая)', category: 'grains', per100g: { calories: 313, proteins: 12.6, fats: 3.3, carbs: 62.1 } },
  { id: 'rice', name: 'Рис (сухой)', category: 'grains', per100g: { calories: 344, proteins: 7.0, fats: 1.0, carbs: 74.0 } },
  { id: 'oatmeal', name: 'Овсянка (сухая)', category: 'grains', per100g: { calories: 366, proteins: 12.3, fats: 6.2, carbs: 59.5 } },
  { id: 'pasta', name: 'Макароны (сухие)', category: 'side_dishes', per100g: { calories: 338, proteins: 10.4, fats: 1.1, carbs: 71.5 } },
  { id: 'mashed_potatoes', name: 'Картофельное пюре (готовое)', category: 'side_dishes', per100g: { calories: 106, proteins: 2.5, fats: 3.8, carbs: 15.5 } },
  { id: 'milk_2.5', name: 'Молоко 2.5%', category: 'dairy', per100g: { calories: 52, proteins: 2.8, fats: 2.5, carbs: 4.7 } },
  { id: 'cottage_cheese_5', name: 'Творог 5%', category: 'dairy', per100g: { calories: 121, proteins: 17.2, fats: 5.0, carbs: 1.8 } },
  { id: 'kefir_2.5', name: 'Кефир 2.5%', category: 'dairy', per100g: { calories: 53, proteins: 2.9, fats: 2.5, carbs: 4.0 } },
  { id: 'hard_cheese', name: 'Сыр твёрдый', category: 'dairy', per100g: { calories: 350, proteins: 25.0, fats: 27.0, carbs: 0.0 } },
  { id: 'egg', name: 'Яйцо куриное', category: 'eggs', per100g: { calories: 155, proteins: 12.7, fats: 10.9, carbs: 0.7 } },
  { id: 'white_bread', name: 'Хлеб белый', category: 'bakery', per100g: { calories: 266, proteins: 8.1, fats: 1.0, carbs: 52.0 } },
  { id: 'rye_bread', name: 'Хлеб ржаной', category: 'bakery', per100g: { calories: 174, proteins: 6.6, fats: 1.2, carbs: 33.4 } },
  { id: 'milk_chocolate', name: 'Шоколад молочный', category: 'bakery', per100g: { calories: 535, proteins: 6.9, fats: 30.0, carbs: 59.4 } },
  { id: 'oatmeal_cookie', name: 'Печенье овсяное', category: 'bakery', per100g: { calories: 437, proteins: 6.5, fats: 14.4, carbs: 71.8 } },
  { id: 'ice_cream', name: 'Мороженое пломбир', category: 'bakery', per100g: { calories: 227, proteins: 3.2, fats: 15.0, carbs: 20.0 } },
  { id: 'walnuts', name: 'Орехи грецкие', category: 'bakery', per100g: { calories: 654, proteins: 15.2, fats: 65.2, carbs: 7.0 } },
  { id: 'honey', name: 'Мёд', category: 'bakery', per100g: { calories: 329, proteins: 0.8, fats: 0.0, carbs: 81.5 } }
];

async function initDb() {
  await db.executeMultiple(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      calories REAL NOT NULL,
      proteins REAL NOT NULL,
      fats REAL NOT NULL,
      carbs REAL NOT NULL
    );

    CREATE TABLE IF NOT EXISTS entries (
      id TEXT PRIMARY KEY,
      date TEXT NOT NULL,
      meal_type TEXT NOT NULL,
      product_id TEXT NOT NULL,
      product_name TEXT NOT NULL,
      grams REAL NOT NULL,
      calories INTEGER NOT NULL,
      proteins REAL NOT NULL,
      fats REAL NOT NULL,
      carbs REAL NOT NULL,
      timestamp INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_entries_date ON entries(date);

    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      calories INTEGER NOT NULL DEFAULT 2000,
      proteins INTEGER NOT NULL DEFAULT 90,
      fats INTEGER NOT NULL DEFAULT 70,
      carbs INTEGER NOT NULL DEFAULT 250
    );
  `);

  const productCountRes = await db.execute('SELECT COUNT(*) AS count FROM products');
  const productCount = Number(productCountRes.rows[0].count);
  if (productCount === 0) {
    const statements = INITIAL_PRODUCTS.map(p => ({
      sql: `INSERT INTO products (id, name, category, calories, proteins, fats, carbs) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      args: [
        p.id,
        p.name,
        p.category,
        p.per100g.calories,
        p.per100g.proteins,
        p.per100g.fats,
        p.per100g.carbs
      ]
    }));
    await db.batch(statements, 'write');
  }

  const settingsCountRes = await db.execute('SELECT COUNT(*) AS count FROM settings');
  const settingsCount = Number(settingsCountRes.rows[0].count);
  if (settingsCount === 0) {
    await db.execute('INSERT INTO settings (id, calories, proteins, fats, carbs) VALUES (1, 2000, 90, 70, 250)');
  }
}

module.exports = { db, initDb, dbUrl };
