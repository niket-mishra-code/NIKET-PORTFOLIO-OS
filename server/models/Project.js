import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
    },
    type: {
      type: String,
      trim: true,
      default: 'Full-Stack Project',
    },
    techStack: {
      type: [String],
      default: [],
      set: (items) =>
        Array.isArray(items)
          ? items.map((s) => String(s).trim()).filter(Boolean)
          : [],
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
    },
    github: {
      type: String,
      trim: true,
      default: '',
    },
    liveUrl: {
      type: String,
      trim: true,
      default: '',
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
