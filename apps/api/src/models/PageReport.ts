import mongoose, { Schema, Document } from 'mongoose';

export interface IPageReport extends Document {
  projectId: mongoose.Types.ObjectId;
  url: string;
  audit: Record<string, any>;
  fixes?: Record<string, any>;
  createdAt: Date;
}

const PageReportSchema = new Schema<IPageReport>({
  projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  url: { type: String, required: true },
  audit: { type: Schema.Types.Mixed, required: true },
  fixes: { type: Schema.Types.Mixed },
  createdAt: { type: Date, default: Date.now },
});

export const PageReport = mongoose.model<IPageReport>('PageReport', PageReportSchema);

