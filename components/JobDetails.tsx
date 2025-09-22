
import React from 'react';
import { Link } from 'react-router-dom';
import { Job } from '../types';
import Card from './Card';
import Button from './Button';

interface JobDetailsProps {
  job: Job;
}

const JobDetails: React.FC<JobDetailsProps> = ({ job }) => {
  return (
    <Card className="max-w-4xl mx-auto">
      <div className="border-b border-neutral-200 pb-4 mb-6">
        <h1 className="text-4xl font-bold text-primary">{job.title}</h1>
        <p className="text-xl font-semibold text-neutral-800 mt-1">{job.company}</p>
        <p className="text-md text-neutral-500">{job.location} &middot; {job.type} &middot; {job.salary}</p>
      </div>
      
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-neutral-800 mb-2">Job Description</h2>
          <p className="text-neutral-600 whitespace-pre-wrap">{job.description}</p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-neutral-800 mb-2">Responsibilities</h2>
          <ul className="list-disc list-inside space-y-1 text-neutral-600">
            {job.responsibilities.map((item, index) => <li key={index}>{item}</li>)}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-neutral-800 mb-2">Qualifications</h2>
          <ul className="list-disc list-inside space-y-1 text-neutral-600">
            {job.qualifications.map((item, index) => <li key={index}>{item}</li>)}
          </ul>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-neutral-200 flex justify-end">
        <Link to={`/jobs/${job.id}/apply`}>
          <Button variant="secondary" className="px-8 py-3 text-lg">Apply Now</Button>
        </Link>
      </div>
    </Card>
  );
};

export default JobDetails;