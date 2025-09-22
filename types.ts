
export interface User {
    id: string;
    fullName: string;
    email: string;
}

export interface Job {
    id: string;
    title: string;
    company: string;
    location: string;
    type: 'Full-time' | 'Part-time' | 'Contract';
    salary: string;
    summary: string;
    description: string;
    responsibilities: string[];
    qualifications: string[];
}

export interface Application {
    jobId: string;
    fullName: string;
    email: string;
    phone: string;
    resume: File;
    coverLetter: string;
}