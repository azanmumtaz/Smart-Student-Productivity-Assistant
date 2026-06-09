import mongoose, { Schema, Document } from 'mongoose';

export interface ITask extends Document {
  title: string;
  type: 'assignment' | 'quiz' | 'exam' | 'hobby';
  deadline: Date;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
  userId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const TaskSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    type: { 
      type: String, 
      enum: ['assignment', 'quiz', 'exam', 'hobby'],
      required: true 
    },
    deadline: { type: Date, required: true },
    priority: { 
      type: String, 
      enum: ['High', 'Medium', 'Low'],
      required: true,
      default: 'Low'
    },
    completed: { type: Boolean, default: false },
    userId: { 
      type: Schema.Types.ObjectId, 
      ref: 'User', 
      required: true,
      index: true 
    }
  },
  { timestamps: true }
);

// Compound index for fast user-scoped queries
TaskSchema.index({ userId: 1, deadline: 1 });

// Prevent mongoose from compiling the model multiple times in Watch mode
export default mongoose.models.Task || mongoose.model<ITask>('Task', TaskSchema);
