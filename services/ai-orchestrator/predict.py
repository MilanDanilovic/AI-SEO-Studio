import numpy as np
import pickle
import os
from typing import Dict, Any

class CTRPredictor:
    def __init__(self):
        self.model = None
        self._load_model()
    
    def _load_model(self):
        """Load pre-trained model or create a mock one"""
        model_path = 'models/ctr_model.pkl'
        
        if os.path.exists(model_path):
            try:
                with open(model_path, 'rb') as f:
                    self.model = pickle.load(f)
            except Exception as e:
                print(f"Failed to load model: {e}")
                self.model = None
        else:
            # No pre-trained model - will use heuristics
            self.model = None
    
    def predict(self, features: Dict[str, Any]) -> Dict[str, float]:
        """Predict CTR delta and confidence bounds"""
        if self.model:
            return self._predict_with_model(features)
        else:
            return self._predict_heuristic(features)
    
    def _predict_with_model(self, features: Dict[str, Any]) -> Dict[str, float]:
        """Predict using trained model (placeholder)"""
        # This would use a real sklearn model
        # For now, fall back to heuristic
        return self._predict_heuristic(features)
    
    def _predict_heuristic(self, features: Dict[str, Any]) -> Dict[str, float]:
        """Simple heuristic-based prediction"""
        # Extract features
        position = features.get('position', 5)
        title_length = features.get('title_length', 50)
        has_meta = features.get('has_meta_description', False)
        word_count = features.get('word_count', 500)
        internal_links = features.get('internal_links', 5)
        has_schema = features.get('has_schema', False)
        
        # Simple scoring model
        score = 0.0
        
        # Position is most important
        if position > 3:
            score += 0.5  # Big improvement potential
        elif position > 1:
            score += 0.2
        else:
            score += 0.05
        
        # Title optimization
        if title_length < 30 or title_length > 65:
            score += 0.1
        
        # Meta description
        if not has_meta:
            score += 0.15
        
        # Content quality signals
        if word_count < 300:
            score += 0.2
        elif word_count < 800:
            score += 0.1
        
        # Internal linking
        if internal_links < 3:
            score += 0.1
        
        # Schema markup
        if not has_schema:
            score += 0.15
        
        # CTR delta as percentage
        ctr_delta = min(score * 100, 50.0)  # Cap at 50% improvement
        
        # Confidence bounds (±20% of estimate)
        conf_low = max(0, ctr_delta * 0.8)
        conf_high = ctr_delta * 1.2
        
        return {
            'ctrDelta': round(ctr_delta, 2),
            'confLow': round(conf_low, 2),
            'confHigh': round(conf_high, 2)
        }

predictor = CTRPredictor()

