import express from 'express';
import cors from 'cors';
import sequelize from './config/database.js';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import authMiddleware from './middleware/authMiddleware.js';
import User from './models/User.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());



// Synchroniser les modèles avec MySQL
sequelize.sync()
  .then(() => console.log('✓ Tables créées'))
  .catch(err => console.error('✗ Erreur:', err));


// Test connexion MySQL
sequelize.authenticate()
  .then(() => console.log('✓ MySQL connecté'))
  .catch(err => console.error('✗ Erreur MySQL:', err));

app.get('/', (req, res) => {
  res.send('Backend est actif');
});

// Exemple route protégée
app.get('/admin-only', authMiddleware(['admin']), (req, res) => {
  res.json({ message: 'Bienvenue Admin !' });
});

app.listen(process.env.PORT, () => {
  console.log(`✓ Serveur Backend sur le port ${process.env.PORT}`);
});
sequelize.sync() .then(() => console.log('✓ Modèles synchronisés')) .catch(err => console.error('✗ Erreur sync:', err));
// Routes
app.use('/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('Backend est actif');
});

app.listen(process.env.PORT, () => {
  console.log(`✓ Serveur Backend sur le port ${process.env.PORT}`);
});