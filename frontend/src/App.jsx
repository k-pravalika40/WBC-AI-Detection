import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';

// Page Imports
import PublicHome from './pages/Home';    
import DiagnosticPage from './pages/Landing'; 
import Analysis from './pages/Analysis';
import History from './pages/History';
import About from './pages/About';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // CHANGED: Using sessionStorage to ensure logout on browser close
    const savedUser = sessionStorage.getItem('user');
    if (savedUser && !user) { 
      // Safe check to prevent the cascading render error
      setUser(JSON.parse(savedUser));
    }
  }, [user]);

  const handleLogout = () => {
    // Clear temporary session data
    sessionStorage.clear();
    setUser(null);
  };

  return (
    <Router>
      <nav className="bg-white border-b border-slate-200 p-4 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <Link to="/" className="text-xl font-black text-blue-600 uppercase tracking-tighter">WBC.AI</Link>
          
          <div className="flex gap-6 font-bold text-slate-600 items-center">
            {/* Navigation links only appear if user is logged in */}
            {user && (
              <>
                <Link to="/" className="hover:text-blue-600">Home</Link>
                <Link to="/analysis" className="hover:text-blue-600">Analysis</Link>
                <Link to="/history" className="hover:text-blue-600">History</Link>
                <Link to="/about" className="hover:text-blue-600">About</Link>
              </>
            )}
            
            {user ? (
              <div className="flex items-center gap-4 ml-4 pl-4 border-l border-slate-200">
                <span className="text-sm font-black text-slate-800 italic">Dr. {user.name}</span>
                <button 
                  onClick={handleLogout} 
                  className="bg-red-50 text-red-500 px-4 py-2 rounded-xl text-xs font-black uppercase hover:bg-red-100 transition-all"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/auth" className="bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-black hover:shadow-lg transition-all">
                Login / Signup
              </Link>
            )}
          </div>
        </div>
      </nav>

      <main className="min-h-screen bg-slate-50">
        <Routes>
          {/* If user state exists, root shows Diagnostic Dashboard; else shows Public Home */}
          <Route path="/" element={user ? <DiagnosticPage /> : <PublicHome />} />
          
          <Route path="/auth" element={<Auth setUser={setUser} />} />
          
          {/* Protected Routes: Forced redirect to Auth if no session exists */}
          <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/auth" />} />
          <Route path="/analysis" element={user ? <Analysis /> : <Navigate to="/auth" />} />
          <Route path="/history" element={user ? <History /> : <Navigate to="/auth" />} />
          <Route path="/about" element={user ? <About /> : <Navigate to="/auth" />} />
        </Routes>
      </main>
    </Router>
  );
}