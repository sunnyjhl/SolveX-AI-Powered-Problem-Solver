const Problem = require('../models/Problem');

// @desc    Get all problems (paginated/search)
const getProblems = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', category } = req.query;
    const query = {};
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    if (category) query.category = category;

    const problems = await Problem.find(query)
      .populate('user', 'name')
      .populate('favorites', 'name')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Problem.countDocuments(query);

    res.json({
      problems,
      pagination: {
        current: page,
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Create new problem
const createProblem = async (req, res) => {
  try {
    const { title, description, category, tags, difficulty } = req.body;
    const problem = await Problem.create({
      title,
      description,
      category,
      tags: tags || [],
      difficulty: difficulty || 'medium',
      user: req.user.id
    });

    const populatedProblem = await Problem.findById(problem._id)
      .populate('user', 'name');

    res.status(201).json(populatedProblem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Get user history
const getHistory = async (req, res) => {
  try {
    const problems = await Problem.find({ user: req.user.id })
      .populate('favorites', 'name')
      .sort({ createdAt: -1 });

    res.json(problems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Toggle favorite problem
const toggleFavorite = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);
    if (!problem) return res.status(404).json({ error: 'Problem not found' });

    const userId = req.user.id.toString();
    const isFavorited = problem.favorites.some(fav => fav.toString() === userId);

    if (isFavorited) {
      problem.favorites.pull(userId);
    } else {
      problem.favorites.push(userId);
    }

    await problem.save();
    const populated = await Problem.findById(req.params.id).populate('favorites', 'name');
    res.json(populated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getProblems, createProblem, getHistory, toggleFavorite };

