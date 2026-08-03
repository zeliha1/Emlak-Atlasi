const db = require('../config/db');

exports.contact = (req, res) => {
  res.render('pages/contact', { success: null, error: null });
};

exports.contactPost = async (req, res) => {
  try {
    if (!req.session.user) {
      return res.redirect('/login');
    }

    const { name, email, subject, message } = req.body;

    await db.query(
      'INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)',
      [name, email, subject, message]
    );

    res.render('pages/contact', {
      success: 'Mesajınız başarıyla gönderildi.',
      error: null
    });
  } catch (err) {
    console.log(err);
    res.render('pages/contact', {
      success: null,
      error: 'Mesaj gönderilirken hata oluştu.'
    });
  }
};
