import json
from typing import Dict, Any, List
from openai import OpenAI
from config import config

class LLMProvider:
    def __init__(self):
        self.client = OpenAI(api_key=config.OPENAI_API_KEY) if config.OPENAI_API_KEY else None
        
    def is_available(self) -> bool:
        return self.client is not None
    
    def generate(self, system_prompt: str, user_prompt: str, model: str = None) -> str:
        """Generate text using LLM"""
        if not self.is_available():
            # Echo mode for testing without API key
            return self._echo_mode(user_prompt)
        
        model = model or config.MODEL_DRAFT
        
        try:
            response = self.client.chat.completions.create(
                model=model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                temperature=0.7,
                max_tokens=2000
            )
            return response.choices[0].message.content or ""
        except Exception as e:
            print(f"LLM error: {e}")
            return self._echo_mode(user_prompt)
    
    def _echo_mode(self, prompt: str) -> str:
        """Fallback mode when no API key available - returns structured mock data"""
        return json.dumps({
            "mode": "echo",
            "received": prompt[:100],
            "note": "No API key configured - using mock data"
        })

# Prompt builders
class PromptBuilder:
    @staticmethod
    def build_fixes_prompt(audit: Dict[str, Any]) -> str:
        return f"""Analyze this SEO audit and provide specific fix recommendations:

URL: {audit.get('url')}
Title: {audit.get('title', 'Missing')}
H1: {audit.get('h1', 'Missing')}
H2 Count: {len(audit.get('h2Tags', []))}
Word Count: {audit.get('wordCount', 0)}
Internal Links: {audit.get('internalLinks', 0)}
External Links: {audit.get('externalLinks', 0)}
Has JSON-LD: {audit.get('hasJsonLd', False)}

Provide 3-5 specific, actionable SEO fixes in JSON format with:
- type (title, meta, h1, section, schema, internalLink)
- before (current value if applicable)
- after (recommended value)
- rationale (why this fix matters)

Return ONLY valid JSON array of fixes."""

    @staticmethod
    def build_draft_prompt(target_url: str, outline: List[str] = None, brand_tone: str = None) -> str:
        outline_text = "\n".join(outline) if outline else "Create a comprehensive outline"
        tone = brand_tone or "professional and approachable"
        
        return f"""Create SEO-optimized content for: {target_url}

Brand Tone: {tone}

Outline:
{outline_text}

Generate:
1. SEO title (55-60 chars)
2. Meta description (150-160 chars)
3. H1 heading
4. Detailed outline with H2 sections and bullet points
5. Full HTML body content (800-1200 words)
6. Schema.org Article JSON-LD

Return as JSON with keys: title, metaDescription, h1, outline (array of {{h2, bullets}}), bodyHtml, schemaJsonLd"""

llm_provider = LLMProvider()

