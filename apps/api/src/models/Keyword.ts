import mongoose, { Schema, Document } from 'mongoose';

export interface IKeyword extends Document {
  projectId: mongoose.Types.ObjectId;
  term: string;
  volume?: number;
  kd?: number;
  clusterId?: string;
  intent?: string;
  createdAt: Date;
}

const KeywordSchema = new Schema<IKeyword>({
  projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  term: { type: String, required: true },
  volume: { type: Number },
  kd: { type: Number },
  clusterId: { type: String },
  intent: { type: String },
  createdAt: { type: Date, default: Date.now },
});

KeywordSchema.index({ projectId: 1, term: 1 }, { unique: true });

export const Keyword = mongoose.model<IKeyword>('Keyword', KeywordSchema);

