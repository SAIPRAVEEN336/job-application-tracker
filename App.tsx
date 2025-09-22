
import React from 'react';
import { HashRouter, Routes, Route, useParams, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import JobList from './components/JobList';
import JobDetails from './components/JobDetails';
import ApplicationForm from './components/ApplicationForm';
import Confirmation from './components/Confirmation';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import { useJobs } from './hooks/useJobs';
import { Job } from './types';
import LoadingSpinner from './components/LoadingSpinner';

const JobDetailsWrapper: React.FC<{ jobs: Job[] }> = ({ jobs }) => {
    const { id } = useParams<{ id: string }>();
    const job = jobs.find(j => j.id === id);
    return job ? <JobDetails job={job} /> : <div className="text-center p-8">Job not found.</div>;
};

const ApplicationFormWrapper: React.FC<{ jobs: Job[] }> = ({ jobs }) => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const job = jobs.find(j => j.id === id);
    if (!job) {
        return <div className="text-center p-8">Job not found.</div>;
    }
    return <ApplicationForm job={job} onSuccessfulSubmit={() => navigate('/confirmation')} />;
};

const App: React.FC = () => {
    const { jobs, loading, error } = useJobs();

    // A component to handle loading/error state for job-related routes
    const JobRoutesWrapper: React.FC<{children: React.ReactNode}> = ({ children }) => {
        if (loading) {
            return (
                <div className="flex justify-center items-center h-64">
                    <LoadingSpinner />
                </div>
            );
        }
        if (error) {
            return <div className="text-center text-red-500 bg-red-100 p-4 rounded-md">{error}</div>;
        }
        return <>{children}</>;
    }


    return (
        <HashRouter>
            <div className="bg-neutral-50 min-h-screen flex flex-col font-sans text-neutral-800">
                <Header />
                <main className="flex-grow container mx-auto px-4 py-8">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/signup" element={<SignupPage />} />
                        <Route path="/confirmation" element={<Confirmation />} />

                        <Route
                            path="/jobs"
                            element={
                                <JobRoutesWrapper>
                                    <JobList jobs={jobs} />
                                </JobRoutesWrapper>
                            }
                        />
                        <Route
                            path="/jobs/:id"
                            element={
                                <JobRoutesWrapper>
                                    <JobDetailsWrapper jobs={jobs} />
                                </JobRoutesWrapper>
                            }
                        />
                        <Route
                            path="/jobs/:id/apply"
                            element={
                                <JobRoutesWrapper>
                                    <ApplicationFormWrapper jobs={jobs} />
                                </JobRoutesWrapper>
                            }
                        />
                    </Routes>
                </main>
                <Footer />
            </div>
        </HashRouter>
    );
};

export default App;