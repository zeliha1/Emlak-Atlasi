const db = require('../config/db');

exports.dashboard = async (req, res) => {
  try {
    const [[userCount]] = await db.query('SELECT COUNT(*) AS total FROM users');
    const [[propertyCount]] = await db.query('SELECT COUNT(*) AS total FROM properties');
    const [[newsCount]] = await db.query('SELECT COUNT(*) AS total FROM news');
    const [[visitorCount]] = await db.query('SELECT COUNT(*) AS total FROM visitors');

    res.render('admin/dashboard', {
      userCount: userCount.total,
      propertyCount: propertyCount.total,
      newsCount: newsCount.total,
      visitorCount: visitorCount.total,
      title: 'Dashboard'
    });
  } catch (err) {
    console.log(err);
    res.send('Dashboard verileri alınamadı.');
  }
};

exports.sitemapPage = async (req, res) => {
  try {
    const [properties] = await db.query('SELECT title, slug, created_at FROM properties WHERE is_active = 1');
    const [news] = await db.query('SELECT title, slug, created_at FROM news');

    res.render('admin/sitemap', {
      properties,
      news,
      title: 'Sitemap Yönetimi'
    });
  } catch (err) {
    console.log(err);
    res.send('Sitemap verileri alınamadı.');
  }
};
