
import { projects as fallbackProjects, type Project } from '../data/projects';

const DIRECTUS_URL = import.meta.env.DIRECTUS_URL;
const DIRECTUS_TOKEN = import.meta.env.DIRECTUS_TOKEN;

interface DirectusProject {
  title: string;
  slug: string;
  category: string | null;
  description: string | null;
  technologies: string[] | null;
  featured: boolean | null;
  status: 'draft' | 'published';
  development_status: 'development' | 'completed' | null;
  live_url: string | null;
  github_url: string | null;
}

interface DirectusResponse {
  data: DirectusProject[];
}

export async function getProjects(): Promise<Project[]> {
  if (!DIRECTUS_URL || !DIRECTUS_TOKEN) {
    console.warn(
      '[AI Studio] DIRECTUS_URL or DIRECTUS_TOKEN not configured — using local fallback projects.',
    );
    return fallbackProjects;
  }

  try {
    const url = new URL('/items/mainkode_projects', DIRECTUS_URL);

    url.searchParams.set('limit', '-1');
    url.searchParams.set('filter[status][_eq]', 'published');
    url.searchParams.set(
      'fields',
      'title,slug,category,description,technologies,featured,status,development_status,live_url,github_url',
    );
    url.searchParams.set('sort', 'title');

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${DIRECTUS_TOKEN}`,
      },
    });

    if (!response.ok) {
      console.warn(
        `[AI Studio] Directus responded with HTTP ${response.status} — using local fallback projects.`,
      );
      return fallbackProjects;
    }

    const result = (await response.json()) as DirectusResponse;

    return result.data.map((item) => ({
      slug: item.slug,
      title: item.title,
      category: item.category || 'Web Development',
      description: item.description || '',
      technologies: Array.isArray(item.technologies)
        ? item.technologies
        : [],
      featured: item.featured ?? false,
      status: item.development_status ?? 'development',
      demoUrl: item.live_url || undefined,
      githubUrl: item.github_url || undefined,
    }));
  } catch (error) {
    console.warn(
      '[AI Studio] Failed to reach Directus — using local fallback projects:',
      error,
    );
    return fallbackProjects;
  }
}
