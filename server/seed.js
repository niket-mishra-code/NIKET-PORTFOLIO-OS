import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Profile from './models/Profile.js';
import Skill from './models/Skill.js';
import Project from './models/Project.js';
import Education from './models/Education.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

const SEED_PROFILE = {
  name: 'Niket Mishra',
  role: 'Full Stack Developer',
  location: 'Banka, Bihar, 813102',
  phone: '7319722964',
  email: 'niketkumarmishra108@gmail.com',
  linkedin: 'https://linkedin.com/in/niket-mishra108/',
  github: 'https://github.com/niket-mishra-code',
  summary:
    'Enthusiastic BCA student and fresher software developer with a track record of turning ideas into functional projects. Skilled in MERN stack development and Python programming, with practical experience building everything from automated Chrome extensions to interactive web platforms. Quick learner with a strong work ethic, seeking to contribute technical skills and innovative thinking to a collaborative engineering team.',
  resumeUrl: '/Niket-Mishra-Resume.pdf',
};

const SKILL_GROUPS = {
  technical: [
    'MERN',
    'HTML5',
    'CSS3',
    'JavaScript (ES6+)',
    'React',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Git',
    'UX Design',
    'UI Design',
    'Responsive Web Design',
    'SEO',
    'Figma',
    'Microsoft Word',
    'Python',
  ],
  databases: ['SQL (Basic)', 'MongoDB'],
  soft: ['Effective Communication', 'Adaptability', 'Attention to Detail'],
};

const SEED_SKILLS = Object.entries(SKILL_GROUPS).flatMap(([category, names]) =>
  names.map((name, order) => ({ name, category, order }))
);

const SEED_PROJECTS = [
  {
    title: 'Online Examination and Results System',
    type: 'Full-Stack Project',
    techStack: [
      'MongoDB',
      'Express.js',
      'React (Vite)',
      'Node.js',
      'Tailwind CSS',
      'Axios',
    ],
    description:
      'Designed a responsive, high-performance frontend utilising React, Vite, and Tailwind CSS, seamlessly fetching and managing data via Axios.',
    github: 'https://github.com/niket-mishra-code/Online-exam-system.git',
    liveUrl: '',
    order: 0,
  },
];

const SEED_EDUCATION = [
  {
    institution: 'VGU (Vivekananda Global University)',
    degree: 'BCA - UX Design',
    score: 'CGPA: 7.62',
    period: 'Jul 2026',
    location: 'Jaipur',
    order: 0,
  },
  {
    institution: 'Prepleaf By Masai',
    degree: 'Career Accelerator Program, Full Stack Web Development',
    score: '',
    period: '',
    location: '',
    order: 1,
  },
];

async function seed() {
  if (!MONGO_URI) {
    console.error('Error: MONGO_URI is not set in server/.env');
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    await Promise.all([
      Profile.deleteMany({}),
      Skill.deleteMany({}),
      Project.deleteMany({}),
      Education.deleteMany({}),
    ]);

    await Profile.create(SEED_PROFILE);
    const insertedSkills = await Skill.insertMany(SEED_SKILLS);
    const insertedProjects = await Project.insertMany(SEED_PROJECTS);
    const insertedEducation = await Education.insertMany(SEED_EDUCATION);

    console.log('Seed completed successfully:');
    console.log(`  Profile:   1 (${SEED_PROFILE.name})`);
    console.log(`  Skills:    ${insertedSkills.length}`);
    console.log(`  Projects:  ${insertedProjects.length}`);
    console.log(`  Education: ${insertedEducation.length}`);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
