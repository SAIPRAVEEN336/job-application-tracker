
import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';

const HomePage: React.FC = () => {
  return (
    <div className="text-center py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary to-secondary/80 rounded-lg shadow-2xl">
      <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
        Find Your Dream Job with AI
      </h1>
      <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-neutral-100">
        Our platform uses cutting-edge AI to help you craft the perfect cover letter and land your next role.
      </p>
      <div className="mt-8 flex justify-center gap-4 flex-wrap">
        <Link to="/jobs">
          <Button variant="primary" className="text-lg px-8 py-3 bg-white text-primary hover:bg-neutral-100">Browse Jobs</Button>
        </Link>
        <Link to="/signup">
          <Button variant="outline" className="text-lg px-8 py-3 text-white border-white hover:bg-white hover:text-primary">Sign Up Today</Button>
        </Link>
      </div>
    </div>
  );
};

export default HomePage;