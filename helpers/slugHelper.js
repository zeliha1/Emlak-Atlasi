const db = require('../config/db');
const slugify = require('slugify');

async function createUniqueSlug(tableName, title, currentId = null) {
  const cleanTitle = title.replace(/\+/g, '-');

  const baseSlug = slugify(cleanTitle, {
    lower: true,
    strict: true,
    locale: 'tr'
  });

  let slug = baseSlug;
  let counter = 1;

  while (true) {
    let query = `SELECT id FROM ${tableName} WHERE slug = ?`;
    const params = [slug];

    if (currentId) {
      query += ' AND id != ?';
      params.push(currentId);
    }

    const [rows] = await db.query(query, params);

    if (rows.length === 0) {
      return slug;
    }

    slug = `${baseSlug}-${counter}`;
    counter++;
  }
}

module.exports = { createUniqueSlug };
