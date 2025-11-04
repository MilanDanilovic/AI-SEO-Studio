# 🚀 AI SEO Studio

A production-grade, full-stack SEO analysis and optimization platform built with the MERN stack (MongoDB, Express, React, Node.js) and Python FastAPI for AI/ML operations.

## ✨ Features

- **🔍 Keyword Intelligence**: Import, analyze, and semantically cluster keywords using AI embeddings
- **📊 Page Analyzer**: Comprehensive SEO audits with AI-powered optimization recommendations
- **✍️ Content Assistant**: Generate SEO-optimized content with schema.org JSON-LD markup
- **📈 Predictive Analytics**: Estimate CTR uplift and traffic improvements from optimizations
- **🤖 AI-Powered**: LLM integration for content generation and SEO recommendations
- **🔄 Real-time Clustering**: Semantic keyword clustering using embeddings and ML algorithms
- **🎯 Type-Safe**: Full TypeScript coverage with Zod validation for all external AI outputs

## 🏗️ Architecture

```
ai-seo-studio/
├── apps/
│   ├── api/              # Node.js/Express REST API
│   └── web/              # React (Vite) frontend
├── services/
│   └── ai-orchestrator/  # Python FastAPI AI/ML service
├── packages/
│   └── shared/           # Shared TypeScript types & Zod schemas
├── infra/
│   └── docker/           # Docker Compose & Dockerfiles
└── seed/                 # Sample data for demos
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+
- **pnpm** 8+
- **Python** 3.11+
- **Docker** & Docker Compose (optional, recommended)

### 1. Clone & Install

```bash
git clone <repo-url>
cd ai-seo-studio
pnpm install
```

### 2. Environment Setup

```bash
# Copy example env files
cp .env.example .env

# Configure your environment variables
# At minimum, set MONGO_URI, REDIS_URL, and optionally OPENAI_API_KEY
```

### 3. Start Infrastructure

```bash
# Start MongoDB, Redis, and Qdrant with Docker
pnpm dev:stack
```

### 4. Start Services

In separate terminals:

```bash
# Terminal 1: API
pnpm dev:api

# Terminal 2: AI Orchestrator
cd services/ai-orchestrator
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 5055

# Terminal 3: Web
pnpm dev:web
```

Or start everything at once:

```bash
pnpm dev:all
```

### 5. Seed Demo Data

```bash
pnpm seed
```

### 6. Open the App

Visit http://localhost:3000

## 📚 API Documentation

### Node API (Port 4000)

- `POST /api/projects` - Create project
- `GET /api/projects` - List projects
- `POST /api/keywords/:projectId/ingest` - Import keywords
- `POST /api/keywords/:projectId/cluster` - Cluster keywords
- `POST /api/pages/:projectId/analyze` - Audit page
- `POST /api/pages/:projectId/fixes` - Generate AI fixes
- `POST /api/content/:projectId/draft` - Generate content
- `POST /api/predict/:projectId/uplift` - Predict CTR uplift

### AI Orchestrator (Port 5055)

- `POST /embed` - Generate embeddings
- `POST /cluster` - Cluster keywords
- `POST /fixes` - Generate SEO fixes
- `POST /draft` - Generate content draft
- `POST /predict` - Predict CTR changes

Visit http://localhost:5055/docs for interactive API docs.

## 🧪 Testing

```bash
# Run all tests
pnpm test

# Test specific package
pnpm --filter @ai-seo/api test
pnpm --filter @ai-seo/web test

# Python tests
cd services/ai-orchestrator
pytest tests/ -v
```

## 🐳 Docker Deployment

### Development

```bash
docker-compose -f infra/docker/docker-compose.yml up
```

### Production

```bash
# Build images
docker build -f infra/docker/Dockerfile.api -t ai-seo-api:latest .
docker build -f infra/docker/Dockerfile.ai -t ai-seo-ai:latest .

