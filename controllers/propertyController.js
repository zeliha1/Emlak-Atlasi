const db = require('../config/db');
const { createUniqueSlug } = require('../helpers/slugHelper');

// --- USER (PUBLIC) FUNCTIONS ---
exports.properties = async (req, res) => {
  try {
    const search = req.query.q || '';
    const durum = req.query.durum || '';
    const tur = req.query.tur || '';

    let query = `
      SELECT * FROM properties
      WHERE is_active = 1
    `;

    let params = [];

    // ARAMA
    if (search.trim() !== '') {
      query += `
        AND (
          title LIKE ?
          OR city LIKE ?
          OR district LIKE ?
          OR property_type LIKE ?
          OR status LIKE ?
        )
      `;

      const searchValue = `%${search}%`;
      params.push(searchValue, searchValue, searchValue, searchValue, searchValue);
    }

    // DURUM FİLTRESİ
    if (durum) {
      query += ` AND status = ?`;
      params.push(durum);
    }

    // KATEGORİ FİLTRESİ
    if (tur) {
      query += ` AND property_type = ?`;
      params.push(tur);
    }

    query += ` ORDER BY created_at DESC`;

    const [properties] = await db.query(query, params);

    res.render('pages/properties', {
      properties,
      search,
      durum,
      tur
    });

  } catch (err) {
    console.log(err);
    res.send('İlanlar alınamadı.');
  }
};

exports.propertyDetail = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM properties WHERE slug = ? AND is_active = 1',
      [req.params.slug]
    );

    if (rows.length === 0) {
      return res.status(404).send('İlan bulunamadı.');
    }

    const [gallery] = await db.query(
      'SELECT * FROM property_images WHERE property_id = ?',
      [rows[0].id]
    );

    res.render('pages/property-detail', { property: rows[0], gallery });
  } catch (err) {
    console.log(err);
    res.send('İlan detayı alınamadı.');
  }
};

// --- ADMIN FUNCTIONS ---
exports.propertyList = async (req, res) => {
  try {
    const [properties] = await db.query(`
      SELECT p.*, u.name AS user_name
      FROM properties p
      LEFT JOIN users u ON p.user_id = u.id
      ORDER BY p.created_at DESC
    `);

    res.render('admin/property-list', {
      properties,
      title: 'İlan Yönetimi'
    });
  } catch (err) {
    console.log(err);
    res.send('İlanlar alınamadı.');
  }
};

exports.propertyCreatePage = (req, res) => {
  res.render('admin/property-create', {
    error: null,
    title: 'İlan Ekle'
  });
};

exports.propertyCreate = async (req, res) => {
  try {
    const {
      title, description, price, city, district, address,
      property_type, status, room_count, area
    } = req.body;

    const slug = await createUniqueSlug('properties', title);

    let coverImage = null;
    if (req.files && req.files['image'] && req.files['image'][0]) {
      coverImage = '/uploads/properties/' + req.files['image'][0].filename;
    }

    const [result] = await db.query(
      `INSERT INTO properties 
      (title, slug, description, price, city, district, address, property_type, status, room_count, area, cover_image, user_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, slug, description, price, city, district, address, property_type, status, room_count, area, coverImage, req.session.user.id]
    );

    const propertyId = result.insertId;

    if (req.files && req.files['gallery']) {
      for (let i = 0; i < req.files['gallery'].length; i++) {
        const imagePath = '/uploads/properties/' + req.files['gallery'][i].filename;
        await db.query(
          'INSERT INTO property_images (property_id, image_path) VALUES (?, ?)',
          [propertyId, imagePath]
        );
      }
    }

    res.redirect('/admin/properties');
  } catch (err) {
    console.log(err);
    res.render('admin/property-create', {
      error: 'İlan eklenirken hata oluştu.',
      title: 'İlan Ekle'
    });
  }
};

exports.propertyDelete = async (req, res) => {
  try {
    await db.query('DELETE FROM property_images WHERE property_id = ?', [req.params.id]);
    await db.query('DELETE FROM properties WHERE id = ?', [req.params.id]);
    res.redirect('/admin/properties');
  } catch (err) {
    console.log(err);
    res.send('İlan silinemedi.');
  }
};

exports.propertyEditPage = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM properties WHERE id = ?', [req.params.id]);

    if (rows.length === 0) {
      return res.send('İlan bulunamadı.');
    }

    const [gallery] = await db.query('SELECT * FROM property_images WHERE property_id = ?', [req.params.id]);

    res.render('admin/property-edit', {
      property: rows[0],
      gallery: gallery,
      error: null,
      title: 'İlan Düzenle'
    });
  } catch (err) {
    console.log(err);
    res.send('İlan düzenleme sayfası açılamadı.');
  }
};

exports.propertyUpdate = async (req, res) => {
  try {
    const {
      title, description, price, city, district, address,
      property_type, status, room_count, area
    } = req.body;

    const slug = await createUniqueSlug('properties', title, req.params.id);

    let imageSql = '';
    const values = [title, slug, description, price, city, district, address, property_type, status, room_count, area];

    if (req.files && req.files['image'] && req.files['image'][0]) {
      imageSql = ', cover_image = ?';
      values.push('/uploads/properties/' + req.files['image'][0].filename);
    }

    values.push(req.params.id);

    await db.query(
      `UPDATE properties SET
        title = ?, slug = ?, description = ?, price = ?, city = ?, district = ?, address = ?, property_type = ?, status = ?, room_count = ?, area = ?
        ${imageSql}
      WHERE id = ?`,
      values
    );

    if (req.files && req.files['gallery']) {
      for (let i = 0; i < req.files['gallery'].length; i++) {
        const imagePath = '/uploads/properties/' + req.files['gallery'][i].filename;
        await db.query(
          'INSERT INTO property_images (property_id, image_path) VALUES (?, ?)',
          [req.params.id, imagePath]
        );
      }
    }

    res.redirect('/admin/properties');
  } catch (err) {
    console.log(err);
    res.send('İlan güncellenemedi.');
  }
};
