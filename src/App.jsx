import React, { useState } from 'react';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import Flashcards from './components/Flashcards';
import Quiz from './components/Quiz';
import ChatAssistant from './components/ChatAssistant';
import { Home, ListOrdered, BookOpen, MessageCircle, HelpCircle, Vote } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const menuItems = [
    { id: 'home', icon: <Home size={32} />, label: 'Home' },
    { id: 'process', icon: <ListOrdered size={32} />, label: 'Election Process' },
    { id: 'flashcards', icon: <BookOpen size={32} />, label: 'Flashcards' },
    { id: 'chat', icon: <MessageCircle size={32} />, label: 'Assistant' },
    { id: 'quiz', icon: <HelpCircle size={32} />, label: 'Test Knowledge' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Hero onStart={() => setActiveTab('process')} />;
      case 'process': return <Timeline />;
      case 'flashcards': return <Flashcards />;
      case 'chat': return <ChatAssistant />;
      case 'quiz': return <Quiz />;
      default: return <Hero />;
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center font-bold text-white shadow-lg shadow-primary/20">
            <Vote size={24} />
          </div>
          <span className="font-bold text-xl tracking-tight">Voter<span className="text-primary">Ed</span></span>
        </div>

        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`sidebar-btn ${activeTab === item.id ? 'active' : ''}`}
            >
              <div className="sidebar-btn-icon">{item.icon}</div>
              <span className="font-bold text-sm uppercase tracking-wider">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto px-4 py-6 border-t border-glass-border">
          <p className="text-xs text-text-muted">© 2026 VoterEd</p>
          <p className="text-[10px] text-text-muted/50 mt-1 uppercase tracking-tighter">India Democracy Project</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <div className="max-w-5xl mx-auto py-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;
