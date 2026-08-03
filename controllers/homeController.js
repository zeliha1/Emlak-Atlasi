const db = require('../config/db');

exports.home = async (req, res) => {
  try {
    const [properties] = await db.query(`
      SELECT * FROM properties
      WHERE is_active = 1
      ORDER BY created_at DESC
      LIMIT 6
    `);

    const [news] = await db.query(`
      SELECT * FROM news
      ORDER BY created_at DESC
      LIMIT 3
    `);

    res.render('pages/home', { properties, news });
  } catch (err) {
    console.log(err);
    res.send('Ana sayfa verileri alınamadı.');
  }
};

exports.sitemap = async (req, res) => {
  try {
    const [properties] = await db.query(
      'SELECT slug FROM properties WHERE is_active = 1'
    );

    const [news] = await db.query(
      'SELECT slug FROM news'
    );

    let xml = `<?xml version="1.0" encoding="UTF-8"?>`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

    xml += `<url><loc>${process.env.BASE_URL}/</loc></url>`;
    xml += `<url><loc>${process.env.BASE_URL}/ilanlar</loc></url>`;
    xml += `<url><loc>${process.env.BASE_URL}/haberler</loc></url>`;
    xml += `<url><loc>${process.env.BASE_URL}/login</loc></url>`;
    xml += `<url><loc>${process.env.BASE_URL}/register</loc></url>`;

    properties.forEach(item => {
      xml += `<url><loc>${process.env.BASE_URL}/ilan/${item.slug}</loc></url>`;
    });

    news.forEach(item => {
      xml += `<url><loc>${process.env.BASE_URL}/haber/${item.slug}</loc></url>`;
    });

    xml += `</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(xml);
  } catch (err) {
    console.log(err);
    res.status(500).send('Sitemap oluşturulamadı.');
  }
};
