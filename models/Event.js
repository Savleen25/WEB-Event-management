const mongoose = require('mongoose');

/**
 * Event Schema Definition
 */
const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide an event title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide an event description'],
      trim: true,
    },
    date: {
      type: Date,
      required: [true, 'Please provide an event date'],
    },
    time: {
      type: String,
      required: [true, 'Please provide an event time (e.g. 10:00 AM)'],
      trim: true,
    },
    venue: {
      type: String,
      required: [true, 'Please provide an event venue'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Please provide an event category (e.g. Workshop, Music, Tech)'],
      trim: true,
    },
    organizer: {
      type: String,
      required: [true, 'Please provide the organizer name'],
      trim: true,
    },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt
  }
);

module.exports = mongoose.model('Event', eventSchema);
