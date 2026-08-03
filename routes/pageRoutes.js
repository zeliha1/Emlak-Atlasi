const express = require('express');
const router = express.Router();

const homeController = require('../controllers/homeController');
const propertyController = require('../controllers/propertyController');
const newsController = require('../controllers/newsController');
const contactController = require('../controllers/contactController');


router.get('/', homeController.home);
router.get('/ilanlar', propertyController.properties);
router.get('/ilan/:slug', propertyController.propertyDetail);
router.get('/haberler', newsController.news);
router.get('/haber/:slug', newsController.newsDetail);
router.get('/sitemap.xml', homeController.sitemap);
router.get('/iletisim', contactController.contact);
router.post('/iletisim', contactController.contactPost);


module.exports = router;