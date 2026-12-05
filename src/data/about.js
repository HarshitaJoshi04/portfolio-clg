// Editable About Me & Working Approach content.
import resumePdf from '../assets/resume.pdf'

export const aboutContent = {
  kicker: 'ABOUT',
  headingLead: 'Computer science student',
  headingAccent: '& web developer.',
  intro:
    "I'm Harshita Joshi, a 4th-year B.Tech Computer Science student at Birla Institute Of Applied Sciences. I like building web apps that are simple, fast, and useful, whether it's a full-stack product or a small AI-powered tool.",
  focusNote:
    'I care about clean code, clear interfaces, and learning something new with every project.',
  education: {
    degree: 'B.Tech in Computer Science',
    college: 'Birla Institute Of Applied Sciences',
    startYear: '2023',
    endYear: '2027',
  },
  skills: [
    'React',
    'Next.js',
    'Node.js',
    'MongoDB',
    'Tailwind CSS',
    'AI / LLM Integration',
  ],
  interests: [
    'AI & LLM Integration',
    'Workflow Automation',
    'Full-Stack Development',
    'Interactive Web Craft',
    'Web Performance Optimization',


  ],
  approaches: [
    {
      number: '01',
      title: 'Learn by Building',
      description:
        'I pick up new tools by turning ideas into real projects, from class assignments to personal experiments.',
    },
    {
      number: '02',
      title: 'Full-Stack Execution',
      description:
        'I work across the stack with React, Node.js, and databases to ship complete, working products.',
    },
    {
      number: '03',
      title: 'Practical AI & Automation',
      description:
        'I like using AI and automation where they genuinely save time or make an experience better.',
    },
  ],
  resumeUrl: resumePdf,
}
