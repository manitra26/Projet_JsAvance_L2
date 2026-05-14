const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Liste des produits (existant)
router.get('/', (req, res) => {
  db.query('SELECT * FROM produits', (err, produits) => {
    if (err) {
      console.error('Erreur lors de la récupération des produits:', err);
      return res.status(500).send('Erreur serveur');
    }

    db.query('SELECT COUNT(*) AS total FROM produits', (err, resultStockes) => {
      if (err) {
        console.error('Erreur lors du comptage des produits stockés:', err);
        return res.status(500).send('Erreur serveur');
      }

      db.query('SELECT COUNT(*) AS total FROM produits WHERE quantite <= 3', (err, resultSurveiller) => {
        if (err) {
          console.error('Erreur lors du comptage des produits à surveiller:', err);
          return res.status(500).send('Erreur serveur');
        }

        const produitsStockes = resultStockes[0].total;
        const produitsASurveiller = resultSurveiller[0].total;

        res.render('produits/index', {
          title: 'Liste des Produits',
          produits: produits,
          produitsStockes: produitsStockes,
          produitsASurveiller: produitsASurveiller
        });
      });
    });
  });
});

// NOUVELLE ROUTE : Produits à surveiller
router.get('/surveiller', (req, res) => {
  db.query('SELECT * FROM produits WHERE quantite <= 3 ORDER BY quantite ASC', (err, produits) => {
    if (err) {
      console.error('Erreur lors de la récupération des produits à surveiller:', err);
      return res.status(500).send('Erreur serveur');
    }

    res.render('produits/surveiller', {
      title: 'Produits à Surveiller',
      produits: produits
    });
  });
});

// ... le reste de vos routes (create, edit, delete) reste inchangé
router.get('/create', (req, res) => {
  res.render('produits/create', { title: 'Ajouter un Produit' });
});

router.post('/', (req, res) => {
  const { nom, type_poisson, quantite, unite_mesure, prix_unitaire, date_arrivee, date_peremption, fournisseur, statut } = req.body;
  db.query(
    'INSERT INTO produits (nom, type_poisson, quantite, unite_mesure, prix_unitaire, date_arrivee, date_peremption, fournisseur, statut) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [nom, type_poisson, quantite, unite_mesure, prix_unitaire, date_arrivee, date_peremption, fournisseur, statut],
    (err) => {
      if (err) {
        console.error('Erreur lors de l\'ajout du produit:', err);
        return res.status(500).send('Erreur serveur');
      }
      res.redirect('/produits');
    }
  );
});

router.get('/edit/:id', (req, res) => {
  db.query('SELECT * FROM produits WHERE id = ?', [req.params.id], (err, results) => {
    if (err) {
      console.error('Erreur lors de la récupération du produit:', err);
      return res.status(500).send('Erreur serveur');
    }
    if (results.length === 0) {
      return res.status(404).send('Produit non trouvé');
    }
    res.render('produits/edit', { title: 'Modifier Produit', produit: results[0] });
  });
});

router.post('/edit/:id', (req, res) => {
  const { nom, type_poisson, quantite, unite_mesure, prix_unitaire, date_arrivee, date_peremption, fournisseur, statut } = req.body;
  db.query(
    'UPDATE produits SET nom = ?, type_poisson = ?, quantite = ?, unite_mesure = ?, prix_unitaire = ?, date_arrivee = ?, date_peremption = ?, fournisseur = ?, statut = ? WHERE id = ?',
    [nom, type_poisson, quantite, unite_mesure, prix_unitaire, date_arrivee, date_peremption, fournisseur, statut, req.params.id],
    (err) => {
      if (err) {
        console.error('Erreur lors de la modification du produit:', err);
        return res.status(500).send('Erreur serveur');
      }
      res.redirect('/produits');
    }
  );
});

router.get('/delete/:id', (req, res) => {
  db.query('DELETE FROM produits WHERE id = ?', [req.params.id], (err) => {
    if (err) {
      console.error('Erreur lors de la suppression du produit:', err);
      return res.status(500).send('Erreur serveur');
    }
    res.redirect('/produits');
  });
});

module.exports = router;