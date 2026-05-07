import mongoose, { Document, Schema } from 'mongoose';

export interface ITask extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  dueDate?: Date;
  isCompleted: boolean;
  priority: 'low' | 'medium' | 'high';
  deletedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const TaskSchema = new Schema<ITask>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, trim: true, maxlength: 1000 },
    dueDate: { type: Date },
    isCompleted: { type: Boolean, default: false },
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

TaskSchema.index({ userId: 1, deletedAt: 1 });

export const TaskModel = mongoose.model<ITask>('Task', TaskSchema);
