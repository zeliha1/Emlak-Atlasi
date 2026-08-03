const db = require('../config/db');

exports.linkList = async (req, res) => {
  try {
    const [links] = await db.query('SELECT * FROM links ORDER BY sort_order ASC');

    res.render('admin/links', {
      links,
      title: 'Link Yönetimi'
    });
  } catch (err) {
    console.log(err);
    res.send('Linkler alınamadı.');
  }
};

exports.linkAddPage = (req, res) => {
  res.render('admin/link-add', {
    title: 'Link Ekle'
  });
};

exports.linkAdd = async (req, res) => {
  try {
    const { title, url, location, sort_order, is_active } = req.body;

    await db.query(
      'INSERT INTO links (title, url, location, sort_order, is_active) VALUES (?, ?, ?, ?, ?)',
      [title, url, location, sort_order || 0, is_active ? 1 : 0]
    );

    res.redirect('/admin/links');
  } catch (err) {
    console.log(err);
    res.send('Link eklenemedi.');
  }
};

exports.linkEditPage = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM links WHERE id = ?', [req.params.id]);

    if (rows.length === 0) {
      return res.send('Link bulunamadı.');
    }

    res.render('admin/link-edit', {
      link: rows[0],
      title: 'Link Düzenle'
    });
  } catch (err) {
    console.log(err);
    res.send('Link düzenleme sayfası açılamadı.');
  }
};

exports.linkUpdate = async (req, res) => {
  try {
    const { title, url, location, sort_order, is_active } = req.body;

    await db.query(
      `UPDATE links 
       SET title = ?, url = ?, location = ?, sort_order = ?, is_active = ?
       WHERE id = ?`,
      [
        title,
        url,
        location,
        sort_order || 0,
        is_active ? 1 : 0,
        req.params.id
      ]
    );

    res.redirect('/admin/links');
  } catch (err) {
    console.log(err);
    res.send('Link güncellenemedi.');
  }
};

exports.linkDelete = async (req, res) => {
  try {
    await db.query('DELETE FROM links WHERE id = ?', [req.params.id]);
    res.redirect('/admin/links');
  } catch (err) {
    console.log(err);
    res.send('Link silinemedi.');
  }
};
