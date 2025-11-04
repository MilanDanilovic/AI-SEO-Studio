import request from 'supertest';
import express from 'express';
import projectsRouter from '../routes/projects';
import { Project } from '../models';

// Mock mongoose model
jest.mock('../models', () => ({
  Project: {
    findOneAndUpdate: jest.fn(),
    find: jest.fn(),
    findById: jest.fn(),
  },
}));

const app = express();
app.use(express.json());
app.use('/api/projects', projectsRouter);

describe('Projects API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /api/projects', () => {
    it('should create a new project', async () => {
      const mockProject = {
        _id: 'test-id',
        name: 'Test Project',
        domain: 'https://example.com',
        createdAt: new Date(),
      };

      (Project.prototype.save as jest.Mock) = jest.fn().mockResolvedValue(mockProject);

      const response = await request(app)
        .post('/api/projects')
        .send({
          name: 'Test Project',
          domain: 'https://example.com',
        });

      expect(response.status).toBe(201);
    });

    it('should validate required fields', async () => {
      const response = await request(app)
        .post('/api/projects')
        .send({
          name: 'Test Project',
        });

      expect(response.status).toBe(400);
    });
  });

  describe('GET /api/projects', () => {
    it('should return list of projects', async () => {
      const mockProjects = [
        { _id: '1', name: 'Project 1', domain: 'https://example1.com' },
        { _id: '2', name: 'Project 2', domain: 'https://example2.com' },
      ];

      (Project.find as jest.Mock).mockReturnValue({
        sort: jest.fn().mockResolvedValue(mockProjects),
      });

      const response = await request(app).get('/api/projects');

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockProjects);
    });
  });
});

