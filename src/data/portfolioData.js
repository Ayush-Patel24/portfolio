export const PROFILE = {
  initials: 'AP',
  name: 'Ayush Patel',
  fullName: 'Ayush Janakbhai Patel',
  location: 'Ahmedabad, Gujarat, India',
  role: 'Frontend / Full-Stack Developer (React · JavaScript · HTML/CSS) — B.Tech CSE 2027',
  tagline:
    'Final-year Computer Science Engineering student building responsive web applications and AI-integrated tools with React.js, JavaScript, TypeScript, Node.js, Express.js, and PostgreSQL/Supabase.',
  resumeUrl: '/resume.pdf',
  githubUrl: 'https://github.com/Ayush-Patel24',
  linkedinUrl: 'https://linkedin.com/in/ayush-patel-893578378',
  email: 'patelayush0204@gmail.com',
  gmailComposeUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=patelayush0204@gmail.com&su=Portfolio%20Enquiry',
  phone: '9512009788',
  phoneHref: 'tel:+919512009788',
};

export const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT = {
  eyebrow: '01 / About',
  title: 'Background',
  bio: "I'm a final-year Computer Science Engineering student at Silver Oak University (7.9 CGPA, 7th semester, expected 2027), with hands-on experience building responsive web applications and AI-integrated tools. I focus on clean UI engineering, client-side performance, and practical full-stack delivery. Open to internships — available from January 2027 (remote or relocation).",
  interests: ['Web Development', 'Software Engineering', 'AI Integration'],
};

export const SKILLS = {
  eyebrow: '02 / Skills',
  title: 'Technical Stack',
  categories: [
    {
      name: 'Languages',
      items: ['JavaScript (ES6+)', 'TypeScript', 'C', 'C++', 'Java (Basic)', 'SQL'],
    },
    {
      name: 'Frontend',
      items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'React Router'],
    },
    {
      name: 'Backend',
      items: ['Node.js', 'Express.js', 'REST APIs', 'Google Gemini API', 'Prompt Engineering'],
    },
    {
      name: 'Database & Auth',
      items: ['Supabase', 'PostgreSQL', 'SQL', 'IndexedDB'],
    },
    {
      name: 'Tools & Deployment',
      items: ['Git', 'GitHub', 'Vercel', 'Render'],
    },
  ],
};

export const PROJECTS = {
  eyebrow: '03 / Projects',
  title: 'Featured Case Studies',
  items: [
    {
      id: 'papercraft',
      title: 'PaperCraft – All-in-One PDF Workspace',
      summary:
        'Privacy-first, client-side PDF studio to merge, split, edit, watermark, compress, and convert documents locally in the browser',
      liveUrl: 'https://paper-craft-pink.vercel.app/',
      githubUrl: 'https://github.com/Ayush-Patel24/PaperCraft',
      capabilities: [
        '12 browser-based PDF tools: Merge, Split (with ZIP export), Extract, Delete, Reorder, and Rotate',
        'Visual editing for Text & Image Watermarks, Page Numbers, and interactive click-and-drag Text annotations',
        'Client-side PDF compression (lossless object-stream optimization and 3-tier raster compression) plus Images-to-PDF conversion',
        '100% local processing with zero server uploads, file magic-byte validation, and confirmation safeguards',
        'SaaS workspace dashboard with Ctrl+K tool search, light/dark themes, and IndexedDB recent-file persistence',
      ],
      architecture: [
        {
          layer: 'Frontend',
          detail:
            'React, TypeScript, Vite & Tailwind CSS workspace with responsive navigation and light/dark themes',
        },
        {
          layer: 'PDF Engine',
          detail:
            'pdf-lib manipulation pipeline for merging, splitting, rotating, watermarking, numbering, and rebuilding PDFs',
        },
        {
          layer: 'Rendering Worker',
          detail:
            'PDF.js Web Worker pipeline for lazy-loaded thumbnails, zoomable previews, and raster compression',
        },
        {
          layer: 'Local Storage',
          detail:
            'Browser IndexedDB & localStorage persistence for processed files, metadata, and tool history',
        },
      ],
      stack: [
        'React',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'PDF.js',
        'pdf-lib',
        'JSZip',
        'IndexedDB',
      ],
    },
    {
      id: 'careerkit',
      title: 'CareerKIT – AI-Powered Resume Builder & Analyzer',
      summary:
        'Full-stack web application to build professional resumes and analyse existing ones',
      liveUrl: 'https://career-kit-theta.vercel.app/',
      githubUrl: 'https://github.com/Ayush-Patel24/CareerKIT',
      capabilities: [
        'Full-stack web app to build professional resumes and analyse existing ones',
        'React (Vite) frontend with a Node.js and Express.js backend',
        'Supabase (PostgreSQL) for data storage, authentication and user data security',
        'Google Gemini API for AI resume analysis and document understanding',
        'PDF and DOCX processing, plus PDF generation and export',
      ],
      architecture: [
        {
          layer: 'Frontend',
          detail:
            'React.js & Vite client for interactive resume building and document upload',
        },
        {
          layer: 'Backend API',
          detail:
            'Node.js & Express.js server handling PDF/DOCX processing and PDF export',
        },
        {
          layer: 'Database & Auth',
          detail:
            'Supabase (PostgreSQL) for user authentication, storage, and data security',
        },
        {
          layer: 'AI Layer',
          detail:
            'Google Gemini API for resume analysis and structured document understanding',
        },
      ],
      stack: [
        'React.js',
        'Vite',
        'JavaScript',
        'Node.js',
        'Express.js',
        'Supabase',
        'PostgreSQL',
        'Google Gemini API',
      ],
    },
  ],
};

export const TIMELINE = {
  eyebrow: '04 / Timeline',
  title: 'Education & Training',
  items: [
    {
      kind: 'Education',
      period: 'Expected graduation 2027',
      title: 'Bachelor of Technology (B.Tech) – Computer Science Engineering',
      org: 'Silver Oak University',
      meta: '7th Semester | CGPA 7.9',
      description:
        'Undergraduate degree in Computer Science Engineering with focus on web development, databases, and software engineering.',
    },
    {
      kind: 'Training',
      period: 'Jul 2026',
      title: 'Java Full Stack Development Training',
      org: 'TOPS Technologies',
      meta: 'Java Full Stack Developer Training',
      description: 'Completed training covering Java programming and full-stack development concepts.',
    },
    {
      kind: 'Certification',
      period: 'Jul 2026',
      title: 'Full-Stack Developer Certification',
      org: 'NSDC (Skill India) & TOPS Technologies',
      meta: 'Grade A',
      description: 'Completed the NSDC-certified Full-Stack Developer course with Grade A through TOPS Technologies.',
    },
    {
      kind: 'Training',
      period: 'Dec 2025',
      title: 'Web Development Fundamentals',
      org: 'IBM SkillsBuild',
      meta: 'Training',
      description: 'Completed foundational training in core web development concepts and practices.',
    },
    {
      kind: 'Certification',
      period: 'Jul 2025',
      title: 'Job Application Essentials',
      org: 'IBM SkillsBuild',
      meta: 'Certification',
      description: 'Completed certification covering professional job application and career readiness essentials.',
    },
  ],
};

export const CONTACT = {
  eyebrow: '05 / Contact',
  title: 'Get in Touch',
  description:
    "I'm currently looking for frontend internship opportunities — available from January 2027. Feel free to reach out via email or connect on GitHub and LinkedIn.",
};
