# API Documentation

## Base URLs

- **API**: `http://localhost:4000/api`
- **AI Orchestrator**: `http://localhost:5055`

## Authentication

Currently, authentication is not implemented. In production, use JWT tokens:

```
Authorization: Bearer <token>
```

## Node.js API Endpoints

### Projects

#### Create Project
```http
POST /api/projects
Content-Type: application/json

{
  "name": "My SEO Project",
  "domain": "https://example.com"
}
```

#### List Projects
```http
GET /api/projects
```

#### Get Project
```http
GET /api/projects/:id
```

### Keywords

#### Ingest Keywords
```http
POST /api/keywords/:projectId/ingest
Content-Type: application/json

{
  "keywords": [
    {
      "term": "seo tools",
      "volume": 10000,
      "kd": 45
    }
  ]
}
```

#### Cluster Keywords
```http
POST /api/keywords/:projectId/cluster
```

#### List Keywords
```http
GET /api/keywords/:projectId
```

### Pages

#### Analyze Page
```http
POST /api/pages/:projectId/analyze
Content-Type: application/json

{
  "url": "https://example.com/page"
}
```

#### Generate Fixes
```http
POST /api/pages/:projectId/fixes
Content-Type: application/json

{
  "url": "https://example.com/page"
}
```

#### List Reports
```http
GET /api/pages/:projectId
```

### Content

#### Generate Draft
```http
POST /api/content/:projectId/draft
Content-Type: application/json

{
  "targetUrl": "https://example.com/article",
  "brandTone": "professional",
  "outline": ["Introduction", "Main Points", "Conclusion"]
}
```

#### List Drafts
```http
GET /api/content/:projectId
```

### Predictions

#### Predict Uplift
```http
POST /api/predict/:projectId/uplift
Content-Type: application/json

{
  "url": "https://example.com/page",
  "features": {
    "position": 5,
    "title_length": 50,
    "has_meta_description": true,
    "word_count": 800,
    "internal_links": 5,
    "has_schema": true
  }
}
```

#### List Predictions
```http
GET /api/predict/:projectId
```

## Python AI Orchestrator Endpoints

### Embeddings

```http
POST /embed
Content-Type: application/json

{
  "texts": ["keyword 1", "keyword 2"]
}

Response: {
  "vectors": [[0.1, 0.2, ...], [0.3, 0.4, ...]]
}
```

### Clustering

```http
POST /cluster
Content-Type: application/json

{
  "keywords": ["seo tools", "keyword research", ...]
}

Response: {
  "clusters": [
    {
      "id": "cluster_0",
      "label": "SEO Tools",
      "items": ["seo tools", "keyword research"],
      "repTerms": ["seo tools"]
    }
  ]
}
```

### SEO Fixes

```http
POST /fixes
Content-Type: application/json

{
  "audit": {
    "url": "https://example.com",
    "title": "Short title",
    "wordCount": 100,
    ...
  }
}

Response: {
  "fixes": [
    {
      "type": "title",
      "before": "Short title",
      "after": "Optimized SEO Title | Brand",
      "rationale": "Title should be 50-60 chars"
    }
  ]
}
```

### Content Draft

```http
POST /draft
Content-Type: application/json

{
  "targetUrl": "https://example.com/article",
  "brandTone": "professional"
}

Response: {
  "title": "...",
  "metaDescription": "...",
  "h1": "...",
  "outline": [...],
  "bodyHtml": "...",
  "schemaJsonLd": {...}
}
```

### CTR Prediction

```http
POST /predict
Content-Type: application/json

{
  "features": {
    "position": 5,
    "title_length": 50,
    ...
  }
}

Response: {
  "ctrDelta": 15.5,
  "confLow": 12.4,
  "confHigh": 18.6
}
```

## Error Responses

All endpoints return standard HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `404` - Not Found
- `500` - Internal Server Error

Error response format:
```json
{
  "error": "Error message",
  "details": {...}
}
```

## Rate Limiting

Currently not implemented. In production, recommend:
- 100 requests/minute per IP for general endpoints
- 10 requests/minute for AI-intensive operations

## Interactive Documentation

Visit `http://localhost:5055/docs` for the AI Orchestrator's interactive Swagger UI.