# Run with docker-compose
docker-compose up -d
```

## 🔧 Configuration

### Environment Variables

#### API (.env)
```env
MONGO_URI=mongodb://localhost:27017/ai_seo
REDIS_URL=redis://localhost:6379
AI_ORCH_URL=http://localhost:5055
OPENAI_API_KEY=sk-...              # Optional: for real AI features
EMBEDDINGS_PROVIDER=openai         # or "ollama"
QDRANT_URL=http://localhost:6333
JWT_SECRET=your-secret
PORT=4000
```

#### AI Orchestrator
```env
OPENAI_API_KEY=sk-...
EMBEDDINGS_PROVIDER=openai
QDRANT_URL=http://localhost:6333
MODEL_DRAFT=gpt-4o-mini
MODEL_FIXES=gpt-4o-mini
```

### Without OpenAI API Key

The system works in "mock mode" without an API key:
- Embeddings use deterministic mock vectors
- LLM responses return structured mock data
- All features remain testable

## 📊 Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **TanStack Query** - Data fetching
- **React Router** - Routing
- **Recharts** - Data visualization

### Backend (Node)
- **Express** - Web framework
- **TypeScript** - Type safety
- **Mongoose** - MongoDB ODM
- **Zod** - Runtime validation
- **BullMQ** - Job queues
- **Jest** - Testing
- **Supertest** - API testing

### AI Service (Python)
- **FastAPI** - Web framework
- **Pydantic** - Data validation
- **OpenAI** - LLM integration
- **scikit-learn** - ML algorithms
- **HDBSCAN** - Clustering
- **NumPy** - Numerical computing
- **pytest** - Testing

### Infrastructure
- **MongoDB** - Database
- **Redis** - Caching & queues
- **Qdrant** - Vector database
- **Docker** - Containerization
- **GitHub Actions** - CI/CD

## 🎯 Project Goals

This project demonstrates:

1. **Full-Stack MERN Proficiency**: Complex React app, Express API, MongoDB models
2. **Microservices Architecture**: Node API + Python AI service communication
3. **AI/ML Integration**: LLM prompts, embeddings, clustering, predictions
4. **Type Safety**: End-to-end TypeScript with Zod validation
5. **Testing**: Unit, integration, and API tests with good coverage
6. **DevOps**: Docker, CI/CD, deployment readiness
7. **Best Practices**: Clean code, modular design, proper error handling

## 📁 Key Files

- `apps/api/src/index.ts` - Express server entry point
- `apps/api/src/routes/` - API route handlers
- `apps/api/src/models/` - Mongoose schemas
- `apps/api/src/services/` - Business logic
- `apps/web/src/pages/` - React page components
- `services/ai-orchestrator/main.py` - FastAPI application
- `services/ai-orchestrator/llm.py` - LLM integration
- `services/ai-orchestrator/clustering.py` - ML clustering logic
- `packages/shared/src/schemas/` - Zod schemas for validation

## 🔄 Workflows

### Keyword Clustering
1. Import keywords via CSV
2. Generate embeddings for each term
3. Apply clustering algorithm (KMeans/HDBSCAN)
4. Group keywords by semantic similarity
5. Generate cluster labels from representative terms

### Page Analysis
1. Crawl target URL
2. Extract SEO elements (title, headings, links, schema)
3. Analyze content quality and structure
4. Generate AI-powered optimization recommendations
5. Display before/after comparisons

### Content Generation
1. Input target URL and parameters
2. Generate outline based on SEO best practices
3. Create full content with proper structure
4. Generate schema.org JSON-LD markup
5. Provide copy-ready output

### CTR Prediction
1. Input page features (position, content quality, etc.)
2. Calculate improvement scores using heuristics or ML model
3. Estimate CTR uplift with confidence bounds
4. Provide actionable recommendations

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes with tests
4. Ensure all tests pass
5. Submit a pull request

## 📝 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- OpenAI for LLM capabilities
- The MERN stack community
- FastAPI framework
- All open-source dependencies

## 📧 Contact

For questions or feedback, please open an issue or reach out via [your contact method].

---

**Built with ❤️ to showcase modern full-stack development practices**

