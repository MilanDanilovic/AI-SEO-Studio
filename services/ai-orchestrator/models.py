from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional

class EmbedRequest(BaseModel):
    texts: List[str]

class EmbedResponse(BaseModel):
    vectors: List[List[float]]

class ClusterRequest(BaseModel):
    keywords: List[str]

class ClusterItem(BaseModel):
    id: str
    label: str
    items: List[str]
    repTerms: List[str] = Field(alias='repTerms')

class ClusterResponse(BaseModel):
    clusters: List[ClusterItem]

class AuditData(BaseModel):
    url: str
    title: Optional[str] = None
    h1: Optional[str] = None
    h2Tags: List[str] = []
    wordCount: int = 0
    internalLinks: int = 0
    externalLinks: int = 0
    entities: List[str] = []
    hasJsonLd: bool = False
    existingSchemas: List[str] = []

class FixProposal(BaseModel):
    type: str
    before: Optional[str] = None
    after: str
    rationale: str

class FixesRequest(BaseModel):
    audit: AuditData

class FixesResponse(BaseModel):
    fixes: List[FixProposal]

class OutlineItem(BaseModel):
    h2: str
    bullets: List[str]

class ContentDraft(BaseModel):
    title: str
    metaDescription: str
    h1: str
    outline: List[OutlineItem]
    bodyHtml: str
    schemaJsonLd: Dict[str, Any]

class DraftRequest(BaseModel):
    targetUrl: str
    outline: Optional[List[str]] = None
    brandTone: Optional[str] = None
    geoRules: Optional[str] = None

class PredictRequest(BaseModel):
    features: Dict[str, Any]

class PredictResponse(BaseModel):
    ctrDelta: float
    confLow: float
    confHigh: float

