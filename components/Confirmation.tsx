
import React from 'react';
import { Link } from 'react-router-dom';
import Card from './Card';
import Button from './Button';

const Confirmation: React.FC = () => {
  return (
    <div className="max-w-xl mx-auto text-center">
      <Card>
        <div className="p-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-secondary mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h1 className="text-3xl font-bold text-neutral-800 mb-2">Application Submitted!</h1>
          <p className="text-neutral-600 mb-6">
            Thank you for applying. We have received your application and will be in touch if your qualifications match our needs.
          </p>
          <Link to="/">
            <Button variant="secondary">Back to Job Listings</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default Confirmation;
