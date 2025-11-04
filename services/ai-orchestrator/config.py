import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    OPENAI_API_KEY = os.getenv('OPENAI_API_KEY', '')
    EMBEDDINGS_PROVIDER = os.getenv('EMBEDDINGS_PROVIDER', 'openai')
    QDRANT_URL = os.getenv('QDRANT_URL', 'http://localhost:6333')
    MODEL_DRAFT = os.getenv('MODEL_DRAFT', 'gpt-4o-mini')
    MODEL_FIXES = os.getenv('MODEL_FIXES', 'gpt-4o-mini')

config = Config()

