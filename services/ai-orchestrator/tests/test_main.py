import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_health_check():
    """Test health endpoint"""
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ok"
    assert "service" in data

def test_embed_endpoint():
    """Test embeddings generation"""
    response = client.post(
        "/embed",
        json={"texts": ["seo optimization", "keyword research"]}
    )
    assert response.status_code == 200
    data = response.json()
    assert "vectors" in data
    assert len(data["vectors"]) == 2
    assert len(data["vectors"][0]) > 0

def test_cluster_endpoint():
    """Test keyword clustering"""
    keywords = [
        "seo tools",
        "keyword research",
        "backlink checker",
        "rank tracker",
        "content optimization"
    ]
    response = client.post(
        "/cluster",
        json={"keywords": keywords}
    )
    assert response.status_code == 200
    data = response.json()
    assert "clusters" in data
    assert len(data["clusters"]) > 0
    
    # Check cluster structure
    cluster = data["clusters"][0]
    assert "id" in cluster
    assert "label" in cluster
    assert "items" in cluster
    assert "repTerms" in cluster

def test_fixes_endpoint():
    """Test SEO fixes generation"""
    audit_data = {
        "audit": {
            "url": "https://example.com",
            "title": "Short",
            "h1": None,
            "h2Tags": [],
            "wordCount": 100,
            "internalLinks": 1,
            "externalLinks": 0,
            "entities": [],
            "hasJsonLd": False,
            "existingSchemas": []
        }
    }
    response = client.post("/fixes", json=audit_data)
    assert response.status_code == 200
    data = response.json()
    assert "fixes" in data
    assert len(data["fixes"]) > 0
    
    # Check fix structure
    fix = data["fixes"][0]
    assert "type" in fix
    assert "after" in fix
    assert "rationale" in fix

def test_draft_endpoint():
    """Test content draft generation"""
    draft_request = {
        "targetUrl": "https://example.com/article",
        "brandTone": "professional"
    }
    response = client.post("/draft", json=draft_request)
    assert response.status_code == 200
    data = response.json()
    
    # Check draft structure
    assert "title" in data
    assert "metaDescription" in data
    assert "h1" in data
    assert "outline" in data
    assert "bodyHtml" in data
    assert "schemaJsonLd" in data
    
    # Validate schema structure
    schema = data["schemaJsonLd"]
    assert "@context" in schema
    assert "@type" in schema

def test_predict_endpoint():
    """Test CTR prediction"""
    features = {
        "features": {
            "position": 5,
            "title_length": 50,
            "has_meta_description": True,
            "word_count": 800,
            "internal_links": 5,
            "has_schema": True
        }
    }
    response = client.post("/predict", json=features)
    assert response.status_code == 200
    data = response.json()
    
    assert "ctrDelta" in data
    assert "confLow" in data
    assert "confHigh" in data
    
    # Validate values are reasonable
    assert data["ctrDelta"] >= 0
    assert data["confLow"] >= 0
    assert data["confHigh"] >= data["ctrDelta"]

def test_invalid_request():
    """Test handling of invalid requests"""
    response = client.post("/cluster", json={"invalid": "data"})
    assert response.status_code == 422  # Validation error

