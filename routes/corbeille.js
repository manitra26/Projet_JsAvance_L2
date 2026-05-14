const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET - Page de la corbeille
router.get('/', async (req, res) => {
    try {
        const corbeilleItems = await db.query('SELECT * FROM corbeille ORDER BY date_suppression DESC');
        res.render('corbeille', { corbeilleItems });
    } catch (error) {
        console.error('Erreur corbeille:', error);
        res.status(500).send('Erreur lors du chargement de la corbeille');
    }
});

// POST - Restaurer un élément
router.post('/restaurer/:id', async (req, res) => {
    try {
        const itemId = req.params.id;
        
        // 1. Récupérer l'élément de la corbeille
        const [item] = await db.query('SELECT * FROM corbeille WHERE id = ?', [itemId]);
        
        if (!item) {
            return res.status(404).send('Élément non trouvé dans la corbeille');
        }
        
        // 2. Restaurer dans la table d'origine
        if (item.table_origine === 'clients') {
            await db.query('INSERT INTO clients SET ?', [item.donnees]);
        }
        // Ajouter d'autres tables si nécessaire
        
        // 3. Supprimer de la corbeille
        await db.query('DELETE FROM corbeille WHERE id = ?', [itemId]);
        
        res.redirect('/corbeille?success=Element restauré');
    } catch (error) {
        console.error('Erreur restauration:', error);
        res.status(500).send('Erreur lors de la restauration');
    }
});

// POST - Supprimer définitivement
router.post('/supprimer/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM corbeille WHERE id = ?', [req.params.id]);
        res.redirect('/corbeille?success=Element supprimé définitivement');
    } catch (error) {
        console.error('Erreur suppression:', error);
        res.status(500).send('Erreur lors de la suppression');
    }
});

// POST - Vider toute la corbeille
router.post('/vider', async (req, res) => {
    try {
        await db.query('DELETE FROM corbeille');
        res.redirect('/corbeille?success=Corbeille vidée');
    } catch (error) {
        console.error('Erreur vidage:', error);
        res.status(500).send('Erreur lors du vidage de la corbeille');
    }
});

// API - Compter les éléments (pour l'affichage en temps réel)
router.get('/api/count', async (req, res) => {
    try {
        const [result] = await db.query('SELECT COUNT(*) as count FROM corbeille');
        res.json({ count: result.count });
    } catch (error) {
        console.error('Erreur compteur:', error);
        res.json({ count: 0 });
    }
});

module.exports = router;