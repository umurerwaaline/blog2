export interface Comment {
  id: string;
  author: string;
  text: string;
  timestamp: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: 'Learning' | 'Projects' | 'Personal' | 'Tech';
  excerpt: string;
  content: string;
  date: string;
  icon: string;
  readTime: string;
  likes: number;
  tags: string[];
}

export interface StudyItem {
  id: string;
  title: string;
  description: string;
  details: string[];
  icon: string;
  colorClass: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tech: string[];
  emoji: string;
  colorClass: string;
  demoUrl?: string;
  highlights: string[];
}
