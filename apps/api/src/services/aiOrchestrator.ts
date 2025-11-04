import axios, { AxiosInstance } from 'axios';
import { env } from '../config/env';
import {
  ClustersResponse,
  ClustersResponseSchema,
  ContentDraft,
  ContentDraftSchema,
  FixProposals,
  FixProposalsSchema,
  Prediction,
  PredictSchema,
  AuditData,
} from '@ai-seo/shared';

export class AIOrchestrator {
  private client: AxiosInstance;

  constructor(baseUrl: string = env.aiOrchUrl) {
    this.client = axios.create({
      baseURL: baseUrl,
      timeout: 60000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  async embed(texts: string[]): Promise<number[][]> {
    const response = await this.client.post('/embed', { texts });
    return response.data.vectors;
  }

  async cluster(keywords: string[]): Promise<ClustersResponse> {
    const response = await this.client.post('/cluster', { keywords });
    return ClustersResponseSchema.parse(response.data);
  }

  async generateFixes(audit: AuditData): Promise<FixProposals> {
    const response = await this.client.post('/fixes', { audit });
    return FixProposalsSchema.parse(response.data);
  }

  async generateDraft(payload: {
    targetUrl: string;
    outline?: string[];
    brandTone?: string;
    geoRules?: string;
  }): Promise<ContentDraft> {
    const response = await this.client.post('/draft', payload);
    return ContentDraftSchema.parse(response.data);
  }

  async predict(features: Record<string, any>): Promise<Prediction> {
    const response = await this.client.post('/predict', { features });
    return PredictSchema.parse(response.data);
  }

  async healthCheck(): Promise<boolean> {
    try {
      const response = await this.client.get('/health');
      return response.status === 200;
    } catch {
      return false;
    }
  }
}

