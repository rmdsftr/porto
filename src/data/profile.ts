import type { Profile } from '../types/profile'
import foto from '../assets/gweh ni.jpeg'
import cv from '../assets/file/CV - Ramadhani Safitri.pdf'

const email = 'ramadhanisgy@gmail.com'

export const profile: Profile = {
  name: 'Ramadhani Safitri',
  nickname: 'Rani',
  role: 'Software Engineer',
  focus: 'Backend Development',
  tagline:
    'I build reliable and maintainable applications with multi-tier and layered architectures, MVC, and MVVM. I work across backend, mobile, and web development using Go, Node.js, Flutter, and React',
  library: {
    label: 'PERSONAL ENGINEERING LIBRARY',
    volume: 'VOL. 1',
    title: 'Where thoughts become systems',
    description:
      'Every system begins as a thought, quiet and unfinished. Given the right language, a careful design, and a clean structure, it learns to stand on its own. Guiding it there is my craft as a software engineer.',
    topics: ['Golang', 'System Design', 'Clean Architecture'],
  },
  location: 'Pekanbaru, Riau, Indonesia',
  locationNote: '(open to relocation)',
  photo: foto,
  cvUrl: cv,
  email,

  status: { label: 'Open to Work & Freelance' },

  socials: [
    { label: 'GitHub', url: 'https://github.com/rmdsftr', icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/rmdsftr', icon: 'linkedin' },
    { label: 'Instagram', url: 'https://www.instagram.com/nyainim', icon: 'instagram' },
    { label: 'Email', url: `mailto:${email}`, icon: 'mail' },
  ],

  skills: [
    { category: 'Languages', items: ['Go', 'TypeScript', 'Dart', 'SQL', 'JavaScript', 'Python'] },
    {
      category: 'Backend',
      items: ['Go (net/http, Gin)', 'Node.js (NestJS, Express.js)', 'REST API Development', 'LLM Integration (Gemini API)'],
    },
    { category: 'Databases', items: ['PostgreSQL', 'MySQL', 'Microsoft SQL Server', 'Redis'] },
    {
      category: 'Tools',
      items: ['Git', 'Docker', 'VPS (Linux)', 'Postman', 'sqlc', 'Cloudflare', 'Figma'],
    },
    { category: 'Frontend & Mobile', items: ['Flutter', 'React (Vite)'] },
  ],

  exploring: ['Microservices', 'NoSQL', 'Cybersecurity'],

  experiences: [
    {
      title: 'Freelance Software Engineer',
      period: 'Jan 2026 — Present',
      points: [
        {
          place: 'Bimbel.in',
          text: 'Independently built a tutoring management system for a tutoring center, now in production.',
        },
        {
          place: 'Andalas University',
          text: 'Independently built a university-funded waste bank management system, piloted at 6 waste banks in Padang and now being rolled out to 2 campus waste banks.',
        },
        {
          place: 'Andalas University',
          text: 'Lead developer of a team developing an employee income and tax management system (early stage).',
        },
      ],
    },
    {
      title: 'IT Intern',
      place: 'BAPPEDA Sumatera Barat',
      period: 'Jan 2025 — Feb 2025',
      description: 'Built a web-based internship attendance system with location-restricted QR verification.',
    },
    {
      title: 'Information Systems Intern',
      place: 'PT Denso Indonesia',
      period: 'Jul 2024 — Aug 2024',
      description: 'Built an internal PC registration system with automated hardware specification scanning.',
    },
  ],

  education: [
    {
      title: "Bachelor of Information Systems",
      place: 'Andalas University',
      period: 'Aug 2022 — Oct 2026',
      description:
        'GPA 3.78 / 4.00',
    },
  ],

  organizations: [
    {
      title: 'Research & Development Coordinator',
      place: 'Laboratory of IT Governance and Infrastructure',
      period: '2026',
    },
    {
      title: 'Research & Development Coordinator',
      place: 'Fundamental Computing Laboratory',
      period: '2025',
    },
    {
      title: 'Secretary General & Treasurer',
      place: 'Information Systems Student Association',
      period: '2023 — 2025',
    },
  ],

  contactText:
    "Have a project, a job opportunity, or just want to say hi? Send me a message and I'll get back to you as soon as I can.",
}
