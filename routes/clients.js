const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Liste des clients
router.get('/', (req, res) => {
  db.query('SELECT * FROM clients', (err, results) => {
    if (err) throw err;
    res.render('clients/index', { title: 'Liste des Clients', clients: results });
  });
});

// Formulaire d'ajout
router.get('/create', (req, res) => {
  res.render('clients/create', { title: 'Ajouter un Client' });
});

// Ajouter un client
router.post('/', (req, res) => {
  const { nom, email, telephone, adresse } = req.body;
  db.query(
    'INSERT INTO clients (nom, email, telephone, adresse) VALUES (?, ?, ?, ?)',
    [nom, email, telephone, adresse],
    (err) => {
      if (err) throw err;
      res.redirect('/clients');
    }
  );
});

// Formulaire de modification
router.get('/edit/:id', (req, res) => {
  db.query('SELECT * FROM clients WHERE id = ?', [req.params.id], (err, results) => {
    if (err) throw err;
    res.render('clients/edit', { title: 'Modifier Client', client: results[0] });
  });
});

// Modifier un client
router.post('/edit/:id', (req, res) => {
  const { nom, email, telephone, adresse } = req.body;
  db.query(
    'UPDATE clients SET nom = ?, email = ?, telephone = ?, adresse = ? WHERE id = ?',
    [nom, email, telephone, adresse, req.params.id],
    (err) => {
      if (err) throw err;
      res.redirect('/clients');
    }
  );
});

// Supprimer un client
router.get('/delete/:id', (req, res) => {
  db.query('DELETE FROM clients WHERE id = ?', [req.params.id], (err) => {
    if (err) throw err;
    res.redirect('/clients');
  });
});

module.exports = router;