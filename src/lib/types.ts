export interface Question {
  id: string;
  section: number;
  number: number;
  title: string;
  prompt: string;
  tags: string[];
  suggestedSources: string[];
  outlineSections: string[];
  category: string;
}

export interface Answer {
  questionId: string;
  content: string;
  lastSaved: Date;
}

export interface ReviewComment {
  id: string;
  author: string;
  role: string;
  timestamp: Date;
  content: string;
  responses?: ReviewComment[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ContextSource {
  id: string;
  name: string;
  type: 'API' | 'Connector' | 'Search' | 'SQL';
  status: 'active' | 'inactive';
}

export interface ReviewStage {
  id: string;
  name: string;
  duration: string;
  order: number;
}
