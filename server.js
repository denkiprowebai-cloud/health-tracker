require('dotenv').config();
const crypto = require('crypto');
const express = require('express');
const { db, initDb, dbUrl } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
const VALID_MEAL_TYPES = new Set(['breakfast', 'lunch', 'dinner', 'snack']);

app.use(express.json());
app.use(express.static(__dirname));

function mapEntryRow(row) {
  return {
    id: row.id,
    date: row.date,
    mealType: row.meal_type,
    productId: row.product_id,
    productName: row.product_name,
    grams: Number(row.grams),
    calories: Number(row.calories),
    proteins: Number(row.proteins),
    fats: Number(row.fats),
    carbs: Number(row.carbs),
    timestamp: Number(row.timestamp)
  };
}

// GET /api/products — список всех продуктов
app.get('/api/products', async (req, res) => {
  try {
    const result = await db.execute('SELECT * FROM products ORDER BY rowid ASC');
    const products = result.rows.map(r => ({
      id: r.id,
      name: r.name,
      category: r.category,
      per100g: {
        calories: Number(r.calories),
        proteins: Number(r.proteins),
        fats: Number(r.fats),
        carbs: Number(r.carbs)
      }
    }));
    res.json(products);
  } catch (error) {
    console.error('GET /api/products error:', error);
    res.status(500).json({ error: 'Ошибка сервера при загрузке продуктов' });
  }
});

// GET /api/entries?date=YYYY-MM-DD или ?from=YYYY-MM-DD&to=YYYY-MM-DD
app.get('/api/entries', async (req, res) => {
  const { date, from, to } = req.query;

  try {
    if (date) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return res.status(400).json({ error: 'Некорректный формат даты (ожидается YYYY-MM-DD)' });
      }
      const result = await db.execute({
        sql: 'SELECT * FROM entries WHERE date = ? ORDER BY timestamp ASC',
        args: [date]
      });
      return res.json(result.rows.map(mapEntryRow));
    }

    if (from && to) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to)) {
        return res.status(400).json({ error: 'Некорректный формат диапазона дат' });
      }
      const result = await db.execute({
        sql: 'SELECT * FROM entries WHERE date BETWEEN ? AND ? ORDER BY date ASC, timestamp ASC',
        args: [from, to]
      });
      return res.json(result.rows.map(mapEntryRow));
    }

    return res.status(400).json({ error: 'Укажите параметр date или пару from/to' });
  } catch (error) {
    console.error('GET /api/entries error:', error);
    return res.status(500).json({ error: 'Ошибка сервера при загрузке записей' });
  }
});

// POST /api/entries — добавление записи с расчётом КБЖУ
app.post('/api/entries', async (req, res) => {
  const { date, mealType, productId, grams } = req.body;

  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return res.status(400).json({ error: 'Некорректная дата' });
  }
  if (!VALID_MEAL_TYPES.has(mealType)) {
    return res.status(400).json({ error: 'Некорректный тип приёма пищи' });
  }
  const numericGrams = Number(grams);
  if (!numericGrams || numericGrams <= 0 || numericGrams > 10000) {
    return res.status(400).json({ error: 'Некорректная масса порции' });
  }

  try {
    const productRes = await db.execute({
      sql: 'SELECT * FROM products WHERE id = ?',
      args: [productId]
    });
    const product = productRes.rows[0];
    if (!product) {
      return res.status(404).json({ error: 'Продукт не найден' });
    }

    const multiplier = numericGrams / 100;
    const entry = {
      id: crypto.randomUUID(),
      date,
      meal_type: mealType,
      product_id: product.id,
      product_name: product.name,
      grams: numericGrams,
      calories: Math.round(Number(product.calories) * multiplier),
      proteins: parseFloat((Number(product.proteins) * multiplier).toFixed(1)),
      fats: parseFloat((Number(product.fats) * multiplier).toFixed(1)),
      carbs: parseFloat((Number(product.carbs) * multiplier).toFixed(1)),
      timestamp: Date.now()
    };

    await db.execute({
      sql: `
        INSERT INTO entries (id, date, meal_type, product_id, product_name, grams, calories, proteins, fats, carbs, timestamp)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      args: [
        entry.id,
        entry.date,
        entry.meal_type,
        entry.product_id,
        entry.product_name,
        entry.grams,
        entry.calories,
        entry.proteins,
        entry.fats,
        entry.carbs,
        entry.timestamp
      ]
    });

    return res.status(201).json(mapEntryRow(entry));
  } catch (error) {
    console.error('POST /api/entries error:', error);
    return res.status(500).json({ error: 'Ошибка сервера при сохранении записи' });
  }
});

// DELETE /api/entries/:id — удаление записи
app.delete('/api/entries/:id', async (req, res) => {
  try {
    const result = await db.execute({
      sql: 'DELETE FROM entries WHERE id = ?',
      args: [req.params.id]
    });
    if (result.rowsAffected === 0) {
      return res.status(404).json({ error: 'Запись не найдена' });
    }
    return res.json({ deleted: true, id: req.params.id });
  } catch (error) {
    console.error('DELETE /api/entries error:', error);
    return res.status(500).json({ error: 'Ошибка сервера при удалении записи' });
  }
});

// GET /api/settings — получение дневных норм
app.get('/api/settings', async (req, res) => {
  try {
    const result = await db.execute('SELECT calories, proteins, fats, carbs FROM settings WHERE id = 1');
    const row = result.rows[0];
    res.json({
      dailyNorm: {
        calories: Number(row.calories),
        proteins: Number(row.proteins),
        fats: Number(row.fats),
        carbs: Number(row.carbs)
      }
    });
  } catch (error) {
    console.error('GET /api/settings error:', error);
    res.status(500).json({ error: 'Ошибка сервера при загрузке настроек' });
  }
});

// PUT /api/settings — обновление дневных норм
app.put('/api/settings', async (req, res) => {
  const norm = req.body && req.body.dailyNorm;
  if (!norm) {
    return res.status(400).json({ error: 'Отсутствует объект dailyNorm' });
  }

  const calories = parseInt(norm.calories, 10);
  const proteins = parseInt(norm.proteins, 10);
  const fats = parseInt(norm.fats, 10);
  const carbs = parseInt(norm.carbs, 10);

  if (
    !calories || calories < 1000 || calories > 10000 ||
    !proteins || proteins < 10 || proteins > 500 ||
    !fats || fats < 10 || fats > 500 ||
    !carbs || carbs < 10 || carbs > 1000
  ) {
    return res.status(400).json({ error: 'Некорректные значения дневной нормы' });
  }

  try {
    await db.execute({
      sql: 'UPDATE settings SET calories = ?, proteins = ?, fats = ?, carbs = ? WHERE id = 1',
      args: [calories, proteins, fats, carbs]
    });

    return res.json({
      dailyNorm: { calories, proteins, fats, carbs }
    });
  } catch (error) {
    console.error('PUT /api/settings error:', error);
    return res.status(500).json({ error: 'Ошибка сервера при сохранении настроек' });
  }
});

initDb()
  .then(() => {
    app.listen(PORT, () => {
      const mode = dbUrl.startsWith('libsql://') ? 'Turso (libSQL)' : `Local SQLite (${dbUrl})`;
      console.log(`FoodTracker server running at http://localhost:${PORT} [${mode}]`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize database:', err);
    process.exit(1);
  });
