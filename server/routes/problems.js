const express = require('express');
const { getProblems, createProblem, getHistory, toggleFavorite } = require('../controllers/problemController');

const router = express.Router();

router.get('/', getProblems);
router.post('/', createProblem);
router.get('/history', getHistory);
router.patch('/:id/favorite', toggleFavorite);

module.exports = router;

