import mongoose, { Schema, Document } from 'mongoose';

export interface IDraft extends Document {
  projectId: mongoose.Types.ObjectId;
  targetUrl: string;
  draft: Record<string, any>;
  schemaJsonLd: Record<string, any>;
  sources?: string[];
  createdAt: Date;
}

const DraftSchema = new Schema<IDraft>({
  projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  targetUrl: { type: String, required: true },
  draft: { type: Schema.Types.Mixed, required: true },
  schemaJsonLd: { type: Schema.Types.Mixed, required: true },
  sources: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
});

export const Draft = mongoose.model<IDraft>('Draft', DraftSchema);

