import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { connectDatabase } from './config/database';
import projectsRouter from './routes/projects';
import keywordsRouter from './routes/keywords';
import pagesRouter from './routes/pages';
import contentRouter from './routes/content';
import predictRouter from './routes/predict';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'ai-seo-api' });
});

// Routes
app.use('/api/projects', projectsRouter);
app.use('/api/keywords', keywordsRouter);
app.use('/api/pages', pagesRouter);
app.use('/api/content', contentRouter);
app.use('/api/predict', predictRouter);

// Error handling
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

const start = async () => {
  try {
    await connectDatabase();
    
    app.listen(env.port, () => {
      console.log(`🚀 API server running on port ${env.port}`);
      console.log(`📍 Health check: http://localhost:${env.port}/health`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

start();

