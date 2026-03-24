import { useState, useEffect } from 'react';
import { BarChart3, History, Star, BookOpen, Search } from 'lucide-react';
import { problemAPI } from '../utils/api.js';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState({ total: 0, favorites: 0 });
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await problemAPI.history();
      setHistory(response.data);
      setStats({
        total: response.data.length,
        favorites: response.data.filter(p => p.favorites.length > 0).length
      });
    } catch (error) {
      console.error('Failed to fetch history', error);
    }
  };

  const filteredHistory = history.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase()) || 
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Dashboard
          </h1>
          <p className="text-muted-foreground">Your problem solving journey</p>
        </div>
        <button
          onClick={() => navigate('/chat')}
          className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium shadow-lg hover:shadow-xl transition-all flex items-center space-x-2"
        >
          <Sparkles className="h-4 w-4" />
          <span>New Problem</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card border p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-primary/10 rounded-xl">
              <BarChart3 className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stats.total}</p>
              <p className="text-sm text-muted-foreground">Total Problems</p>
            </div>
          </div>
        </div>
        <div className="bg-card border p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-yellow-500/10 rounded-xl">
              <Star className="h-6 w-6 text-yellow-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stats.favorites}</p>
              <p className="text-sm text-muted-foreground">Favorites</p>
            </div>
          </div>
        </div>
        <div className="bg-card border p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <History className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">Recent</p>
              <p className="text-sm text-muted-foreground">Active Sessions</p>
            </div>
          </div>
        </div>
        <div className="bg-card border p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-500/10 rounded-xl">
              <BookOpen className="h-6 w-6 text-green-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">AI Powered</p>
              <p className="text-sm text-muted-foreground">Smart Solutions</p>
            </div>
          </div>
        </div>
      </div>

      {/* History & Search */}
      <div className="bg-card border rounded-2xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <History className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-bold text-foreground">Problem History</h2>
          </div>
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search your problems..."
              className="w-full pl-12 pr-4 py-3 border border-input rounded-xl bg-background focus:ring-2 focus:ring-primary focus:border-transparent"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="divide-y divide-border">
          {filteredHistory.length === 0 ? (
            <div className="p-12 text-center">
              <History className="mx-auto h-12 w-12 text-muted-foreground mb-4 opacity-50" />
              <h3 className="text-lg font-medium text-muted-foreground mb-2">No problems yet</h3>
              <p className="text-sm text-muted-foreground mb-4">Start solving problems to see your history here.</p>
              <button 
                onClick={() => navigate('/chat')}
                className="px-6 py-2 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-all"
              >
                Solve First Problem
              </button>
            </div>
          ) : (
            filteredHistory.map((problem) => (
              <div key={problem._id} className="p-6 hover:bg-accent/50 transition-colors cursor-pointer group" onClick={() => navigate('/chat')}>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-2 h-12 bg-gradient-to-b from-primary to-secondary rounded-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                        {problem.category.replace('-', ' ').toUpperCase()}
                      </span>
                      <span className="text-xs text-muted-foreground capitalize">
                        {problem.difficulty}
                      </span>
                      {problem.favorites.length > 0 && (
                        <div className="ml-auto flex items-center space-x-1 text-xs text-yellow-600">
                          <Star className="h-3 w-3 fill-current" />
                          <span>{problem.favorites.length}</span>
                        </div>
                      )}
                    </div>
                    <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors pr-8">
                      {problem.title}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-2 mt-1">
                      {problem.description}
                    </p>
                    <div className="flex items-center space-x-4 mt-3 text-xs text-muted-foreground">
                      <span>{new Date(problem.createdAt).toLocaleDateString()}</span>
                      <span className="h-1 w-1 bg-muted-foreground rounded-full" />
                      <span>{problem.tags?.join(', ') || 'No tags'}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

