# Architecture Overview

## System Design

AI SEO Studio is built as a modern microservices architecture with three main components:

### 1. Frontend (React/Vite)
- Single-page application using React 18
- TailwindCSS for styling
- TanStack Query for state management and API calls
- Type-safe with TypeScript

**Key Pages:**
- Dashboard: Project overview and KPIs
- Keyword Intelligence: Import, cluster, and manage keywords
- Page Analyzer: SEO audits with AI recommendations
- Content Assistant: Generate optimized content
- Predictive Analyzer: Estimate traffic uplift

### 2. Backend API (Node.js/Express)
- RESTful API built with Express
- MongoDB for data persistence
- Redis for caching and job queues
- Zod for request/response validation

**Key Routes:**
- `/api/projects` - Project management
- `/api/keywords` - Keyword operations
- `/api/pages` - Page analysis
- `/api/content` - Content generation
- `/api/predict` - Predictions

### 3. AI Orchestrator (Python/FastAPI)
- Microservice for AI/ML operations
- OpenAI integration for LLM capabilities
- Vector embeddings for semantic analysis
- ML models for clustering and predictions

**Key Endpoints:**
- `/embed` - Generate text embeddings
- `/cluster` - Semantic clustering
- `/draft` - Content generation
- `/fixes` - SEO recommendations
- `/predict` - CTR predictions

## Data Flow

### Keyword Clustering Flow
```
Frontend → API → AI Orchestrator
  ↓
CSV Upload → Parse Keywords
  ↓
Store in MongoDB
  ↓
Request Embeddings → Generate Vectors
  ↓
Cluster Algorithm → Group Keywords
  ↓
Save Clusters → Update Keywords
  ↓
Display in UI
```

### Page Analysis Flow
```
Frontend → API
  ↓
Crawl URL → Extract Elements
  ↓
Store Audit Data
  ↓
Request AI Fixes → LLM Analysis
  ↓
Parse & Validate → Zod Schema
  ↓
Return Recommendations
```

## Technology Stack

### Frontend
- React 18 + TypeScript
- Vite (build tool)
- TailwindCSS (styling)
- TanStack Query (data fetching)
- Recharts (visualizations)

### Backend
- Node.js 20 + TypeScript
- Express (web framework)
- Mongoose (MongoDB ODM)
- BullMQ (job queues)
- Zod (validation)

### AI Service
- Python 3.11+
- FastAPI (web framework)
- OpenAI (LLM)
- scikit-learn (ML)
- NumPy (numerical computing)

### Infrastructure
- MongoDB (database)
- Redis (cache/queues)
- Qdrant (vector database)
- Docker (containerization)
- GitHub Actions (CI/CD)

## Design Patterns

1. **Repository Pattern**: Data access abstraction with Mongoose models
2. **Service Layer**: Business logic separation from routes
3. **Dependency Injection**: Configurable services for testing
4. **Factory Pattern**: Model creation and validation
5. **Observer Pattern**: Real-time updates via queries

## Security Considerations

- Input validation with Zod
- Rate limiting on API endpoints
- CORS configuration
- Environment variable management
- API key protection

## Scalability

- Horizontal scaling via Docker
- Job queues for async processing
- Database indexing
- Caching strategies
- CDN for static assets

## Performance Optimizations

- React code splitting
- API response caching
- Database query optimization
- Vector similarity search
- Lazy loading

## Monitoring & Observability

- Health check endpoints
- Error logging
- Performance metrics
- Request tracing
- Test coverage reports

