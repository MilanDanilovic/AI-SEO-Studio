import numpy as np
from typing import List, Dict
from sklearn.cluster import KMeans
from sklearn.metrics.pairwise import cosine_similarity

def cluster_keywords(keywords: List[str], vectors: List[List[float]]) -> List[Dict]:
    """Cluster keywords using KMeans (fallback from HDBSCAN for simplicity)"""
    if len(keywords) < 3:
        # Not enough keywords to cluster
        return [{
            'id': 'cluster_0',
            'label': 'All Keywords',
            'items': keywords,
            'repTerms': keywords[:3]
        }]
    
    # Convert to numpy array
    X = np.array(vectors)
    
    # Determine optimal number of clusters (simplified)
    n_clusters = min(max(2, len(keywords) // 10), 10)
    
    # Use KMeans for clustering
    kmeans = KMeans(n_clusters=n_clusters, random_state=42, n_init=10)
    labels = kmeans.fit_predict(X)
    
    # Build clusters
    clusters = []
    for i in range(n_clusters):
        cluster_keywords = [kw for idx, kw in enumerate(keywords) if labels[idx] == i]
        
        if not cluster_keywords:
            continue
        
        # Find representative terms (closest to centroid)
        cluster_vectors = [vectors[idx] for idx, _ in enumerate(keywords) if labels[idx] == i]
        centroid = kmeans.cluster_centers_[i]
        
        # Calculate distances to centroid
        distances = []
        for kw, vec in zip(cluster_keywords, cluster_vectors):
            dist = np.linalg.norm(np.array(vec) - centroid)
            distances.append((kw, dist))
        
        # Sort by distance and take top 3
        distances.sort(key=lambda x: x[1])
        rep_terms = [kw for kw, _ in distances[:3]]
        
        # Generate cluster label from representative terms
        label = generate_cluster_label(rep_terms)
        
        clusters.append({
            'id': f'cluster_{i}',
            'label': label,
            'items': cluster_keywords,
            'repTerms': rep_terms
        })
    
    return clusters

def generate_cluster_label(rep_terms: List[str]) -> str:
    """Generate a label for a cluster based on representative terms"""
    # Simple heuristic: use the shortest term or common prefix
    if not rep_terms:
        return "Uncategorized"
    
    shortest = min(rep_terms, key=len)
    
    # Try to find common words
    words = [set(term.lower().split()) for term in rep_terms]
    common = set.intersection(*words) if len(words) > 1 else set()
    
    if common:
        label = ' '.join(sorted(common)[:2]).title()
    else:
        label = shortest.title()
    
    return label or "Topic"

