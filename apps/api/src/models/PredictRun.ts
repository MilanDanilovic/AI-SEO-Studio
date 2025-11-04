import mongoose, { Schema, Document } from 'mongoose';

export interface IPredictRun extends Document {
  projectId: mongoose.Types.ObjectId;
  url: string;
  features: Record<string, any>;
  prediction: Record<string, any>;
  createdAt: Date;
}

const PredictRunSchema = new Schema<IPredictRun>({
  projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  url: { type: String, required: true },
  features: { type: Schema.Types.Mixed, required: true },
  prediction: { type: Schema.Types.Mixed, required: true },
  createdAt: { type: Date, default: Date.now },
});

export const PredictRun = mongoose.model<IPredictRun>('PredictRun', PredictRunSchema);

