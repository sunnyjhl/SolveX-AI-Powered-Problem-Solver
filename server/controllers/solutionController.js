const Solution = require('../models/Solution');
const Problem = require('../models/Problem');
const OpenAI = process.env.OPENAI_API_KEY ? require('openai') : null;

// Keyword-based fallback logic
const keywordSolutions = {
  coding: {
    content: 'AI Detected: Coding Problem',
    steps: [
      { step: 1, description: 'Identify the problem type (algorithm, data structure, etc.)' },
      { step: 2, description: 'Research similar problems on LeetCode/HackerRank' },
      { step: 3, description: 'Write pseudocode first' },
      { step: 4, description: 'Implement solution in your preferred language' },
      { step: 5, description: 'Test with edge cases' },
      { step: 6, description: 'Optimize time/space complexity' }
    ],
    suggestions: ['Practice daily', 'Join coding communities', 'Review Big O notation']
  },
  career: {
    content: 'AI Detected: Career Guidance',
    steps: [
      { step: 1, description: 'Update your resume/LinkedIn' },
      { step: 2, description: 'Identify target companies/roles' },
      { step: 3, description: 'Practice interview questions' },
      { step: 4, description: 'Network on LinkedIn/Twitter' },
      { step: 5, description: 'Apply to 5-10 jobs daily' }
    ],
    suggestions: ['Take mock interviews', 'Build personal projects', 'Get certifications']
  },
  'study': {
    content: 'AI Detected: Study Help',
    steps: [
      { step: 1, description: 'Break down the topic into sub-topics' },
      { step: 2, description: 'Use Feynman technique to explain' },
      { step: 3, description: 'Practice with past papers/quizzes' },
      { step: 4, description: 'Create mind maps/summary notes' },
      { step: 5, description: 'Teach someone else' }
    ],
    suggestions: ['Pomodoro technique (25/5)', 'Active recall', 'Spaced repetition']
  },
  'daily-life': {
    content: 'AI Detected: Daily Life Problem',
    steps: [
      { step: 1, description: 'Define the problem clearly' },
      { step: 2, description: 'List possible options' },
      { step: 3, description: 'Weigh pros/cons' },
      { step: 4, description: 'Take action on best option' },
      { step: 5, description: 'Review results and adjust' }
    ],
    suggestions: ['Journal your thoughts', 'Talk to trusted friend', 'Take break and revisit']
  }
};

// @desc    Generate AI solution for problem
const generateSolution = async (req, res) => {
  try {
    const { problemId, description } = req.body;

    // Get or create problem
    let problem = await Problem.findById(problemId).populate('user');
    if (!problem) {
      problem = await Problem.create({
        title: req.body.title || 'Untitled Problem',
        description,
        user: req.user.id
      });
    }

    // Determine category or detect keywords
    let category = problem.category;
    if (!category || category === 'other') {
      const lowerDesc = description.toLowerCase();
      if (lowerDesc.includes('code') || lowerDesc.includes('algorithm')) category = 'coding';
      else if (lowerDesc.includes('job') || lowerDesc.includes('career') || lowerDesc.includes('interview')) category = 'career';
      else if (lowerDesc.includes('study') || lowerDesc.includes('exam') || lowerDesc.includes('homework')) category = 'study';
      else category = 'daily-life';
    }

    let solutionData;

    // Try OpenAI if key available
    if (OpenAI && process.env.OPENAI_API_KEY) {
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      
      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are SolveX, an expert problem solver. Provide step-by-step solutions with suggestions. Format response with content, numbered steps, and bullet suggestions. Be helpful and detailed.'
          },
          {
            role: 'user',
            content: `Problem: ${description}\nCategory: ${category}\nProvide comprehensive solution.`
          }
        ],
        temperature: 0.7
      });

      const aiResponse = completion.choices[0].message.content;

      // Parse AI response (simple)
      solutionData = {
        content: aiResponse.substring(0, 1000) + '...',
        steps: [{ step: 1, description: 'AI Generated Steps (OpenAI)' }],
        suggestions: ['Advanced AI solution', 'Review step-by-step'],
        category
      };
    } else {
      // Fallback keyword logic
      solutionData = keywordSolutions[category] || keywordSolutions['daily-life'];
    }

    // Create solution
    const solution = await Solution.create({
      ...solutionData,
      problem: problem._id
    });

    const populatedSolution = await Solution.findById(solution._id).populate('problem').populate('userLikes');

    res.status(201).json({
      problem: populatedSolution.problem,
      solution: populatedSolution
    });
  } catch (error) {
    console.error('Solution generation error:', error);
    res.status(500).json({ error: 'Failed to generate solution. Using fallback logic.' });
  }
};

// @desc    Like solution
const likeSolution = async (req, res) => {
  try {
    const solution = await Solution.findById(req.params.id);
    if (!solution) return res.status(404).json({ error: 'Solution not found' });

    const userId = req.user.id;

    if (solution.userLikes.includes(userId)) {
      solution.likes -= 1;
      solution.userLikes.pull(userId);
    } else {
      solution.likes += 1;
      solution.userLikes.push(userId);
    }

    await solution.save();
    res.json({ likes: solution.likes });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { generateSolution, likeSolution };

