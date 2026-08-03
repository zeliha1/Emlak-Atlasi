const db = require('../config/db');

module.exports = async function visitorMiddleware(req, res, next) {
  try {
    if (
      req.path.startsWith('/site') ||
      req.path.startsWith('/admin') ||
      req.path.startsWith('/uploads') ||
      req.path.includes('.')
    ) {
      return next();
    }

    const ip =
      req.headers['x-forwarded-for'] ||
      req.socket.remoteAddress ||
      req.ip;

    const userAgent = req.headers['user-agent'];

    const [rows] = await db.query(
      'SELECT id FROM visitors WHERE ip_address = ? AND visited_at > NOW() - INTERVAL 1 DAY',
      [ip]
    );

    if (rows.length === 0) {
      await db.query(
        'INSERT INTO visitors (ip_address, user_agent) VALUES (?, ?)',
        [ip, userAgent]
      );
    }

    next();
  } catch (err) {
    console.log('Ziyaretçi sayacı hatası:', err.message);
    next();
  }
};