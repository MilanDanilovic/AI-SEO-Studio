import pytest
from clustering import cluster_keywords, generate_cluster_label

def test_cluster_keywords():
    """Test keyword clustering with mock vectors"""
    keywords = ["seo", "search optimization", "keyword tool", "backlinks", "link building"]
    # Generate simple mock vectors
    vectors = [[i * 0.1] * 384 for i in range(len(keywords))]
    
    clusters = cluster_keywords(keywords, vectors)
    
    assert len(clusters) > 0
    assert all("id" in c for c in clusters)
    assert all("label" in c for c in clusters)
    assert all("items" in c for c in clusters)
    assert all("repTerms" in c for c in clusters)

def test_cluster_keywords_small_set():
    """Test clustering with very few keywords"""
    keywords = ["seo", "keyword"]
    vectors = [[0.1] * 384, [0.2] * 384]
    
    clusters = cluster_keywords(keywords, vectors)
    
    assert len(clusters) > 0
    # Should return single cluster for very small sets
    assert clusters[0]["label"] is not None

def test_generate_cluster_label():
    """Test cluster label generation"""
    rep_terms = ["seo tools", "seo software", "seo platform"]
    label = generate_cluster_label(rep_terms)
    
    assert label is not None
    assert len(label) > 0
    assert label != "Uncategorized"

def test_generate_cluster_label_empty():
    """Test label generation with empty input"""
    label = generate_cluster_label([])
    assert label == "Uncategorized"

