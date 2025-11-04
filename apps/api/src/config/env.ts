import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: parseInt(process.env.PORT || '4000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/ai_seo',
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
  aiOrchUrl: process.env.AI_ORCH_URL || 'http://localhost:5055',
  openaiApiKey: process.env.OPENAI_API_KEY || '',
  embeddingsProvider: process.env.EMBEDDINGS_PROVIDER || 'openai',
  qdrantUrl: process.env.QDRANT_URL || 'http://localhost:6333',
  jwtSecret: process.env.JWT_SECRET || 'devsecret',
};

