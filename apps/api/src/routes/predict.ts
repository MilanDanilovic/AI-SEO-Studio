import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { PredictRun, Project } from '../models';
import { AIOrchestrator } from '../services/aiOrchestrator';

const router = Router();

const PredictRequestSchema = z.object({
  url: z.string().url(),
  features: z.record(z.any()),
});

router.post('/:projectId/uplift', async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const body = PredictRequestSchema.parse(req.body);

    // Verify project exists
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Get prediction from AI
    const ai = new AIOrchestrator();
    const prediction = await ai.predict(body.features);

    // Save prediction run
    const predictRun = new PredictRun({
      projectId,
      url: body.url,
      features: body.features,
      prediction,
    });
    await predictRun.save();

    res.status(201).json({
      url: body.url,
      prediction,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: 'Validation error', details: error.errors });
    } else {
      console.error('Predict error:', error);
      res.status(500).json({ error: 'Failed to generate prediction' });
    }
  }
});

router.get('/:projectId', async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const runs = await PredictRun.find({ projectId }).sort({ createdAt: -1 });
    res.json(runs);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

