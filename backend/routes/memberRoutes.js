const express = require('express');
const {
  createMember,
  getMembers,
  getMemberById,
  updateMember,
  deleteMember,
} = require('../controllers/memberController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All member routes are protected
router.use(protect);

// Routes
router.post('/', createMember);
router.get('/', getMembers);
router.get('/:id', getMemberById);
router.put('/:id', updateMember);
router.delete('/:id', deleteMember);

module.exports = router;
