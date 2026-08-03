const db = require('../config/db');
const { createUniqueSlug } = require('../helpers/slugHelper');

// --- USER (PUBLIC) FUNCTIONS ---
exports.news = async (req, res) => {
  try {
    const [news] = await db.query('SELECT * FROM news ORDER BY created_at DESC');
    res.render('pages/news', { news });
  } catch (err) {
    console.log(err);
    res.send('Haberler alınamadı.');
  }
};

exports.newsDetail = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM news WHERE slug = ?',
      [req.params.slug]
    );

    if (rows.length === 0) {
      return res.status(404).send('Haber bulunamadı.');
    }

    res.render('pages/news-detail', { news: rows[0] });
  } catch (err) {
    console.log(err);
    res.send('Haber detayı alınamadı.');
  }
};

// --- ADMIN FUNCTIONS ---
exports.newsList = async (req, res) => {
  try {
    const [news] = await db.query('SELECT * FROM news ORDER BY created_at DESC');

    res.render('admin/news-list', {
      news,
      title: 'Duyuru / Haber'
    });
  } catch (err) {
    console.log(err);
    res.send('Haberler alınamadı.');
  }
};

exports.newsCreatePage = (req, res) => {
  res.render('admin/news-create', {
    error: null,
    title: 'Haber Ekle'
  });
};

exports.newsCreate = async (req, res) => {
  try {
    const { title, content } = req.body;
    const slug = await createUniqueSlug('news', title);

    let imagePath = null;
    if (req.file) {
      imagePath = '/uploads/news/' + req.file.filename;
    }

    await db.query(
      'INSERT INTO news (title, slug, content, image_path) VALUES (?, ?, ?, ?)',
      [title, slug, content, imagePath]
    );

    res.redirect('/admin/news');
  } catch (err) {
    console.log(err);
    res.render('admin/news-create', {
      error: 'Haber eklenirken hata oluştu.',
      title: 'Haber Ekle'
    });
  }
};

exports.newsDelete = async (req, res) => {
  try {
    await db.query('DELETE FROM news WHERE id = ?', [req.params.id]);
    res.redirect('/admin/news');
  } catch (err) {
    console.log(err);
    res.send('Haber silinemedi.');
  }
};

exports.newsEditPage = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM news WHERE id = ?', [req.params.id]);

    if (rows.length === 0) {
      return res.send('Haber bulunamadı.');
    }

    res.render('admin/news-edit', {
      news: rows[0],
      error: null,
      title: 'Haber Düzenle'
    });
  } catch (err) {
    console.log(err);
    res.send('Haber düzenleme sayfası açılamadı.');
  }
};

exports.newsUpdate = async (req, res) => {
  try {
    const { title, content } = req.body;
    const slug = await createUniqueSlug('news', title, req.params.id);

    let imageSql = '';
    const values = [title, slug, content];

    if (req.file) {
      imageSql = ', image_path = ?';
      values.push('/uploads/news/' + req.file.filename);
    }

    values.push(req.params.id);

    await db.query(
      `UPDATE news SET
        title = ?,
        slug = ?,
        content = ?
        ${imageSql}
      WHERE id = ?`,
      values
    );

    res.redirect('/admin/news');
  } catch (err) {
    console.log(err);
    res.send('Haber güncellenemedi.');
  }
};
