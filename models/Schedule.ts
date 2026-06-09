import mongoose, { Schema, Document } from 'mongoose';

export interface ISchedule extends Document {
  title: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  startTime: string; // "HH:MM" format
  endTime: string;
  location: string;
  type: 'class' | 'lab' | 'study' | 'break' | 'other';
  color: string;
  userId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ScheduleSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    day: {
      type: String,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      required: true,
    },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    location: { type: String, default: '' },
    type: {
      type: String,
      enum: ['class', 'lab', 'study', 'break', 'other'],
      default: 'class',
    },
    color: { type: String, default: '#818cf8' },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
  },
  { timestamps: true }
);

ScheduleSchema.index({ userId: 1, day: 1 });

export default mongoose.models.Schedule || mongoose.model<ISchedule>('Schedule', ScheduleSchema);
