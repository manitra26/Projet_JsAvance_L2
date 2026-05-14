const express = require('express');
const router = express.Router();
const db = require('../config/db');
const PDFDocument = require('pdfkit');
const fs = require('fs');


// Liste des commandes
router.get('/', (req, res) => {
  const search = req.query.search || '';
  const query = `
    SELECT c.*, cl.nom AS client_nom, p.nom AS produit_nom, p.prix_unitaire
    FROM commandes c 
    JOIN clients cl ON c.client_id = cl.id 
    JOIN produits p ON c.produit_id = p.id 
    WHERE cl.nom LIKE ? OR p.nom LIKE ? OR c.id LIKE ?
    ORDER BY c.date_commande DESC
  `;
  
  db.query(query, [`%${search}%`, `%${search}%`, `%${search}%`], (err, results) => {
    if (err) {
      console.error('Erreur MySQL:', err);
      return res.render('commandes/index', { 
        title: 'Liste des Commandes', 
        commandes: [], 
        search: search,
        commandesLivreesCount: 0,
        commandesAttenteCount: 0,
        commandesValideesCount: 0,
        commandesAnnuleesCount: 0
      });
    }

    // Calculer les statistiques
    let commandesLivreesCount = 0;
    let commandesAttenteCount = 0;
    let commandesValideesCount = 0;
    let commandesAnnuleesCount = 0;
    
    results.forEach(commande => {
      if (commande.statut === 'livrée') commandesLivreesCount++;
      if (commande.statut === 'en_attente') commandesAttenteCount++;
      if (commande.statut === 'validée') commandesValideesCount++;
      if (commande.statut === 'annulée') commandesAnnuleesCount++;
    });

    console.log('Commandes trouvées:', results.length);
    console.log('Livrées:', commandesLivreesCount, 'En attente:', commandesAttenteCount);

    res.render('commandes/index', { 
      title: 'Liste des Commandes', 
      commandes: results, 
      search: search,
      commandesLivreesCount: commandesLivreesCount,
      commandesAttenteCount: commandesAttenteCount,
      commandesValideesCount: commandesValideesCount,
      commandesAnnuleesCount: commandesAnnuleesCount
    });
  });
});
// Formulaire d'ajout
router.get('/create', (req, res) => {
  db.query('SELECT * FROM clients', (err, clients) => {
    if (err) throw err;
    db.query('SELECT * FROM produits', (err, produits) => {
      if (err) throw err;
      res.render('commandes/create', { 
        title: 'Ajouter une Commande', 
        clients, 
        produits 
      });
    });
  });
});

// Ajouter une commande
router.post('/', (req, res) => {
  const { client_id, produit_id, quantite, date_commande, statut } = req.body;
  if (!client_id || !produit_id || !quantite || !date_commande) {
    return res.render('commandes/create', { 
      title: 'Ajouter une Commande', 
      error: 'Tous les champs obligatoires doivent être remplis', 
      clients: [], 
      produits: [] 
    });
  }
  db.query(
    'INSERT INTO commandes (client_id, produit_id, quantite, date_commande, statut) VALUES (?, ?, ?, ?, ?)',
    [client_id, produit_id, quantite, date_commande, statut || 'en_attente'],
    (err) => {
      if (err) {
        return res.render('commandes/create', { 
          title: 'Ajouter une Commande', 
          error: 'Erreur lors de l\'ajout de la commande', 
          clients: [], 
          produits: [] 
        });
      }
      res.redirect('/commandes?success=Commande ajoutée avec succès');
    }
  );
});

// Formulaire de modification
router.get('/edit/:id', (req, res) => {
  db.query('SELECT * FROM commandes WHERE id = ?', [req.params.id], (err, commandes) => {
    if (err) throw err;
    if (commandes.length === 0) {
      return res.render('commandes/edit', { 
        title: 'Modifier Commande', 
        error: 'Commande non trouvée' 
      });
    }
    db.query('SELECT * FROM clients', (err, clients) => {
      if (err) throw err;
      db.query('SELECT * FROM produits', (err, produits) => {
        if (err) throw err;
        res.render('commandes/edit', {
          title: 'Modifier Commande',
          commande: commandes[0],
          clients,
          produits
        });
      });
    });
  });
});

// Modifier une commande
router.post('/edit/:id', (req, res) => {
  const { client_id, produit_id, quantite, date_commande, statut } = req.body;
  db.query(
    'UPDATE commandes SET client_id = ?, produit_id = ?, quantite = ?, date_commande = ?, statut = ? WHERE id = ?',
    [client_id, produit_id, quantite, date_commande, statut, req.params.id],
    (err) => {
      if (err) throw err;
      res.redirect('/commandes?success=Commande modifiée avec succès');
    }
  );
});

// Supprimer une commande
router.get('/delete/:id', (req, res) => {
  db.query('DELETE FROM commandes WHERE id = ?', [req.params.id], (err) => {
    if (err) throw err;
    res.redirect('/commandes?success=Commande supprimée avec succès');
  });
});

// Facturer une commande
router.get('/facturer/:id', (req, res) => {
  const id = req.params.id;
  db.query('UPDATE commandes SET statut = ? WHERE id = ?', ['livrée', id], (err) => {
    if (err) {
      return res.redirect('/commandes?error=Erreur lors de la facturation');
    }
    res.redirect('/commandes?success=Commande facturée avec succès');
  });
});

// Générer un PDF pour une commande
router.get('/pdf/:id', (req, res) => {
  const id = req.params.id;
  db.query(
    'SELECT c.*, cl.nom AS client_nom, cl.email, cl.telephone, cl.adresse, p.nom AS produit_nom, p.prix_unitaire ' +
    'FROM commandes c ' +
    'JOIN clients cl ON c.client_id = cl.id ' +
    'JOIN produits p ON c.produit_id = p.id ' +
    'WHERE c.id = ?',
    [id],
    (err, results) => {
      if (err || results.length === 0) {
        return res.status(404).send('Commande non trouvée');
      }
      const commande = results[0];
      const doc = new PDFDocument();
      const fileName = `commande_${id}.pdf`;

      res.setHeader('Content-disposition', `attachment; filename="${fileName}"`);
      res.setHeader('Content-type', 'application/pdf');

      doc.pipe(res);

      // Contenu du PDF
      doc.fontSize(20).text('Factures Par clients', { align: 'center' });
      doc.moveDown();
      doc.fontSize(14).text(`Commande N°${commande.id}`, { align: 'left' });
      doc.text(`Client: ${commande.client_nom}`);
      doc.text(`Email: ${commande.email}`);
      doc.text(`Téléphone: ${commande.telephone}`);
      doc.text(`Adresse: ${commande.adresse}`);
      doc.moveDown();
      doc.text(`Produit: ${commande.produit_nom}`);
      doc.text(`Quantité: ${commande.quantite}`);
      doc.text(`Prix unitaire: ${commande.prix_unitaire}`);
      doc.text(`Total: ${(commande.quantite * commande.prix_unitaire).toFixed(2)} Ariary`);
      doc.moveDown();
      doc.text(`Date: ${new Date(commande.date_commande).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/[\/]/g, '-')}`);
      doc.text(`Statut: ${commande.statut}`);
      doc.moveDown();
      doc.text(`Date de facture: ${new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/[\/]/g, '-')}`);

      doc.end();
    }
  );
});

module.exports = router;