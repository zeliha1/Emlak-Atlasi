const multer = require('multer');
const path = require('path');

function storage(folderName) {
  return multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, `public/uploads/${folderName}`);
    },
    filename: function (req, file, cb) {
      const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9);
      cb(null, uniqueName + path.extname(file.originalname));
    }
  });
}

function fileFilter(req, file, cb) {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Sadece resim dosyası yüklenebilir.'), false);
  }
}

module.exports = {
  uploadNews: multer({ storage: storage('news'), fileFilter }),
  uploadProperty: multer({ storage: storage('properties'), fileFilter })
};