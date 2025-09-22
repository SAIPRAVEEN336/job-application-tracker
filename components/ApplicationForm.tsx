
import React, { useState } from 'react';
import { Job } from '../types';
import Card from './Card';
import Button from './Button';
import Input from './Input';
import Textarea from './Textarea';
import { generateCoverLetter } from '../services/geminiService';
import LoadingSpinner from './LoadingSpinner';

interface ApplicationFormProps {
  job: Job;
  onSuccessfulSubmit: () => void;
}

const ApplicationForm: React.FC<ApplicationFormProps> = ({ job, onSuccessfulSubmit }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [resume, setResume] = useState<File | null>(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResume(e.target.files[0]);
    }
  };

  const handleGenerateCoverLetter = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const generatedText = await generateCoverLetter(job);
      setCoverLetter(generatedText);
    } catch (err) {
      setError('Failed to generate cover letter. Please try again.');
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resume) {
        setError("Please upload a resume.");
        return;
    }
    setIsSubmitting(true);
    setError(null);

    // Simulate backend submission
    console.log({
      jobId: job.id,
      fullName,
      email,
      phone,
      resume: {
        name: resume.name,
        size: resume.size,
        type: resume.type
      },
      coverLetter,
    });
    
    setTimeout(() => {
        setIsSubmitting(false);
        onSuccessfulSubmit();
    }, 1500);
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-2">Apply for {job.title}</h1>
      <p className="text-center text-neutral-600 mb-8">at {job.company}</p>

      {error && <div className="bg-red-100 text-red-700 p-3 rounded-md mb-6">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-6">
        <Input id="fullName" label="Full Name" type="text" value={fullName} onChange={e => setFullName(e.target.value)} required />
        <Input id="email" label="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <Input id="phone" label="Phone Number" type="tel" value={phone} onChange={e => setPhone(e.target.value)} />
        
        <div>
          <label htmlFor="resume" className="block text-sm font-medium text-neutral-700 mb-1">Resume</label>
          <input id="resume" type="file" onChange={handleFileChange} required className="block w-full text-sm text-neutral-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"/>
          {resume && <p className="text-xs text-neutral-500 mt-1">Selected: {resume.name}</p>}
        </div>

        <div className="space-y-2">
            <Textarea id="coverLetter" label="Cover Letter" value={coverLetter} onChange={e => setCoverLetter(e.target.value)} />
            <Button type="button" variant="outline" onClick={handleGenerateCoverLetter} isLoading={isGenerating}>
                {isGenerating ? 'Generating...' : 'Generate with AI'}
            </Button>
            {isGenerating && <p className="text-sm text-neutral-500">AI is crafting your cover letter, please wait...</p>}
        </div>

        <div className="pt-4">
            <Button type="submit" className="w-full text-lg py-3" isLoading={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
            </Button>
        </div>
      </form>
    </Card>
  );
};

export default ApplicationForm;
