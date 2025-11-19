const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const reportRoutes = require('./routes/reports');
const adminRoutes = require('./routes/admin');
const schoolRoutes = require('./routes/schools');
const superAdminRoutes = require('./routes/super-admin');
const userRoutes = require('./routes/users');
const discussionRoutes = require('./routes/discussions');
const moderationRoutes = require('./routes/moderation');
const aiChatRoutes = require('./routes/ai-chat');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuration trust proxy pour le rate limiting
app.set('trust proxy', 1);

// Middleware de sécurité
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            scriptSrc: ["'self'", "'unsafe-inline'"],
            imgSrc: ["'self'", "data:", "https:"],
        },
    },
}));

// Configuration CORS
app.use(cors({
    origin: process.env.NODE_ENV === 'production' 
        ? ['https://votre-domaine.com'] 
        : ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:3001', 'http://127.0.0.1:3001'],
    credentials: true
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
    message: {
        error: 'Trop de requêtes depuis cette IP, veuillez réessayer plus tard.'
    },
    standardHeaders: true,
    legacyHeaders: false,
});

app.use('/api/', limiter);

// Middleware pour parser JSON
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Servir les fichiers statiques React buildés (front unique)
const reactBuildPath = path.join(__dirname, 'client', 'build');
if (fs.existsSync(reactBuildPath)) {
    app.use(express.static(reactBuildPath));
}

// Servir les fichiers uploadés (discussions)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes API
app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/schools', schoolRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/super-admin', superAdminRoutes);
app.use('/api/users', userRoutes);
app.use('/api/discussions', discussionRoutes);
app.use('/api/moderation', moderationRoutes);
app.use('/api/ai-chat', aiChatRoutes);

// Catch-all pour l'app React (toutes les routes non-API)
app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) {
        return next();
    }

    if (fs.existsSync(path.join(reactBuildPath, 'index.html'))) {
        return res.sendFile(path.join(reactBuildPath, 'index.html'));
    }

    // Fallback éventuel sur l'ancien index public si le build React n'existe pas
    return res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Middleware de gestion d'erreurs
app.use((err, req, res, next) => {
    console.error('Erreur serveur:', err.stack);
    
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            success: false,
            message: 'Format JSON invalide'
        });
    }
    
    res.status(500).json({
        success: false,
        message: process.env.NODE_ENV === 'production' 
            ? 'Erreur interne du serveur' 
            : err.message
    });
});

// Route 404
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route non trouvée'
    });
});

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`🚀 Serveur SpeakFree démarré sur le port ${PORT}`);
    console.log(`🌐 Interface accessible sur: http://localhost:${PORT}`);
    console.log(`📊 Administration accessible sur: http://localhost:${PORT}/admin`);
    console.log(`📝 Inscription école accessible sur: http://localhost:${PORT}/register-school`);
    
    if (process.env.NODE_ENV === 'development') {
        console.log('\n🔧 Mode développement activé');
        console.log('📋 Variables d\'environnement chargées depuis .env');
    }
});

// Gestion propre de l'arrêt du serveur
process.on('SIGTERM', () => {
    console.log('🛑 Arrêt du serveur en cours...');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('\n🛑 Arrêt du serveur en cours...');
    process.exit(0);
});
