import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { solutionAPI, problemAPI } from '../utils/api.js';
import { twMerge } from 'tailwind-merge';
import { clsx } from 'clsx';

const ChatInterface = () => {
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      content: 'Hello! I\'m SolveX, your AI problem solver. Describe your problem and I\'ll provide step-by-step solutions. What can I help you with today?',
      timestamp: new Date(),
      typing: false
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [problemId, setProblemId] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = { role: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    const tempInput = input;
    setInput('');
    setLoading(true);

    try {
      const response = await solutionAPI.generate({
        description: tempInput,
        title: 'User Problem',
        problemId
      });

      setProblemId(response.data.problem._id);
      setTimeout(() => {
        setMessages(prev => [...prev, {
          role: 'ai',
          content: response.data.solution.content,
          steps: response.data.solution.steps,
          suggestions: response.data.solution.suggestions,
          timestamp: new Date(),
          typing: false
        }]);
        setLoading(false);
      }, 1000);
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'ai',
        content: 'Sorry, I encountered an error generating the solution. Please try again or check if the backend is running.',
        timestamp: new Date(),
        error: true
      }]);
      setLoading(false);
    }
  };

  const TypingIndicator = () => (
    <div className="flex space-x-2 items-start p-4">
      <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
        <Sparkles className="h-4 w-4 text-primary-foreground animate-pulse" />
      </div>
      <div className="flex-1">
        <div className="h-6 bg-muted rounded-full animate-pulse w-48 mb-2" />
        <div className="flex space-x-1">
          <div className="h-2 w-2 bg-muted rounded-full animate-pulse delay-100" />
          <div className="h-2 w-2 bg-muted rounded-full animate-pulse delay-200" />
          <div className="h-2 w-2 bg-muted rounded-full animate-pulse delay-300" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-[70vh] md:h-[80vh] max-w-4xl mx-auto bg-card rounded-2xl shadow-2xl border overflow-hidden">
      <div className="p-6 border-b border-border bg-gradient-to-r from-primary/5 to-secondary/5">
        <h1 className="text-2xl font-bold text-foreground flex items-center space-x-3">
          <Sparkles className="h-8 w-8 text-primary" />
          <span>SolveX AI Solver</span>
        </h1>
        <p className="text-muted-foreground mt-1">Describe your problem and get step-by-step solutions</p>
      </div>

      <div className="flex-1 p-6 overflow-y-auto space-y-4">
        {messages.map((message, index) => (
          <div key={index} className={twMerge(
            clsx(
              'flex space-x-3',
              message.role === 'user' ? 'justify-end' : 'justify-start'
            )
          )}>
            {message.role !== 'user' && (
              <div className="h-10 w-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <Bot className="h-5 w-5 text-primary-foreground" />
              </div>
            )}
            {message.role === 'user' && (
              <div className="h-10 w-10 bg-transparent flex-shrink-0" />
            )}
            <div className={twMerge(
              clsx(
                'max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl shadow-lg',
                message.role === 'user' 
                  ? 'bg-primary text-primary-foreground ml-auto' 
                  : message.error 
                    ? 'bg-destructive text-destructive-foreground border border-destructive/30' 
                    : 'bg-muted text-foreground'
              )
            )}>
              <p>{message.content}</p>
              {message.steps && (
                <div className="mt-3 space-y-2">
                  <h4 className="font-semibold text-primary flex items-center space-x-2">
                    <Sparkles className="h-4 w-4" />
                    <span>Step-by-Step Solution</span>
                  </h4>
                  {message.steps.map((step, i) => (
                    <div key={i} className="flex space-x-3">
                      <span className="font-mono text-primary w-6 flex-shrink-0">{i + 1}.</span>
                      <span>{step.description || step.step}</span>
                    </div>
                  ))}
                </div>
              )}
              {message.suggestions && message.suggestions.length > 0 && (
                <div className="mt-4 pt-3 border-t border-border/50">
                  <h4 className="font-semibold mb-2">💡 Suggestions</h4>
                  <ul className="space-y-1 text-sm">
                    {message.suggestions.map((suggestion, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <span>•</span>
                        <span>{suggestion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="text-xs opacity-75 mt-2 flex justify-between">
                <span>{message.timestamp.toLocaleTimeString()}</span>
                {message.role === 'ai' && (
                  <button className="text-primary hover:underline text-xs font-medium">
                    Favorite
                  </button>
                )}
              </div>
            </div>
            {message.role === 'user' && (
              <div className="h-10 w-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="h-5 w-5 text-white" />
              </div>
            )}
          </div>
        ))}
        {loading && <TypingIndicator />}
      </div>

      <div className="p-6 border-t border-border bg-background">
        <div className="flex space-x-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your problem here..."
            className="flex-1 resize-none p-4 border border-input rounded-2xl bg-background focus:ring-2 focus:ring-primary focus:border-transparent focus:outline-none transition-all"
            rows="2"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            disabled={loading}
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="p-4 bg-primary hover:bg-primary/90 disabled:bg-primary/50 disabled:cursor-not-allowed rounded-2xl border border-transparent shadow-lg transition-all flex items-center space-x-2 text-primary-foreground h-min self-end"
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Send className="h-5 w-5" />
            )}
          </button>
        </div>
        <p className="text-xs text-muted-foreground mt-2 text-center">
          Powered by AI • Category auto-detection • Step-by-step guidance
        </p>
      </div>

      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatInterface;

