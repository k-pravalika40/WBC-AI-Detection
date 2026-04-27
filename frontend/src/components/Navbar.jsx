import { Link, useLocation } from 'react-router-dom';
import { Microscope } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Analysis', path: '/analysis' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className="bg-white border-b border-slate-200 px-8 py-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 font-bold text-blue-700 text-xl">
          <Microscope /> WBC-AI
        </Link>
        <div className="flex gap-6">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              className={`text-sm font-medium transition ${
                location.pathname === link.path ? 'text-blue-600' : 'text-slate-500 hover:text-blue-500'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}