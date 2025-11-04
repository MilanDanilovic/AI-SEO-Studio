export const TOOL_PROMPTS = {
  writeSchemaOrg: `Generate appropriate schema.org JSON-LD markup for the content.
Choose from: Article, BlogPosting, HowTo, FAQPage, Product, LocalBusiness, etc.
Include required properties and relevant optional properties.
Ensure all values are present in the content (no hallucination).`,

  internalLinkPlan: `Analyze the content and suggest internal linking opportunities.
For each suggestion, provide:
- Anchor text (naturally integrated)
- Target URL (if known from context)
- Placement location (section/paragraph reference)
- SEO value rationale`,

  expandSection: `Expand the given section outline into detailed, SEO-optimized content.
- Use natural keyword integration
- Include relevant entities and concepts
- Structure with proper headings
- Add semantic HTML where appropriate
- Aim for comprehensive coverage without fluff`,
};

