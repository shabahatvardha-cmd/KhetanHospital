import express from 'express';
import cors from 'cors';
import { appointmentRouter } from './routes/appointmentRoutes.js';
import { inquiryRouter } from './routes/inquiryRoutes.js';
import { clinicRouter } from './routes/clinicRoutes.js';

const app = express();

const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((origin) => origin.trim())
  : '*';

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

// API health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Dr. Vatsal Khetan Hospital API',
    location: 'Betiahata, Gorakhpur'
  });
});

// Mounted Routes for Hospital & Admin
app.use('/api/appointments', appointmentRouter);
app.use('/api/inquiries', inquiryRouter);
app.use('/api/clinic', clinicRouter);

export default app;
