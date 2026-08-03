const csrf = require('csurf');

const csrfProtection = csrf({ cookie: true });

const setupCsrfToken = (req, res, next) => {
  res.locals.csrfToken = req.csrfToken();
  next();
};

const handleCsrfError = (err, req, res, next) => {
  if (err.code !== 'EBADCSRFTOKEN') return next(err);

  // Handle CSRF token errors here
  res.status(403);
  res.send('Formun süresi dolmuş veya geçersiz CSRF token. Lütfen sayfayı yenileyip tekrar deneyin.');
};

module.exports = {
  csrfProtection,
  setupCsrfToken,
  handleCsrfError
};
