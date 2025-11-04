import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { PageReport, Project } from '../models';
import { AuditService } from '../services/auditService';
import { AIOrchestrator } from '../services/aiOrchestrator';

const router = Router();

const AnalyzePageSchema = z.object({
  url: z.string().url(),
});

router.post('/:projectId/analyze', async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const body = AnalyzePageSchema.parse(req.body);

    // Verify project exists
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Audit the page
    const auditService = new AuditService();
    const audit = await auditService.auditPage(body.url);

    // Save report
    const report = new PageReport({
      projectId,
      url: body.url,
      audit,
    });
    await report.save();

    res.status(201).json(report);
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: 'Validation error', details: error.errors });
    } else {
      console.error('Analyze error:', error);
      res.status(500).json({ error: 'Failed to analyze page' });
    }
  }
});

router.post('/:projectId/fixes', async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const body = AnalyzePageSchema.parse(req.body);

    // Find existing report or create new audit
    let report = await PageReport.findOne({ projectId, url: body.url });
    
    if (!report) {
      const auditService = new AuditService();
      const audit = await auditService.auditPage(body.url);
      report = new PageReport({
        projectId,
        url: body.url,
        audit,
      });
    }

    // Generate fixes via AI
    const ai = new AIOrchestrator();
    const fixes = await ai.generateFixes(report.audit);

    // Update report with fixes
    report.fixes = fixes;
    await report.save();

    res.json({
      url: body.url,
      audit: report.audit,
      fixes: fixes.fixes,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: 'Validation error', details: error.errors });
    } else {
      console.error('Fixes error:', error);
      res.status(500).json({ error: 'Failed to generate fixes' });
    }
  }
});

router.get('/:projectId', async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const reports = await PageReport.find({ projectId }).sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

