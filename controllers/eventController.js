const mongoose = require('mongoose');
const Event = require('../models/Event');

/**
 * Helper to check if MongoDB is connected
 */
const isDbConnected = () => mongoose.connection.readyState === 1;

/**
 * @desc    Create a new event
 * @route   POST /api/events
 * @access  Public
 */
const createEvent = async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({
        success: false,
        message: 'Database is not connected. Please verify your MongoDB Atlas connection string in .env',
      });
    }

    const { title, description, date, time, venue, category, organizer } = req.body;

    // Validate required fields manually for immediate clean response
    if (!title || !description || !date || !time || !venue || !category || !organizer) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: title, description, date, time, venue, category, organizer',
      });
    }

    const event = await Event.create({
      title,
      description,
      date,
      time,
      venue,
      category,
      organizer,
    });

    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      data: event,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        success: false,
        message: 'Validation Error',
        errors: messages,
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server Error: Unable to create event',
      error: error.message,
    });
  }
};

/**
 * @desc    Get all events
 * @route   GET /api/events
 * @access  Public
 */
const getAllEvents = async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({
        success: false,
        message: 'Database is not connected. Please verify your MongoDB Atlas connection string in .env',
      });
    }

    const events = await Event.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: events.length,
      data: events,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error: Unable to fetch events',
      error: error.message,
    });
  }
};

/**
 * @desc    Get a single event by ID
 * @route   GET /api/events/:id
 * @access  Public
 */
const getEventById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: `Invalid event ID format: '${id}'`,
      });
    }

    if (!isDbConnected()) {
      return res.status(503).json({
        success: false,
        message: 'Database is not connected. Please verify your MongoDB Atlas connection string in .env',
      });
    }

    const event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: `Event not found with ID: ${id}`,
      });
    }

    res.status(200).json({
      success: true,
      data: event,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error: Unable to fetch event',
      error: error.message,
    });
  }
};

/**
 * @desc    Update an event by ID
 * @route   PUT /api/events/:id
 * @access  Public
 */
const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: `Invalid event ID format: '${id}'`,
      });
    }

    if (!isDbConnected()) {
      return res.status(503).json({
        success: false,
        message: 'Database is not connected. Please verify your MongoDB Atlas connection string in .env',
      });
    }

    const updatedEvent = await Event.findByIdAndUpdate(id, req.body, {
      new: true, // Return modified document
      runValidators: true, // Run schema validators on update
    });

    if (!updatedEvent) {
      return res.status(404).json({
        success: false,
        message: `Event not found with ID: ${id}`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Event updated successfully',
      data: updatedEvent,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        success: false,
        message: 'Validation Error',
        errors: messages,
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server Error: Unable to update event',
      error: error.message,
    });
  }
};

/**
 * @desc    Delete an event by ID
 * @route   DELETE /api/events/:id
 * @access  Public
 */
const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: `Invalid event ID format: '${id}'`,
      });
    }

    if (!isDbConnected()) {
      return res.status(503).json({
        success: false,
        message: 'Database is not connected. Please verify your MongoDB Atlas connection string in .env',
      });
    }

    const deletedEvent = await Event.findByIdAndDelete(id);

    if (!deletedEvent) {
      return res.status(404).json({
        success: false,
        message: `Event not found with ID: ${id}`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Event deleted successfully',
      data: deletedEvent,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error: Unable to delete event',
      error: error.message,
    });
  }
};

module.exports = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
};
