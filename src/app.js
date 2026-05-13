require('dotenv').config();
const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const routes = require('./routes');
const { errorHandler, notFound } = require('./middleware/errorHandler');

const app = express();

// Normalize a path prefix: ensure it starts with "/" and has no trailing slash.
function normalizePrefix(p) {
  if (!p) return '';
  let s = String(p).trim();
  if (!s) return '';
  if (!s.startsWith('/') && !/^https?:\/\//i.test(s)) s = '/' + s;
  if (s.length > 1 && s.endsWith('/')) s = s.slice(0, -1);
  return s;
}

// BASE_PATH       — full base URL used by the browser to reach the API (e.g. https://api.claight.net/unit_conversion)
// BASE_PATH_ADMIN — path prefix the app is mounted under on this server (e.g. /unit_conversion)
const BASE_PATH = normalizePrefix(process.env.BASE_PATH || '');
const BASE_PATH_ADMIN = normalizePrefix(process.env.BASE_PATH_ADMIN || '');

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

const publicDir = path.join(__dirname, '..', 'public');

function serveHtml(file) {
  return (req, res, next) => {
    fs.readFile(path.join(publicDir, file), 'utf8', (err, data) => {
      if (err) return next();
      const html = data
        .replace(/__BASE_PATH_ADMIN__/g, BASE_PATH_ADMIN)
        .replace(/__BASE_PATH__/g, BASE_PATH);
      res.type('html').send(html);
    });
  };
}

const router = express.Router();

router.get('/', serveHtml('index.html'));
router.get('/index.html', serveHtml('index.html'));
router.get('/admin.html', serveHtml('admin.html'));

router.use(express.static(publicDir));

router.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));
router.use('/api', routes);

app.use(BASE_PATH_ADMIN || '/', router);

app.use(notFound);
app.use(errorHandler);

app.locals.basePath = BASE_PATH;
app.locals.basePathAdmin = BASE_PATH_ADMIN;

module.exports = app;
