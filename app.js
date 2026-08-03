const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const http = require('http');
const { Server } = require('socket.io');
const db = require('./config/db');

dotenv.config();

const pageRoutes = require('./routes/pageRoutes');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const visitorMiddleware = require('./middlewares/visitorMiddleware');


const { csrfProtection, setupCsrfToken, handleCsrfError } = require('./middlewares/csrfMiddleware');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const expressLayouts = require('express-ejs-layouts');
app.use(expressLayouts);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', false);

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));

app.use(visitorMiddleware);

// CSRF Protection
app.use(csrfProtection);
app.use(setupCsrfToken);
app.use(handleCsrfError);

app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

let onlineUsers = new Set();

io.on('connection', (socket) => {
  onlineUsers.add(socket.id);
  io.emit('onlineCount', onlineUsers.size);

  socket.on('disconnect', () => {
    onlineUsers.delete(socket.id);
    io.emit('onlineCount', onlineUsers.size);
  });
});

app.use(async (req, res, next) => {
  try {
    const [links] = await db.query(
      "SELECT * FROM links WHERE is_active = 1 ORDER BY sort_order ASC"
    );

    res.locals.footerLinks = links.filter(
      link =>
        link.location?.toLowerCase().trim() === "footer" ||
        link.location?.toLowerCase().trim() === "both"
    );

    res.locals.navbarLinks = links.filter(
      link =>
        link.location?.toLowerCase().trim() === "navbar" ||
        link.location?.toLowerCase().trim() === "both"
    );

    next();
  } catch (err) {
    console.log(err);
    res.locals.navbarLinks = [];
    res.locals.footerLinks = [];
    next();
  }
});

app.use('/', pageRoutes);
app.use('/', authRoutes);
app.use('/admin', adminRoutes);

app.use((req, res) => {
  res.status(404).send('Sayfa bulunamadı');
});


server.listen(process.env.PORT, '0.0.0.0', () => {
  console.log(`Sunucu çalışıyor: http://localhost:${process.env.PORT}`);
});