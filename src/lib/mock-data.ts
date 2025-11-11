import { Question, ContextSource, ReviewStage, ReviewComment, ChatMessage } from './types';

export const mockQuestions: Question[] = [
  {
    id: '1.1',
    section: 1,
    number: 1,
    title: 'AI System Identification',
    prompt: 'Describe the AI systems or capabilities that this proposal will create or significantly modify. Include the intended use case and expected impact.',
    tags: ['AI systems', 'identification', 'core'],
    suggestedSources: ['GitHub', 'Knowledge base'],
    outlineSections: ['System description', 'Capabilities', 'Use case', 'Expected impact'],
    category: 'AI governance',
  },
  {
    id: '1.2',
    section: 1,
    number: 2,
    title: 'Project Stakeholders',
    prompt: 'Who are the key stakeholders for this project? Include internal teams, external partners, and end users.',
    tags: ['stakeholders', 'team', 'collaboration'],
    suggestedSources: ['LinkedIn', 'Knowledge base'],
    outlineSections: ['Internal stakeholders', 'External partners', 'End users'],
    category: 'Operations',
  },
  {
    id: '1.3',
    section: 1,
    number: 3,
    title: 'Roles & Responsibilities',
    prompt: 'Define the roles and responsibilities for this implementation. Who will be responsible for development, deployment, and ongoing maintenance?',
    tags: ['roles', 'responsibilities', 'team'],
    suggestedSources: ['Knowledge base'],
    outlineSections: ['Development roles', 'Deployment responsibilities', 'Maintenance team'],
    category: 'Operations',
  },
  {
    id: '2.1',
    section: 2,
    number: 1,
    title: 'Data Stewardship',
    prompt: 'Who is responsible for the data used in this AI system? Describe the data governance structure.',
    tags: ['data', 'stewardship', 'governance'],
    suggestedSources: ['Knowledge base', 'Analytics warehouse'],
    outlineSections: ['Data owners', 'Governance structure', 'Compliance requirements'],
    category: 'Data & Privacy',
  },
  {
    id: '2.2',
    section: 2,
    number: 2,
    title: 'Dataset Description',
    prompt: 'Provide a detailed description of the datasets that will be used. Include data sources, types, and sensitivity levels.',
    tags: ['datasets', 'data sources', 'privacy'],
    suggestedSources: ['Analytics warehouse', 'GitHub'],
    outlineSections: ['Data sources', 'Data types', 'Sensitivity classification', 'Access controls'],
    category: 'Data & Privacy',
  },
];

export const mockContextSources: ContextSource[] = [
  {
    id: '1',
    name: 'GitHub repository',
    type: 'API',
    status: 'active',
  },
  {
    id: '2',
    name: 'LinkedIn company page',
    type: 'Connector',
    status: 'active',
  },
  {
    id: '3',
    name: 'Knowledge base',
    type: 'Search',
    status: 'active',
  },
  {
    id: '4',
    name: 'Analytics warehouse',
    type: 'SQL',
    status: 'inactive',
  },
];

export const mockReviewStages: ReviewStage[] = [
  {
    id: '1',
    name: 'Legal review',
    duration: '48h',
    order: 1,
  },
  {
    id: '2',
    name: 'Data governance',
    duration: '72h',
    order: 2,
  },
  {
    id: '3',
    name: 'Executive sign-off',
    duration: '24h',
    order: 3,
  },
];

export const mockReviewComments: ReviewComment[] = [
  {
    id: '1',
    author: 'Sarah Chen',
    role: 'Legal',
    timestamp: new Date('2024-01-15T10:30:00'),
    content: 'Please clarify the data retention policy for this system.',
    responses: [
      {
        id: '1-1',
        author: 'Alex Kim',
        role: 'Author',
        timestamp: new Date('2024-01-15T14:20:00'),
        content: 'Added section on data retention - we follow the standard 90-day policy for temporary data.',
      },
    ],
  },
  {
    id: '2',
    author: 'Marcus Johnson',
    role: 'Data Governance',
    timestamp: new Date('2024-01-16T09:15:00'),
    content: 'The PII handling section needs more detail about encryption at rest.',
  },
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    role: 'assistant',
    content: 'Hello! I can help you answer this question. Would you like me to generate an outline or summarize relevant sources?',
    timestamp: new Date('2024-01-15T10:00:00'),
  },
  {
    id: '2',
    role: 'user',
    content: 'Generate an outline for me',
    timestamp: new Date('2024-01-15T10:01:00'),
  },
  {
    id: '3',
    role: 'assistant',
    content: `I've generated an outline based on the suggested sections:

1. System description - Describe the AI system at a high level
2. Capabilities - List the key capabilities and features
3. Use case - Explain the intended use case
4. Expected impact - Describe the expected outcomes and benefits

Would you like me to expand on any of these sections?`,
    timestamp: new Date('2024-01-15T10:01:30'),
  },
];
