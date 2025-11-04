import numpy as np
from typing import List
from openai import OpenAI
from config import config

class EmbeddingsProvider:
    def __init__(self):
        self.client = OpenAI(api_key=config.OPENAI_API_KEY) if config.OPENAI_API_KEY else None
        
    def is_available(self) -> bool:
        return self.client is not None and config.EMBEDDINGS_PROVIDER == 'openai'
    
    def embed(self, texts: List[str]) -> List[List[float]]:
        """Generate embeddings for text"""
        if not self.is_available():
            # Mock embeddings for testing
            return self._mock_embeddings(texts)
        
        try:
            response = self.client.embeddings.create(
                input=texts,
                model="text-embedding-3-small"
            )
            return [item.embedding for item in response.data]
        except Exception as e:
            print(f"Embedding error: {e}")
            return self._mock_embeddings(texts)
    
    def _mock_embeddings(self, texts: List[str]) -> List[List[float]]:
        """Generate deterministic mock embeddings based on text length and chars"""
        embeddings = []
        for text in texts:
            # Create a simple deterministic vector based on text properties
            seed = sum(ord(c) for c in text[:10])
            np.random.seed(seed)
            # 384 dimensions (matching common embedding models)
            vector = np.random.randn(384).tolist()
            embeddings.append(vector)
        return embeddings

embeddings_provider = EmbeddingsProvider()

