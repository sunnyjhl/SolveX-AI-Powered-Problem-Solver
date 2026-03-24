const express = require('express');
const { generateSolution, likeSolution } = require('../controllers/solutionController');

const router = express.Router();

router.post('/generate', generateSolution);
router.patch('/:id/like', likeSolution);

module.exports = router;

