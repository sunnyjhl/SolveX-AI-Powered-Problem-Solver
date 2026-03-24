import { Link } from 'react-router-dom';
import { Sparkles, Bot, Zap, Shield } from 'lucide-react';

const Home = () => {
  return (
    <div className="grid lg:grid-cols-2 gap-12 items-center py-20 px-4">
      {/* Hero Section */}
      <div className="space-y-8 text-center lg:text-left">
        <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium max-w-max mx-auto lg:mx-0">
          <Sparkles className="h-4 w-4 mr-1" />
          AI Powered Problem Solver
        </div>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent leading-tight">
          Solve&nbsp;Any&nbsp;<span className="text-primary">Problem</span>
          <br />
          with&nbsp;<span className="text-primary">AI</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
          Describe your coding bug, career dilemma, study struggle, or daily life problem. 
          Get intelligent step-by-step solutions, suggestions, and guidance powered by advanced AI.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          <Link
            to="/chat"
            className="group flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-semibold text-lg shadow-2xl hover:shadow-3xl hover:-translate-y-1 transition-all duration-300 max-w-sm mx-auto lg:mx-0"
          >
            <Bot className="h-6 w-6 mr-3 group-hover:animate-bounce" />
            Start Solving
          </Link>
          <Link
            to="/login"
            className="flex items-center justify-center px-8 py-4 border-2 border-border rounded-2xl font-semibold text-lg hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-300 max-w-sm mx-auto lg:mx-0"
          >
            Get Started Free
          </Link>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 pt-12">
          <div className="flex items-start space-x-4 p-6 bg-card/50 rounded-2xl border backdrop-blur-sm">
            <Zap className="h-10 w-10 text-primary mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground mb-1">Instant Answers</h3>
              <p className="text-muted-foreground text-sm">AI analyzes and responds in seconds</p>
            </div>
          </div>
          <div className="flex items-start space-x-4 p-6 bg-card/50 rounded-2xl border backdrop-blur-sm">
            <Shield className="h-10 w-10 text-primary mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground mb-1">Step-by-Step</h3>
              <p className="text-muted-foreground text-sm">Detailed guidance with practical steps</p>
            </div>
          </div>
          <div className="flex items-start space-x-4 p-6 bg-card/50 rounded-2xl border backdrop-blur-sm">
            <Bot className="h-10 w-10 text-primary mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground mb-1">Smart Categories</h3>
              <p className="text-muted-foreground text-sm">Coding, career, study, daily life</p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Mockup */}
      <div className="relative group">
        <div className="bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 rounded-3xl p-1 shadow-2xl ring-1 ring-black/5 group-hover:shadow-3xl transition-all duration-500 h-fit mx-auto lg:ml-auto max-w-lg">
          <div className="bg-background rounded-2xl p-6 h-[600px] flex flex-col shadow-2xl overflow-hidden">
            <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-border">
              <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">SolveX AI</h3>
                <span className="text-xs text-muted-foreground">Online</span>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-4 px-1 mb-6">
              <div className="flex space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex-shrink-0" />
                <div className="bg-primary text-primary-foreground px-4 py-3 rounded-2xl max-w-[80%]">
                  How do I optimize this algorithm?
                </div>
              </div>
              <div className="flex space-x-3 justify-end">
                <div className="bg-muted px-4 py-3 rounded-2xl max-w-[80%]">
                  <div className="typing-indicator">
                    <div className="dot" />
                    <div className="dot" />
                    <div className="dot" />
                  </div>
                </div>
                <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex-shrink-0 flex items-center justify-center">
                  <Sparkles className="h-4 w-4" />
                </div>
              </div>
            </div>

            <div className="flex space-x-3 p-1 rounded-2xl border-2 border-input bg-background group-hover:border-primary/50 transition-colors">
              <div className="flex-1 p-3">
                <textarea 
                  placeholder="Describe your problem..." 
                  className="w-full resize-none border-0 bg-transparent p-0 focus:ring-0 focus:outline-none text-foreground placeholder-muted-foreground"
                  rows="1"
                />
              </div>
              <button className="p-3 hover:bg-accent rounded-xl transition-colors">
                <Send className="h-5 w-5 text-muted-foreground" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

