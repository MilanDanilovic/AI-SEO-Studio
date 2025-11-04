from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import json
from models import (
    EmbedRequest, EmbedResponse,
    ClusterRequest, ClusterResponse,
    FixesRequest, FixesResponse, FixProposal,
    DraftRequest, ContentDraft, OutlineItem,
    PredictRequest, PredictResponse
)
from vectors import embeddings_provider
from clustering import cluster_keywords
from llm import llm_provider, PromptBuilder
from predict import predictor

app = FastAPI(title="AI SEO Orchestrator", version="1.0.0")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health():
    return {
        "status": "ok",
        "service": "ai-orchestrator",
        "llm_available": llm_provider.is_available(),
        "embeddings_available": embeddings_provider.is_available()
    }

@app.post("/embed", response_model=EmbedResponse)
async def embed(request: EmbedRequest):
    """Generate embeddings for texts"""
    try:
        vectors = embeddings_provider.embed(request.texts)
        return EmbedResponse(vectors=vectors)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/cluster", response_model=ClusterResponse)
async def cluster(request: ClusterRequest):
    """Cluster keywords semantically"""
    try:
        # Get embeddings
        vectors = embeddings_provider.embed(request.keywords)
        
        # Cluster
        clusters = cluster_keywords(request.keywords, vectors)
        
        return ClusterResponse(clusters=clusters)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/fixes", response_model=FixesResponse)
async def generate_fixes(request: FixesRequest):
    """Generate SEO fix proposals from audit"""
    try:
        audit_dict = request.audit.model_dump()
        
        if llm_provider.is_available():
            # Use LLM to generate fixes
            prompt = PromptBuilder.build_fixes_prompt(audit_dict)
            system_prompt = "You are an expert SEO consultant. Provide specific, actionable recommendations."
            
            response = llm_provider.generate(system_prompt, prompt)
            
            # Parse JSON response
            try:
                fixes_data = json.loads(response)
                fixes = [FixProposal(**fix) for fix in fixes_data]
            except json.JSONDecodeError:
                # Fallback to mock fixes
                fixes = _generate_mock_fixes(audit_dict)
        else:
            # Generate mock fixes when no LLM available
            fixes = _generate_mock_fixes(audit_dict)
        
        return FixesResponse(fixes=fixes)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/draft", response_model=ContentDraft)
async def generate_draft(request: DraftRequest):
    """Generate content draft with schema.org markup"""
    try:
        if llm_provider.is_available():
            # Use LLM to generate draft
            prompt = PromptBuilder.build_draft_prompt(
                request.targetUrl,
                request.outline,
                request.brandTone
            )
            system_prompt = """You are an expert SEO content writer. Create high-quality, 
            engaging content that follows E-E-A-T principles. Return valid JSON only."""
            
            response = llm_provider.generate(system_prompt, prompt)
            
            try:
                draft_data = json.loads(response)
                draft = ContentDraft(**draft_data)
            except json.JSONDecodeError:
                # Fallback to mock draft
                draft = _generate_mock_draft(request.targetUrl)
        else:
            # Generate mock draft when no LLM available
            draft = _generate_mock_draft(request.targetUrl)
        
        return draft
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/predict", response_model=PredictResponse)
async def predict_uplift(request: PredictRequest):
    """Predict CTR uplift and traffic changes"""
    try:
        prediction = predictor.predict(request.features)
        return PredictResponse(**prediction)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Helper functions for mock data
def _generate_mock_fixes(audit: dict) -> list[FixProposal]:
    """Generate deterministic mock fixes based on audit"""
    fixes = []
    
    if not audit.get('title') or len(audit.get('title', '')) < 30:
        fixes.append(FixProposal(
            type='title',
            before=audit.get('title', 'None'),
            after=f"Optimized Title for {audit.get('url', 'Page')} | Brand Name",
            rationale="Title should be 50-60 characters and include primary keyword"
        ))
    
    if not audit.get('h1'):
        fixes.append(FixProposal(
            type='h1',
            after="Compelling H1 Heading with Primary Keyword",
            rationale="Every page needs a clear, keyword-rich H1 heading"
        ))
    
    if audit.get('wordCount', 0) < 500:
        fixes.append(FixProposal(
            type='section',
            after="Add 500+ words of comprehensive, valuable content",
            rationale="Longer content tends to rank better. Aim for 1000+ words on key pages"
        ))
    
    if not audit.get('hasJsonLd'):
        fixes.append(FixProposal(
            type='schema',
            after="Add Article or WebPage schema.org JSON-LD markup",
            rationale="Schema markup helps search engines understand your content better"
        ))
    
    if audit.get('internalLinks', 0) < 3:
        fixes.append(FixProposal(
            type='internalLink',
            after="Add 3-5 contextual internal links to related pages",
            rationale="Internal linking improves site structure and distributes page authority"
        ))
    
    return fixes[:5]  # Return top 5 fixes

def _generate_mock_draft(target_url: str) -> ContentDraft:
    """Generate deterministic mock draft"""
    return ContentDraft(
        title="SEO-Optimized Guide: Complete Resource for Your Topic",
        metaDescription="Discover expert insights and actionable strategies in this comprehensive guide. Learn best practices, tips, and techniques to achieve your goals.",
        h1="Your Complete Guide to [Topic]",
        outline=[
            OutlineItem(
                h2="Understanding the Fundamentals",
                bullets=[
                    "Key concepts and terminology",
                    "Why this matters for your business",
                    "Common misconceptions debunked"
                ]
            ),
            OutlineItem(
                h2="Best Practices and Strategies",
                bullets=[
                    "Proven techniques that work",
                    "Step-by-step implementation guide",
                    "Tools and resources you'll need"
                ]
            ),
            OutlineItem(
                h2="Advanced Tips and Optimization",
                bullets=[
                    "Taking your results to the next level",
                    "Measuring and tracking success",
                    "Common pitfalls to avoid"
                ]
            )
        ],
        bodyHtml="""
        <article>
            <p>This comprehensive guide covers everything you need to know about optimizing your approach and achieving measurable results.</p>
            
            <h2>Understanding the Fundamentals</h2>
            <p>Before diving into advanced techniques, it's crucial to understand the core principles that drive success in this area.</p>
            
            <h2>Best Practices and Strategies</h2>
            <p>Here are the proven strategies that consistently deliver results for businesses of all sizes.</p>
            
            <h2>Advanced Tips and Optimization</h2>
            <p>Take your implementation to the next level with these advanced optimization techniques.</p>
        </article>
        """,
        schemaJsonLd={
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "SEO-Optimized Guide: Complete Resource for Your Topic",
            "description": "Discover expert insights and actionable strategies in this comprehensive guide.",
            "author": {
                "@type": "Organization",
                "name": "AI SEO Studio"
            },
            "publisher": {
                "@type": "Organization",
                "name": "AI SEO Studio"
            },
            "datePublished": "2024-01-01",
            "dateModified": "2024-01-01"
        }
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5055)

