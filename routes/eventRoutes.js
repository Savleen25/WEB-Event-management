const express = require('express');
const router = express.Router();

const {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} = require('../controllers/eventController');

/**
 * Event Routes
 * Base URL: /api/events
 */

// Route: /api/events
// POST - Create a new event
// GET  - Retrieve all events
router
  .route('/')
  .post(createEvent)
  .get(getAllEvents);

// Route: /api/events/:id
// GET    - Retrieve a single event by ID
// PUT    - Update an existing event by ID
// DELETE - Delete an event by ID
router
  .route('/:id')
  .get(getEventById)
  .put(updateEvent)
  .delete(deleteEvent);

module.exports = router;
