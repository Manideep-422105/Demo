import React, { useState, useEffect } from 'react';
import { Plus, Minus, RotateCcw, Zap } from 'lucide-react';

export default function App() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);
  const [animate, setAnimate] = useState(false);

  // Effect to trigger animation on count change
  useEffect(() => {
    setAnimate(true);
    const timer = setTimeout(() => setAnimate(false), 150);
    return () => clearTimeout(timer);
  }, [count]);

  const handleIncrement = () => {
    setCount(c => c + 1);
    addToHistory('Incremented');
  };

  const handleDecrement = () => {
    if (count > 0) {
      setCount(c => c - 1);
      addToHistory('Decremented');
    }
  };

  const handleReset = () => {
    setCount(0);
    addToHistory('Reset');
  };

  const addToHistory = (action) => {
    const timestamp = new Date().toLocaleTimeString();
    setHistory(prev => [{ action, val: count, time: timestamp }, ...prev].slice(0, 5));
  };

  // Determine color based on count
  const getCountColor = () => {
    if (count === 0) return 'text-gray-400';
    if (count % 10 === 0) return 'text-yellow-400';
    if (count % 2 === 0) return 'text-blue-400';
    return 'text-emerald-400';
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center p-4 font-sans">
      
      {/* Main Card */}
      <div className="bg-slate-800 rounded-3xl shadow-2xl w-full max-w-md p-8 border border-slate-700 relative overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-center gap-2 mb-8 opacity-80">
          <Zap size={20} className="text-yellow-400" />
          <h1 className="text-xl font-bold tracking-wider uppercase text-slate-300">AWS Counter</h1>
        </div>

        {/* Display Area */}
        <div className="bg-slate-900/50 rounded-2xl p-10 mb-8 border border-slate-700/50 shadow-inner flex justify-center items-center h-48 relative">
          <span 
            className={`text-8xl font-black transition-all duration-150 ${getCountColor()} ${animate ? 'scale-110' : 'scale-100'}`}
            style={{ textShadow: '0 0 40px rgba(0,0,0,0.5)' }}
          >
            {count}
          </span>
          <div className="absolute bottom-4 text-xs text-slate-500 font-mono">
            CURRENT COUNT
          </div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <button 
            onClick={handleDecrement}
            disabled={count === 0}
            className="group flex flex-col items-center justify-center bg-slate-700 hover:bg-rose-500/20 hover:text-rose-400 hover:border-rose-500/50 border border-slate-600 p-4 rounded-xl transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <Minus size={24} className="mb-1" />
            <span className="text-xs font-bold uppercase">Decr</span>
          </button>

          <button 
            onClick={handleReset}
            className="group flex flex-col items-center justify-center bg-slate-700 hover:bg-yellow-500/20 hover:text-yellow-400 hover:border-yellow-500/50 border border-slate-600 p-4 rounded-xl transition-all duration-200"
          >
            <RotateCcw size={24} className="mb-1 group-hover:-rotate-180 transition-transform duration-500" />
            <span className="text-xs font-bold uppercase">Reset</span>
          </button>

          <button 
            onClick={handleIncrement}
            className="group flex flex-col items-center justify-center bg-slate-700 hover:bg-emerald-500/20 hover:text-emerald-400 hover:border-emerald-500/50 border border-slate-600 p-4 rounded-xl transition-all duration-200"
          >
            <Plus size={24} className="mb-1" />
            <span className="text-xs font-bold uppercase">Incr</span>
          </button>
        </div>

        {/* History Log */}
        <div className="bg-slate-900/30 rounded-xl p-4 border border-slate-700/30">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex justify-between">
            <span>Activity Log</span>
            <span className="bg-slate-700 text-slate-300 px-1.5 rounded text-[10px]">Last 5</span>
          </h3>
          <div className="space-y-2">
            {history.length === 0 ? (
              <div className="text-center text-slate-600 text-sm py-2">No activity yet</div>
            ) : (
              history.map((item, index) => (
                <div key={index} className="flex justify-between items-center text-sm text-slate-400 animate-fade-in">
                  <span className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-500"></div>
                    {item.action}
                  </span>
                  <span className="font-mono text-xs opacity-50">{item.time}</span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
      
      <div className="mt-6 text-slate-600 text-xs">
        Hosted on AWS Amplify
      </div>
    </div>
  );
}