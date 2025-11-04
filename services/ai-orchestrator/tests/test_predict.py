import pytest
from predict import CTRPredictor

def test_ctr_predictor_heuristic():
    """Test CTR prediction with heuristic model"""
    predictor = CTRPredictor()
    
    features = {
        "position": 5,
        "title_length": 50,
        "has_meta_description": True,
        "word_count": 800,
        "internal_links": 5,
        "has_schema": True
    }
    
    prediction = predictor.predict(features)
    
    assert "ctrDelta" in prediction
    assert "confLow" in prediction
    assert "confHigh" in prediction
    
    # Validate reasonable values
    assert 0 <= prediction["ctrDelta"] <= 100
    assert prediction["confLow"] <= prediction["ctrDelta"]
    assert prediction["confHigh"] >= prediction["ctrDelta"]

def test_ctr_predictor_poor_page():
    """Test prediction for poorly optimized page"""
    predictor = CTRPredictor()
    
    features = {
        "position": 10,
        "title_length": 100,
        "has_meta_description": False,
        "word_count": 200,
        "internal_links": 0,
        "has_schema": False
    }
    
    prediction = predictor.predict(features)
    
    # Should predict significant improvement potential
    assert prediction["ctrDelta"] > 10

def test_ctr_predictor_good_page():
    """Test prediction for well-optimized page"""
    predictor = CTRPredictor()
    
    features = {
        "position": 1,
        "title_length": 55,
        "has_meta_description": True,
        "word_count": 1500,
        "internal_links": 10,
        "has_schema": True
    }
    
    prediction = predictor.predict(features)
    
    # Should predict modest improvement for already optimized page
    assert prediction["ctrDelta"] < 20

