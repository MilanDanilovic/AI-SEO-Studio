import { AuditService } from '../services/auditService';

describe('AuditService', () => {
  let service: AuditService;

  beforeEach(() => {
    service = new AuditService();
  });

  describe('extractEntities', () => {
    it('should extract most frequent words as entities', () => {
      const text = 'seo seo optimization optimization content seo analysis';
      const entities = (service as any).extractEntities(text);

      expect(entities).toBeInstanceOf(Array);
      expect(entities.length).toBeGreaterThan(0);
      expect(entities).toContain('seo');
    });

    it('should handle empty text', () => {
      const entities = (service as any).extractEntities('');
      expect(entities).toBeInstanceOf(Array);
    });
  });

  describe('auditPage', () => {
    it('should handle invalid URLs gracefully', async () => {
      await expect(service.auditPage('not-a-url')).rejects.toThrow();
    });
  });
});

