// app.js
require('dotenv').config(); // Charger les variables d'environnement

const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();

// Variables d'environnement
const PORT = process.env.PORT || 3000;
const ADMIN_USER = process.env.ADMIN_USER;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

// Configurer EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware pour parser les formulaires
app.use(bodyParser.urlencoded({ extended: true }));

// Page d'accueil
app.get('/', (req, res) => {
  res.render('index');
});

// Page de réservation
app.get('/reserver', (req, res) => {
  res.render('reserver');
});

app.post('/reserver', (req, res) => {
  const { nom, email, date } = req.body;
  // Pour l'instant on confirme la réservation
  res.render('confirmation', { nom, date });
});

// Page admin protégée
app.get('/admin', (req, res) => {
  res.render('admin', { error: null });
});

app.post('/admin', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USER && password === ADMIN_PASSWORD) {
    res.render('admin', { error: null, success: "Accès autorisé !" });
  } else {
    res.render('admin', { error: "Identifiant ou mot de passe incorrect !" });
  }
});

// Lancer le serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});
