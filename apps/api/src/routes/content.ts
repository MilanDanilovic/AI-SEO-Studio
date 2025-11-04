import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { Draft, Project } from '../models';
import { AIOrchestrator } from '../services/aiOrchestrator';

const router = Router();

const DraftRequestSchema = z.object({
  targetUrl: z.string().url(),
  outline: z.array(z.string()).optional(),
  brandTone: z.string().optional(),
  geoRules: z.string().optional(),
});

router.post('/:projectId/draft', async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const body = DraftRequestSchema.parse(req.body);

    // Verify project exists
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Generate draft via AI
    const ai = new AIOrchestrator();
    const draftContent = await ai.generateDraft({
      targetUrl: body.targetUrl,
      outline: body.outline,
      brandTone: body.brandTone,
      geoRules: body.geoRules,
    });

    // Save draft
    const draft = new Draft({
      projectId,
      targetUrl: body.targetUrl,
      draft: draftContent,
      schemaJsonLd: draftContent.schemaJsonLd,
    });
    await draft.save();

    res.status(201).json(draft);
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: 'Validation error', details: error.errors });
    } else {
      console.error('Draft error:', error);
      res.status(500).json({ error: 'Failed to generate draft' });
    }
  }
});

router.get('/:projectId', async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const drafts = await Draft.find({ projectId }).sort({ createdAt: -1 });
    res.json(drafts);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

