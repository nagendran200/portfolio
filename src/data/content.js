const exp = import.meta.env.VITE_NAGENDRA_EXP;

export const profile = {
  name: 'Nagendra Babu',
  role: 'Frontend Developer',
  location: 'Bengaluru, India',
  email: 'nagendra.len@gmail.com',
  phone: '+91-7893262057',
  phoneDisplay: '+91-7893262057',
  linkedin: 'https://linkedin.com/in/nagendra-babu6966',
  heroDescription:
    `Frontend Developer with ${exp} years of experience building responsive, scalable and user-friendly web applications using React.js, TypeScript and modern JavaScript — with backend experience in Node.js and Express.js designing REST APIs.`,
}

export const about = {
  paragraphs: [
    'I am a Frontend Engineer and Full Stack Developer with over 5 years of experience in software and web application development. I specialize in building responsive, scalable and user-friendly applications.',
    'My core expertise includes React.js, TypeScript, Redux, Context API, Node.js and Express.js, along with test-driven development using Jest and React Testing Library, and CI/CD automation.',
    'I am experienced in designing and implementing REST APIs, integrating third-party services, and optimizing application performance for better user experience. Component-driven architecture and modular design are my strengths, enabling me to create maintainable and reusable code.',
    'I have a proven track record of delivering high-quality software solutions that meet business requirements and exceed user expectations. I am passionate about learning new technologies and continuously improving my skills.',
    ''
  ],
  stats: [
    { value: '5+', label: 'Years Experience' },
    { value: '100+', label: 'REST APIs Integrated' },
    { value: '1M+', label: 'Users Impacted' },
  ],
}

// icon field references a key resolved to a react-icons component in Skills.jsx
export const skills = [
  { name: 'React.JS', icon: 'react' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'Node.JS', icon: 'nodejs' },
  { name: 'Express.JS', icon: 'express' },
  { name: 'Component Architecture', icon: 'component' },
  { name: 'REST APIs', icon: 'rest' },
  { name: 'Context API', icon: 'context' },
  { name: 'Redux', icon: 'redux' },
  { name: 'HTML5', icon: 'html5' },
  { name: 'CSS3', icon: 'css3' },
  { name: 'Git', icon: 'git' },
]

export const experience = [
  {
    title: 'Associate Consultant',
    company: 'Infosys Limited',
    period: 'June 2025 - Present',
    points: [
      'Lead development of responsive, component-driven React applications using Hooks, Context API, and TypeScript, improving developer productivity by 20% and cutting feature delivery time by 15%.',
      'Optimized application performance through code-splitting, lazy loading, and bundle analysis, cutting initial load time by 35% and improving Core Web Vitals scores by 20%.',
      'Integrated 10+ RESTful APIs with robust error handling and caching, and introduced unit/integration tests with Jest and React Testing Library, raising test coverage to 80% and cutting regressions by 25%.',
      'Collaborated with backend and QA teams and improved CI/CD pipelines, shortening release cycles by 20%.',
    ],
  },
  {
    title: 'System Engineer',
    company: 'Envotions Technology Services India Pvt Ltd',
    period: 'August 2021 - June 2025',
    points: [
      'Rearchitected the frontend stack and implemented performance optimizations, reducing page load times by 30% and improving Core Web Vitals for an application supporting over 1 million users.',
      'Developed customer-facing features that contributed to a 40% increase in platform revenue and a 22% boost in user engagement.',
      'Integrated third-party services and designed REST API contracts to streamline data flow between frontend and backend systems.',
      'Automated build and deployment pipelines with Git workflows and CI tools, shortening release cycles by 40%.',
    ],
  },
]

export const projects = [
  {
    title: 'Legacy-to-Modern Platform Transformation',
    client: 'Northwestern Mutual (US insurance provider)',
    description:
      'Led the end-to-end transformation of a legacy application into a modern React and Node.js stack for a US-based insurance company offering health, term, and other insurance products. Redesigned the UI layer and re-engineered core workflows for a smooth migration path.',
    technologies: ['React.js', 'Node.js', 'REST APIs', 'Legacy Migration'],
    tag: 'Enterprise / Confidential',
  },
  {
    title: 'Voicetube-Campus',
    client: 'Online University Platform',
    description:
      "Built a multi-language online university platform teaching English to students across China, Taiwan, and Japan. Engineered dynamic localization so the entire interface renders in each learner's native language, while course content stays in English.",
    technologies: ['React.js', 'Localization', 'Component Architecture'],
    tag: 'EdTech',
  },
  {
    title: 'E-OTT Platform',
    client: 'Online Video Streaming Service',
    description:
      'Developed a video streaming platform for a US-based OTT service provider, enabling users to stream movies and TV shows on-demand. Implemented adaptive streaming and user authentication for a seamless viewing experience.',
    technologies: ['React.js', 'Node.js', 'Video Streaming', 'Authentication'],
    tag: 'Entertainment',
  }
]

export const education = [
  { degree: "Master's in Computer Science", place: 'Andhra University' },
  { degree: 'B.Sc. in Computer Science', place: 'Andhra University' },
]

export const certifications = [
  'React.js Development Bootcamp — Front-end frameworks and modern JavaScript tooling',
  'CI/CD Fundamentals — Continuous integration and deployment strategies',
]
