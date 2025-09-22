
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Button from './Button';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to={user ? "/jobs" : "/"} className="text-2xl font-bold text-primary">
          Gemini Job Portal
        </Link>
        <nav className="flex items-center gap-4">
          <Link to="/jobs" className="text-neutral-600 hover:text-primary transition-colors duration-300">
            All Jobs
          </Link>
          {user ? (
            <>
              <span className="text-neutral-700">Welcome, {user.fullName.split(' ')[0]}!</span>
              <Button onClick={handleLogout} variant="outline" className="py-1 px-3 text-sm">Logout</Button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-neutral-600 hover:text-primary transition-colors duration-300">
                Login
              </Link>
              <Link to="/signup">
                <Button variant="secondary" className="py-1 px-3 text-sm">Sign Up</Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;