
import { useState, useEffect } from 'react';
import { Job } from '../types';
import { fetchJobs as fetchJobsAPI } from '../services/jobService';

export const useJobs = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        setLoading(true);
        const fetchedJobs = await fetchJobsAPI();
        setJobs(fetchedJobs);
        setError(null);
      } catch (err) {
        setError('Failed to fetch job listings. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { jobs, loading, error };
};
