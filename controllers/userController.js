const db = require('../config/db');

exports.users = async (req, res) => {
  try {
    const [users] = await db.query(`
      SELECT id, name, email, role, created_at
      FROM users
      ORDER BY created_at DESC
    `);

    res.render('admin/users-list', {
      users,
      title: 'Kullanıcılar'
    });
  } catch (err) {
    console.log(err);
    res.send('Kullanıcılar alınamadı.');
  }
};
