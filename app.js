const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const bodyParser = require('body-parser');
const clientRoutes = require('./routes/clients');
const commandeRoutes = require('./routes/commandes');
const produitRoutes = require('./routes/produits');

const app = express();

// Configuration des vues
app.use(expressLayouts);
app.set('view engine', 'ejs');
app.set('layout', 'layout');

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Routes
app.use('/clients', clientRoutes);
app.use('/commandes', commandeRoutes);
app.use('/produits', produitRoutes);


// Page d'accueil avec statistiques
app.get('/', (req, res) => {
  const db = require('./config/db');
  
  db.query('SELECT COUNT(*) AS total FROM produits', (err, resultStockes) => {
    if (err) {
      console.error('Erreur stock:', err);
      return res.status(500).send('Erreur serveur');
    }
    
    db.query('SELECT COUNT(*) AS total FROM produits WHERE quantite <= 3', (err, resultSurveiller) => {
      if (err) {
        console.error('Erreur surveiller:', err);
        return res.status(500).send('Erreur serveur');
      }
      
      // Extraction directe des valeurs
      const produitsStockes = resultStockes[0].total;
      const produitsASurveiller = resultSurveiller[0].total;
      
      console.log('Accueil - Produits stockés:', produitsStockes, 'À surveiller:', produitsASurveiller);
      
      res.render('index', {
        title: 'Gestion Poissonnerie',
        produitsStockes: produitsStockes,
        produitsASurveiller: produitsASurveiller
      });
    });
  });
});

// Démarrer le serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});