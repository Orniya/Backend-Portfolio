/**
 * Editable Portfolio Data & Links
 * --------------------------------------------------------------------------
 * Update your real URLs, skills, and projects right here.
 * Any link left as an empty string ("") automatically behaves as a clearly
 * labeled placeholder until you paste your real URL.
 */

export const PROFILE_LINKS = {
  email: 'orniyazeidan@gmail.com',
  github: 'https://github.com/Orniya', // Example: 'https://github.com/your-username'
  linkedin: 'https://www.linkedin.com/in/orniya', // Example: 'https://www.linkedin.com/in/your-profile'
  telegramHandle: '@itsniya', // Example: '@orniyazeidan'
  telegramUrl: 'https://t.me/itsniya', // Example: 'https://t.me/your_username'
};

export const SKILLS = [
  {
    index: '01',
    category: 'Languages',
    items: ['JavaScript', 'SQL'],
  },
  {
    index: '02',
    category: 'Backend Development',
    items: ['Node.js', 'Express.js', 'REST API Development'],
  },
  {
    index: '03',
    category: 'Database & ORM',
    items: ['PostgreSQL', 'Prisma ORM'],
  },
  {
    index: '04',
    category: 'Authentication & Security',
    items: [
      'JWT',
      'bcrypt',
      'Authentication',
      'Authorization',
      'Role-Based Access Control (RBAC)',
    ],
  },
  {
    index: '05',
    category: 'Validation',
    items: ['Zod'],
  },
  {
    index: '06',
    category: 'Tools',
    items: ['Git', 'GitHub', 'Postman', 'Swagger'],
  },
];

export const PROJECT_CATEGORIES = [
  {
    id: 'backend',
    label: 'Backend Development',
  },
  {
    id: 'frontend',
    label: 'JavaScript & Frontend',
  },
];

export const PROJECTS = [
  {
    number: '01',
    title: 'KNOWLEDGEHUB',
    category: 'backend',
    categoryLabel: 'Backend Development',
    featured: true,
    description: 'A backend Q&A platform inspired by Stack Overflow.',
    technologies: ['Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'JWT', 'Zod'],
    features: [
      'User authentication and authorization.',
      'Questions and answers.',
      'Tags and categorization.',
      'Voting system.',
      'Comments.',
      'Role-based access control.',
      'API validation and error handling.',
      'Swagger API documentation.',
    ],
    links: [
      {
        label: 'GitHub Repository',
        type: 'primary',
        url: '', // Replace with your KnowledgeHub repo URL
        placeholderName: 'KnowledgeHub GitHub repository URL',
      },
      {
        label: 'API Documentation',
        type: 'secondary',
        url: '', // Replace with your Swagger docs URL
        placeholderName: 'KnowledgeHub Swagger documentation URL',
      },
    ],
  },
  {
    number: '02',
    title: 'STUDENT MANAGEMENT API',
    category: 'backend',
    categoryLabel: 'Backend Development',
    featured: false,
    description: 'A REST API for managing student-related information.',
    technologies: ['Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'JWT'],
    features: [
      'CRUD functionality for student records.',
      'Database relationships modeled with Prisma and PostgreSQL.',
      'User authentication.',
      'Role-based authorization.',
    ],
    links: [
      {
        label: 'GitHub Repository',
        type: 'primary',
        url: '', // Replace with your Student Management API repo URL
        placeholderName: 'Student Management API GitHub repository URL',
      },
    ],
  },
  {
    number: '03',
    title: 'PRODUCT INVENTORY API',
    category: 'backend',
    categoryLabel: 'Backend Development',
    featured: false,
    description: 'A REST API for managing product inventory.',
    technologies: ['Node.js', 'Express.js', 'JavaScript'],
    features: [
      'RESTful API development.',
      'Inventory management operations.',
    ],
    links: [
      {
        label: 'GitHub Repository',
        type: 'primary',
        url: '', // Replace with your Product Inventory API repo URL
        placeholderName: 'Product Inventory API GitHub repository URL',
      },
    ],
  },
  {
    number: '04',
    title: 'NEXUS JS TASK MANAGER',
    category: 'frontend',
    categoryLabel: 'JavaScript & Frontend',
    featured: false,
    description: 'A JavaScript task management application.',
    technologies: ['JavaScript'],
    features: [
      'JavaScript functionality.',
      'DOM manipulation.',
      'Task management.',
      'Frontend implementation.',
    ],
    links: [
      {
        label: 'GitHub Repository',
        type: 'primary',
        url: '', // Replace with your Nexus JS Task Manager repo URL
        placeholderName: 'Nexus JS Task Manager GitHub repository URL',
      },
      {
        label: 'Live Demo',
        type: 'secondary',
        url: '', // Replace with your deployed demo URL
        placeholderName: 'Nexus JS Task Manager live demo URL',
      },
    ],
  },
];
