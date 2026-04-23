const express = require('express');
const router = express.Router();
const {
  createGrievance,
  getAllGrievances,
  searchGrievances,
  getGrievanceById,
  updateGrievance,
  deleteGrievance,
} = require('../controllers/grievanceController');
const { protect } = require('../middleware/authMiddleware');

// All routes are protected
router.use(protect);

// GET /api/grievances/search?title=xyz  → MUST be before /:id
router.get('/search', searchGrievances);

// POST /api/grievances
router.post('/', createGrievance);

// GET /api/grievances
router.get('/', getAllGrievances);

// GET /api/grievances/:id
router.get('/:id', getGrievanceById);

// PUT /api/grievances/:id
router.put('/:id', updateGrievance);

// DELETE /api/grievances/:id
router.delete('/:id', deleteGrievance);

module.exports = router;
