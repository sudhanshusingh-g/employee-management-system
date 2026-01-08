import React, { useState, useEffect } from 'react';
import { Login } from './views/Login';
import { Dashboard } from './views/Dashboard';
import { storageService } from './services/storage';
import type { User, ViewState } from './types';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewState>('LOGIN');

  useEffect(() => {
    // Check for existing session
    const storedUser = storageService.getUser();
    if (storedUser) {
      setUser(storedUser);
      setCurrentView('DASHBOARD');
    }
  }, []);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    storageService.saveUser(newUser);
    setCurrentView('DASHBOARD');
  };

  const handleLogout = () => {
    setUser(null);
    storageService.removeUser();
    setCurrentView('LOGIN');
  };

  return (
    <div className="min-h-screen text-gray-900 font-sans antialiased">
      {currentView === 'LOGIN' && (
        <Login onLogin={handleLogin} />
      )}
      
      {currentView === 'DASHBOARD' && user && (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
