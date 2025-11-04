import axios from 'axios';
import * as cheerio from 'cheerio';
import { AuditData } from '@ai-seo/shared';

export class AuditService {
  async auditPage(url: string): Promise<AuditData> {
    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; AI-SEO-Bot/1.0)',
        },
        timeout: 10000,
      });

      const $ = cheerio.load(response.data);
      
      // Extract basic SEO elements
      const title = $('title').text();
      const h1 = $('h1').first().text();
      const h2Tags = $('h2')
        .map((_, el) => $(el).text())
        .get();
      
      // Count words (approximate)
      const bodyText = $('body').text();
      const wordCount = bodyText.split(/\s+/).filter(w => w.length > 0).length;
      
      // Count links
      const internalLinks = $('a[href^="/"], a[href^="' + url + '"]').length;
      const externalLinks = $('a[href^="http"]').not('[href^="' + url + '"]').length;
      
      // Simple entity extraction (basic keyword extraction)
      const entities = this.extractEntities(bodyText);
      
      // Check for JSON-LD
      const jsonLdScripts = $('script[type="application/ld+json"]');
      const hasJsonLd = jsonLdScripts.length > 0;
      const existingSchemas = jsonLdScripts
        .map((_, el) => {
          try {
            const content = $(el).html();
            if (content) {
              const json = JSON.parse(content);
              return json['@type'] || 'Unknown';
            }
          } catch (e) {
            return null;
          }
          return null;
        })
        .get()
        .filter(Boolean) as string[];

      return {
        url,
        title,
        h1,
        h2Tags,
        wordCount,
        internalLinks,
        externalLinks,
        entities,
        hasJsonLd,
        existingSchemas,
      };
    } catch (error) {
      console.error('Audit error:', error);
      throw new Error(`Failed to audit page: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private extractEntities(text: string): string[] {
    // Simple TF-IDF-like approach: extract common multi-word phrases
    const words = text.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
    const freq: Record<string, number> = {};
    
    words.forEach(word => {
      freq[word] = (freq[word] || 0) + 1;
    });
    
    // Return top 10 most frequent words as entities
    return Object.entries(freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([word]) => word);
  }
}

