const mongoose = require('mongoose');

const grievanceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ['Academic', 'Hostel', 'Transport', 'Other'],
        message: 'Category must be Academic, Hostel, Transport, or Other',
      },
    },
    status: {
      type: String,
      enum: {
        values: ['Pending', 'Resolved'],
        message: 'Status must be Pending or Resolved',
      },
      default: 'Pending',
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
  },
  { timestamps: true }
);

// Index for search
grievanceSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Grievance', grievanceSchema);
