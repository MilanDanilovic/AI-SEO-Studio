import mongoose, { Schema, Document } from 'mongoose';

export interface ICluster extends Document {
  projectId: mongoose.Types.ObjectId;
  label: string;
  keywords: string[];
  representativeTerms: string[];
  urlMapping?: string;
  createdAt: Date;
}

const ClusterSchema = new Schema<ICluster>({
  projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  label: { type: String, required: true },
  keywords: [{ type: String }],
  representativeTerms: [{ type: String }],
  urlMapping: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export const Cluster = mongoose.model<ICluster>('Cluster', ClusterSchema);

