import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [100, 'Title must not exceed 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description must not exceed 1000 characters'],
      default: '',
    },
    admin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Admin is required'],
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    status: {
      type: String,
      enum: ['active', 'on-hold', 'completed', 'cancelled'],
      default: 'active',
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'medium',
    },
    dueDate: {
      type: Date,
      default: null,
    },
    archived: {
      type: Boolean,
      default: false,
    },
    color: {
      type: String,
      default: '#0ea5e9',
    },
    tags: [String],
  },
  {
    timestamps: true,
  }
);

// Indexes
projectSchema.index({ admin: 1 });
projectSchema.index({ members: 1 });
projectSchema.index({ createdAt: -1 });
projectSchema.index({ archived: 1 });

// Populate admin and members by default
projectSchema.pre(/^find/, function () {
  if (this.getOptions()._recursed) return;
  this.populate({ path: 'admin', select: 'name email avatar role' })
    .populate({ path: 'members', select: 'name email avatar role' });
});

const Project = mongoose.model('Project', projectSchema);

export default Project;
