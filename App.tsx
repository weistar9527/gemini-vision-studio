import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import PricingPage from './components/PricingPage';
import DocsPage from './components/DocsPage';
import ConsoleLayout from './components/ConsoleLayout';
import { View, ConsoleTab } from './types';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState<View>('landing');
  const [consoleTab, setConsoleTab] = useState<ConsoleTab>('dashboard');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
        setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check for API key to simulate "Login"
  useEffect(() => {
    const checkKey = async () => {
      try {
        const win = window as any;
        if (win.aistudio && win.aistudio.hasSelectedApiKey) {
          const hasKey = await win.aistudio.hasSelectedApiKey();
          setIsLoggedIn(hasKey);
        }
      } catch (e) {
        console.error("Error checking API key", e);
      }
    };
    checkKey();
  }, []);

  const handleLogin = async () => {
    try {
      const win = window as any;
      if (win.aistudio && win.aistudio.openSelectKey) {
        await win.aistudio.openSelectKey();
        setIsLoggedIn(true);
        setCurrentView('landing'); // Technically logged in but stay on view until they click "Console" or "Get Started"
      }
    } catch (e) {
      console.error("Error selecting key", e);
    }
  };

  const handleLogout = () => {
      // In this demo, we can't truly "unset" the key via JS easily without reload or complex logic
      // But we can switch the UI state back
      setIsLoggedIn(false);
      setCurrentView('landing');
  };

  // If user is logged in, show Console Layout when they navigate to app features
  // But for the sake of the demo flow:
  // Landing/Pricing/Docs are PUBLIC.
  // Console is PRIVATE.
  
  if (isLoggedIn && currentView === 'landing' && consoleTab === 'dashboard') {
     // Optional: Redirect to dashboard immediately if already logged in?
     // For now, let's keep Landing as the root and let user click "Dashboard" in nav
  }

  const renderPublicPage = () => {
      switch (currentView) {
          case 'landing':
              return <LandingPage onGetStarted={() => isLoggedIn ? setConsoleTab('dashboard') : handleLogin()} onNavigate={setCurrentView} />;
          case 'pricing':
              return <PricingPage />;
          case 'docs':
              return <DocsPage />;
          default:
              return <LandingPage onGetStarted={handleLogin} onNavigate={setCurrentView} />;
      }
  };

  // If we are in "Console Mode" (which we toggle via state)
  const isConsoleMode = isLoggedIn && consoleTab !== 'dashboard' ? true : false;
  // Actually, simpler logic:
  // We have a boolean `showConsole`.
  const [showConsole, setShowConsole] = useState(false);

  useEffect(() => {
      if (isLoggedIn) {
          // If logged in, we CAN show console.
      }
  }, [isLoggedIn]);

  if (showConsole) {
      return (
          <ConsoleLayout 
            activeTab={consoleTab} 
            onTabChange={setConsoleTab} 
            onLogout={() => {
                setShowConsole(false);
                handleLogout();
            }} 
          />
      );
  }

  return (
    <div className="min-h-screen bg-white text-primary font-sans selection:bg-black selection:text-white">
      {/* Public Navigation */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            scrolled ? 'bg-white/95 backdrop-blur-md border-b border-gray-100 py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
            {/* Logo */}
            <div 
                className="flex items-center gap-3 cursor-pointer group" 
                onClick={() => setCurrentView('landing')}
            >
                <div className="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center">
                    <span className="font-bold text-xs">YD</span>
                </div>
                <span className="font-bold text-lg tracking-tight">演点视觉</span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
                <button onClick={() => setCurrentView('landing')} className={`hover:text-black transition-colors ${currentView === 'landing' ? 'text-black' : ''}`}>功能</button>
                <button onClick={() => setCurrentView('pricing')} className={`hover:text-black transition-colors ${currentView === 'pricing' ? 'text-black' : ''}`}>价格</button>
                <button onClick={() => setCurrentView('landing')} className="hover:text-black transition-colors">案例</button>
                <button onClick={() => setCurrentView('docs')} className={`hover:text-black transition-colors ${currentView === 'docs' ? 'text-black' : ''}`}>文档</button>
            </nav>

            {/* Auth Buttons */}
            <div className="flex items-center gap-4">
                {isLoggedIn ? (
                    <button 
                        onClick={() => setShowConsole(true)}
                        className="bg-black text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
                    >
                        控制台
                    </button>
                ) : (
                    <>
                        <button onClick={handleLogin} className="text-sm font-medium hover:text-black text-gray-600 hidden md:block">
                            登录
                        </button>
                        <button 
                            onClick={handleLogin}
                            className="bg-black text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
                        >
                            免费注册
                        </button>
                    </>
                )}
            </div>
        </div>
      </header>

      {/* Main Public Content */}
      <main>
          {renderPublicPage()}
      </main>

    </div>
  );
};

export default App;