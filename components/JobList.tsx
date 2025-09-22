
import React from 'react';
import { Link } from 'react-router-dom';
import { Job } from '../types';
import Card from './Card';
import Button from './Button';

interface JobListProps {
  jobs: Job[];
}

const JobCard: React.FC<{ job: Job }> = ({ job }) => (
    <Card className="flex flex-col">
        <h3 className="text-xl font-bold text-primary">{job.title}</h3>
        <p className="text-md font-semibold text-neutral-700">{job.company}</p>
        <p className="text-sm text-neutral-500 mb-2">{job.location} &middot; {job.type}</p>
        <p className="text-neutral-600 flex-grow mb-4">{job.summary}</p>
        <div className="mt-auto pt-4 border-t border-neutral-200 flex justify-between items-center">
             <p className="text-lg font-semibold text-secondary">{job.salary}</p>
             <Link to={`/jobs/${job.id}`}>
                <Button>View Details</Button>
            </Link>
        </div>
    </Card>
);

const JobList: React.FC<JobListProps> = ({ jobs }) => {
  return (
    <div>
      <h1 className="text-4xl font-extrabold text-center mb-2 text-neutral-900">Find Your Next Opportunity</h1>
      <p className="text-lg text-center text-neutral-600 mb-10">Browse through our open positions.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {jobs.map(job => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
};

export default JobList;