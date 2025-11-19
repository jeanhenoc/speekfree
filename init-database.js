const path = require('path');
require('dotenv').config();

// S'assurer que DATABASE_PATH pointe vers le bon fichier en prod comme en dev
if (!process.env.DATABASE_PATH) {
  process.env.DATABASE_PATH = path.join(__dirname, '..', 'database', 'speakfree.db');
}

console.log('🔧 Initialisation de la base de données SpeakFree...');

// Ces scripts créent / mettent à jour les tables nécessaires
require('./create-abuse-detection-tables');
require('./create-identity-reveal-table');
require('./create-password-reset-table');
