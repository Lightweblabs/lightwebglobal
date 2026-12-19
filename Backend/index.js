import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './Routes/authRoutes.js';
import profileRoutes from './Routes/profileRoutes.js';
import postRoutes from './Routes/postRoutes.js';
import documentRoutes from './Routes/documentRoutes.js';
import investmentRoutes from './Routes/investmentRoutes.js';
import notificationRoutes from './Routes/notificationRoutes.js';
import adminRoutes from './Routes/adminRoutes.js';
import { bootstrapInitialAdmin } from './Controller/adminController.js';
import { initializeDatabase } from './Config/Database.js';

const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN?.split(',') || true, credentials: true }));
app.use(express.json({ limit: '12mb' }));
app.use(express.urlencoded({ extended: true }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/investments', investmentRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/admin', adminRoutes);
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.status ? err.message : 'An unexpected server error occurred.' });
});
const port = Number(process.env.PORT || 5000);
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) { console.error('JWT_SECRET must be configured with at least 32 characters.'); process.exit(1); }
initializeDatabase().then(bootstrapInitialAdmin).then(() => app.listen(port, () => console.log(`Lightweb API listening on ${port}`))).catch((error) => {
  console.error('Database initialization failed:', error.message);
  process.exit(1);
});
