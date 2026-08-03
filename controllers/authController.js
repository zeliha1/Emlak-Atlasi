const db = require('../config/db');
const bcrypt = require('bcrypt');

exports.loginPage = (req, res) => {
  res.render('auth/login', { error: null });
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);

    if (users.length === 0) {
      return res.render('auth/login', { error: 'E-posta veya şifre hatalı.' });
    }

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.render('auth/login', { error: 'E-posta veya şifre hatalı.' });
    }

    req.session.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    };

    if (user.role === 'admin') {
      return res.redirect('/admin');
    }

    return res.redirect('/');
  } catch (err) {
    console.log(err);
    res.render('auth/login', { error: 'Giriş yapılırken hata oluştu.' });
  }
};

exports.registerPage = (req, res) => {
  res.render('auth/register', { error: null });
};

exports.register = async (req, res) => {
  try {
    const { name, email, password, passwordConfirm } = req.body;

    if (password !== passwordConfirm) {
      return res.render('auth/register', { error: 'Şifreler eşleşmiyor.' });
    }

    const [existingUser] = await db.query('SELECT id FROM users WHERE email = ?', [email]);

    if (existingUser.length > 0) {
      return res.render('auth/register', { error: 'Bu e-posta zaten kayıtlı.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, 'user']
    );

    res.redirect('/login');
  } catch (err) {
    console.log(err);
    res.render('auth/register', { error: 'Kayıt olurken hata oluştu.' });
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
};