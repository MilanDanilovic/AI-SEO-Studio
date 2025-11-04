import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { Project } from '../models';

const router = Router();

const CreateProjectSchema = z.object({
  name: z.string().min(1),
  domain: z.string().url(),
});

router.post('/', async (req: Request, res: Response) => {
  try {
    const body = CreateProjectSchema.parse(req.body);
    
    const project = new Project({
      name: body.name,
      domain: body.domain,
    });
    
    await project.save();
    res.status(201).json(project);
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: 'Validation error', details: error.errors });
    } else {
      res.status(500).json({ error: 'Internal server error' });
    }
  }
});

router.get('/', async (req: Request, res: Response) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

