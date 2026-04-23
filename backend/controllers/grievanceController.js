const Grievance = require('../models/Grievance');

// @desc    Submit a new grievance
// @route   POST /api/grievances
// @access  Private
const createGrievance = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({ message: 'Title, description, and category are required' });
    }

    const grievance = await Grievance.create({
      title,
      description,
      category,
      userId: req.user._id,
    });

    res.status(201).json({ message: 'Grievance submitted successfully', grievance });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join('. ') });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all grievances for logged-in user
// @route   GET /api/grievances
// @access  Private
const getAllGrievances = async (req, res) => {
  try {
    const grievances = await Grievance.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ count: grievances.length, grievances });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Search grievances by title
// @route   GET /api/grievances/search?title=xyz
// @access  Private
const searchGrievances = async (req, res) => {
  try {
    const { title } = req.query;

    if (!title) {
      return res.status(400).json({ message: 'Search query "title" is required' });
    }

    const grievances = await Grievance.find({
      userId: req.user._id,
      title: { $regex: title, $options: 'i' },
    }).sort({ createdAt: -1 });

    res.status(200).json({ count: grievances.length, grievances });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get a single grievance by ID
// @route   GET /api/grievances/:id
// @access  Private
const getGrievanceById = async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id);

    if (!grievance) {
      return res.status(404).json({ message: 'Grievance not found' });
    }

    // Check ownership
    if (grievance.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Forbidden: You do not have access to this grievance' });
    }

    res.status(200).json({ grievance });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid grievance ID' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update a grievance
// @route   PUT /api/grievances/:id
// @access  Private
const updateGrievance = async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id);

    if (!grievance) {
      return res.status(404).json({ message: 'Grievance not found' });
    }

    // Check ownership
    if (grievance.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Forbidden: You cannot update this grievance' });
    }

    const { title, description, category, status } = req.body;

    // Update only provided fields
    if (title !== undefined) grievance.title = title;
    if (description !== undefined) grievance.description = description;
    if (category !== undefined) grievance.category = category;
    if (status !== undefined) grievance.status = status;

    const updated = await grievance.save();

    res.status(200).json({ message: 'Grievance updated successfully', grievance: updated });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid grievance ID' });
    }
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join('. ') });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete a grievance
// @route   DELETE /api/grievances/:id
// @access  Private
const deleteGrievance = async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id);

    if (!grievance) {
      return res.status(404).json({ message: 'Grievance not found' });
    }

    // Check ownership
    if (grievance.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Forbidden: You cannot delete this grievance' });
    }

    await grievance.deleteOne();

    res.status(200).json({ message: 'Grievance deleted successfully' });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid grievance ID' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createGrievance,
  getAllGrievances,
  searchGrievances,
  getGrievanceById,
  updateGrievance,
  deleteGrievance,
};
