
import { Job } from '../types';

const jobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Engineer',
    company: 'InnovateTech',
    location: 'Remote',
    type: 'Full-time',
    salary: '$120,000 - $160,000',
    summary: 'Join our team to build next-generation user interfaces with React and TypeScript.',
    description: 'We are seeking an experienced Senior Frontend Engineer to lead the development of our core web application. You will be responsible for architecting and building complex user interfaces, mentoring junior developers, and ensuring the technical quality of our frontend codebase.',
    responsibilities: [
      'Develop and maintain user-facing features using React.js and TypeScript.',
      'Build reusable components and front-end libraries for future use.',
      'Translate designs and wireframes into high-quality code.',
      'Optimize components for maximum performance across a vast array of web-capable devices and browsers.',
      'Collaborate with backend engineers and designers to improve usability.'
    ],
    qualifications: [
      '5+ years of experience with React.',
      'Strong proficiency in JavaScript, TypeScript, CSS, and HTML.',
      'Experience with modern frontend build pipelines and tools.',
      'Familiarity with RESTful APIs.',
      'Excellent problem-solving skills and attention to detail.'
    ]
  },
  {
    id: '2',
    title: 'UX/UI Designer',
    company: 'Creative Solutions',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$90,000 - $110,000',
    summary: 'Design intuitive and engaging user experiences for our suite of creative tools.',
    description: 'Creative Solutions is looking for a talented UX/UI Designer to create amazing user experiences. The ideal candidate should have an eye for clean and artful design, possess superior UI skills and be able to translate high-level requirements into interaction flows and artifacts, and transform them into beautiful, intuitive, and functional user interfaces.',
    responsibilities: [
      'Collaborate with product management and engineering to define and implement innovative solutions for the product direction, visuals and experience.',
      'Execute all visual design stages from concept to final hand-off to engineering.',
      'Create wireframes, storyboards, user flows, process flows and site maps to effectively communicate interaction and design ideas.',
      'Conduct user research and evaluate user feedback.',
      'Establish and promote design guidelines, best practices and standards.'
    ],
    qualifications: [
      'Proven UI experience with a strong portfolio.',
      'Solid experience in creating wireframes, storyboards, user flows, process flows and site maps.',
      'Proficiency in Figma, Sketch, or other visual design and wireframing tools.',
      'Excellent visual design skills with sensitivity to user-system interaction.',
      'Ability to solve problems creatively and effectively.'
    ]
  },
  {
    id: '3',
    title: 'Backend Developer (Node.js)',
    company: 'DataStream Inc.',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$110,000 - $150,000',
    summary: 'Build and maintain scalable backend services and APIs for our data platform.',
    description: 'We are looking for a Node.js Developer responsible for managing the interchange of data between the server and the users. Your primary focus will be the development of all server-side logic, definition and maintenance of the central database, and ensuring high performance and responsiveness to requests from the front-end.',
    responsibilities: [
      'Integration of user-facing elements developed by front-end developers with server-side logic.',
      'Writing reusable, testable, and efficient code.',
      'Design and implementation of low-latency, high-availability, and performant applications.',
      'Implementation of security and data protection.',
      'Integration of data storage solutions like databases, key-value stores, blob stores, etc.'
    ],
    qualifications: [
      'Strong proficiency with JavaScript and Node.js.',
      'Knowledge of Node.js and frameworks available for it (e.g., Express).',
      'Understanding the nature of asynchronous programming.',
      'User authentication and authorization between multiple systems, servers, and environments.',
      'Experience with database technologies such as PostgreSQL, MongoDB, or Redis.'
    ]
  }
];

export const fetchJobs = (): Promise<Job[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(jobs);
        }, 500); // Simulate network delay
    });
};
