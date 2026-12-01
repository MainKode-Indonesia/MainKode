export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  coverUrl: string;
  technologies: string[];
  featured: boolean;
  status: 'development' | 'completed';
  cmsStatus?: 'draft' | 'published';
  demoUrl?: string;
  githubUrl?: string;
  authorId?: string;
  updatedAt?: string;
}

export const PROJECT_CONSTRAINTS = {
  SLUG_PATTERN: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  MAX_SLUG_LENGTH: 100,
  MAX_TITLE_LENGTH: 120,
  MAX_CATEGORY_LENGTH: 80,
  MAX_DESCRIPTION_LENGTH: 2000,
  MAX_COVER_URL_LENGTH: 1000,
  MAX_URL_LENGTH: 500,
  MAX_TECHNOLOGIES: 15,
} as const;
