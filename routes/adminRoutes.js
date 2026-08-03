const express = require('express');
const router = express.Router();

const dashboardController = require('../controllers/dashboardController');
const newsController = require('../controllers/newsController');
const propertyController = require('../controllers/propertyController');
const userController = require('../controllers/userController');
const linkController = require('../controllers/linkController');

const { isAdmin } = require('../middlewares/authMiddleware');
const { uploadNews, uploadProperty } = require('../middlewares/uploadMiddleware');

router.get('/', isAdmin, dashboardController.dashboard);
router.get('/sitemap', isAdmin, dashboardController.sitemapPage);

router.get('/users', isAdmin, userController.users);

router.get('/news', isAdmin, newsController.newsList);
router.get('/news/create', isAdmin, newsController.newsCreatePage);
router.post('/news/create', isAdmin, uploadNews.single('image'), newsController.newsCreate);
router.get('/news/delete/:id', isAdmin, newsController.newsDelete);
router.get('/news/edit/:id', isAdmin, newsController.newsEditPage);
router.post('/news/edit/:id', isAdmin, uploadNews.single('image'), newsController.newsUpdate);

router.get('/properties', isAdmin, propertyController.propertyList);
router.get('/properties/create', isAdmin, propertyController.propertyCreatePage);
router.post('/properties/create', isAdmin, uploadProperty.fields([{ name: 'image', maxCount: 1 }, { name: 'gallery', maxCount: 10 }]), propertyController.propertyCreate);
router.get('/properties/delete/:id', isAdmin, propertyController.propertyDelete);
router.get('/properties/edit/:id', isAdmin, propertyController.propertyEditPage);
router.post('/properties/edit/:id', isAdmin, uploadProperty.fields([{ name: 'image', maxCount: 1 }, { name: 'gallery', maxCount: 10 }]), propertyController.propertyUpdate);

router.get('/links', isAdmin, linkController.linkList);
router.get('/links/add', isAdmin, linkController.linkAddPage);
router.post('/links/add', isAdmin, linkController.linkAdd);
router.get('/links/edit/:id', isAdmin, linkController.linkEditPage);
router.post('/links/edit/:id', isAdmin, linkController.linkUpdate);
router.get('/links/delete/:id', isAdmin, linkController.linkDelete);

module.exports = router;