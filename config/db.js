const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'Manuel', // Remplace par ton utilisateur MySQL
  password: '$0326724373$', // Remplace par ton mot de passe MySQL
  database: 'poissonerie' // Remplace par le nom de ta base de données
});

connection.connect((err) => {
  if (err) {
    console.error('Erreur de connexion à MySQL :', err);
    return;
  }
  console.log('Connecté à la base de données MySQL');
});

module.exports = connection;

