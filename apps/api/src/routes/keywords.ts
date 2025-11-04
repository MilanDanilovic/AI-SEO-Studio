import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { Keyword, Cluster, Project } from '../models';
import { AIOrchestrator } from '../services/aiOrchestrator';

const router = Router();

const KeywordSchema = z.object({
  term: z.string(),
  volume: z.number().optional(),
  kd: z.number().optional(),
});

const IngestKeywordsSchema = z.object({
  keywords: z.array(KeywordSchema),
});

router.post('/:projectId/ingest', async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const body = IngestKeywordsSchema.parse(req.body);

    // Verify project exists
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Insert keywords (ignore duplicates)
    const keywords = body.keywords.map(kw => ({
      projectId,
      term: kw.term,
      volume: kw.volume,
      kd: kw.kd,
    }));

    const inserted = await Keyword.insertMany(keywords, { ordered: false })
      .catch(err => {
        // Ignore duplicate key errors
        if (err.code === 11000) {
          return [];
        }
        throw err;
      });

    res.status(201).json({
      message: 'Keywords ingested',
      count: Array.isArray(inserted) ? inserted.length : 0,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: 'Validation error', details: error.errors });
    } else {
      console.error('Ingest error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
});

router.post('/:projectId/cluster', async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;

    // Get all keywords for this project
    const keywords = await Keyword.find({ projectId });
    if (keywords.length === 0) {
      return res.status(400).json({ error: 'No keywords found for this project' });
    }

    const terms = keywords.map(k => k.term);
    
    // Call AI orchestrator to cluster
    const ai = new AIOrchestrator();
    const clusterResult = await ai.cluster(terms);

    // Delete existing clusters for this project
    await Cluster.deleteMany({ projectId });

    // Save new clusters
    const clusters = await Cluster.insertMany(
      clusterResult.clusters.map(c => ({
        projectId,
        label: c.label,
        keywords: c.items,
        representativeTerms: c.repTerms,
      }))
    );

    // Update keywords with cluster IDs
    for (const cluster of clusters) {
      await Keyword.updateMany(
        { projectId, term: { $in: cluster.keywords } },
        { $set: { clusterId: cluster._id.toString() } }
      );
    }

    res.json({
      message: 'Clustering complete',
      clusters: clusters.length,
      data: clusters,
    });
  } catch (error) {
    console.error('Clustering error:', error);
    res.status(500).json({ error: 'Clustering failed' });
  }
});

router.get('/:projectId', async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const keywords = await Keyword.find({ projectId });
    res.json(keywords);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

