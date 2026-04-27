import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Microscope } from 'lucide-react';

export default function Auth({ setUser }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/login' : '/register';
    
    try {
      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      
      if (response.ok) {
        if (isLogin) {
          // CHANGED: Use sessionStorage for auto-logout feature
          sessionStorage.setItem('token', data.token);
          sessionStorage.setItem('user', JSON.stringify(data.user));
          setUser(data.user);
          
          // Redirect to root, which now renders the Landing Page/Dashboard
          navigate('/'); 
        } else {
          alert("Registration success! Please login.");
          setIsLogin(true);
        }
      } else {
        alert(data.error || "Authentication failed");
      }
    } catch (err) {
      // Fixes the linting error for unused 'err'
      console.error("Connection error:", err);
      alert("Check if backend is running.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <div className="max-w-md w-full bg-white p-10 rounded-[48px] shadow-2xl border border-slate-100">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-2xl mb-4">
            <Microscope size={24} />
          </div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">
            {isLogin ? "Medical Portal" : "Create Account"}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input 
              className="w-full px-5 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold"
              placeholder="Full Name" 
              onChange={e => setFormData({...formData, name: e.target.value})}
              required
            />
          )}
          <input 
            className="w-full px-5 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold"
            placeholder="Email Address" 
            type="email"
            onChange={e => setFormData({...formData, email: e.target.value})}
            required
          />
          <input 
            className="w-full px-5 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold"
            placeholder="Secure Password" 
            type="password"
            onChange={e => setFormData({...formData, password: e.target.value})}
            required
          />
          <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black hover:bg-blue-600 transition-all flex items-center justify-center gap-2">
            {isLogin ? "Sign In" : "Register"} <ArrowRight size={18} />
          </button>
        </form>

        <button onClick={() => setIsLogin(!isLogin)} className="w-full mt-6 text-slate-400 font-bold text-sm hover:text-blue-600">
          {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
        </button>
      </div>
    </div>
  );
}