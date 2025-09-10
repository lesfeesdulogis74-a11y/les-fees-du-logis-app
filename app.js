const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
const PORT = 3000;

// Configurer EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Configurer body-parser
app.use(bodyParser.urlencoded({ extended: true }));

// Page d’accueil
app.get("/", (req, res) => {
  res.render("index");
});

// Page dynamique → salut/:nom
app.get("/salut/:nom", (req, res) => {
  const nom = req.params.nom;
  res.render("salut", { nom });
});

// Page de réservation (formulaire)
app.get("/reserver", (req, res) => {
  res.render("reserver");
});

// Soumission du formulaire avec confirmation
app.post("/reserver", (req, res) => {
  const { nom, email, date } = req.body;

  let reservations = [];
  const filePath = path.join(__dirname, "reservations.json");

  if (fs.existsSync(filePath)) {
    const data = fs.readFileSync(filePath, "utf-8");
    reservations = JSON.parse(data);
  }

  // Générer un numéro unique de réservation
  const numero = Math.floor(100000 + Math.random() * 900000);

  // Enregistrer la réservation
  const nouvelleReservation = { nom, email, date, numero };
  reservations.push(nouvelleReservation);
  fs.writeFileSync(filePath, JSON.stringify(reservations, null, 2));

  // Afficher une page de confirmation
  res.render("confirmation", { reservation: nouvelleReservation });
});

// 🔑 Page admin protégée par mot de passe
app.get("/admin", (req, res) => {
  const password = req.query.pass; // ex : /admin?pass=1234

  if (password !== "1234") {
    return res.send("⛔ Accès refusé. Mot de passe incorrect.");
  }

  const filePath = path.join(__dirname, "reservations.json");
  let reservations = [];

  if (fs.existsSync(filePath)) {
    const data = fs.readFileSync(filePath, "utf-8");
    reservations = JSON.parse(data);
  }

  res.render("admin", { reservations });
});

// 🚀 Lancer le serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});
