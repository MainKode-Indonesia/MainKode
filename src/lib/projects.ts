import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type DocumentData,
} from 'firebase/firestore';
import {
  PROJECT_CONSTRAINTS,
  type Project,
} from '../data/projects';
import { auth, db, handleFirestoreError, OperationType } from './firebase';

const PROJECTS_COLLECTION = 'projects';

interface FirestoreProjectDoc {
  slug: string;
  title: string;
  category: string;
  description: string;
  coverUrl: string;
  technologies: string[];
  featured: boolean;
  status: 'draft' | 'published';
  developmentStatus: 'development' | 'completed';
  demoUrl?: string;
  githubUrl?: string;
  authorId: string;
}

function mapDocToProject(data: DocumentData): Project {
  return {
    slug: String(data.slug ?? ''),
    title: String(data.title ?? ''),
    category: String(data.category ?? 'Web Development'),
    description: String(data.description ?? ''),
    coverUrl: String(data.coverUrl ?? ''),
    technologies: Array.isArray(data.technologies)
      ? data.technologies.filter((t): t is string => typeof t === 'string')
      : [],
    featured: Boolean(data.featured),
    status: data.developmentStatus === 'completed' ? 'completed' : 'development',
    cmsStatus: data.status === 'draft' ? 'draft' : 'published',
    demoUrl: typeof data.demoUrl === 'string' && data.demoUrl ? data.demoUrl : undefined,
    githubUrl:
      typeof data.githubUrl === 'string' && data.githubUrl ? data.githubUrl : undefined,
    authorId: typeof data.authorId === 'string' ? data.authorId : undefined,
    updatedAt:
      data.updatedAt && typeof (data.updatedAt as { toDate?: () => Date }).toDate === 'function'
        ? (data.updatedAt as { toDate: () => Date }).toDate().toISOString()
        : undefined,
  };
}

export async function getPublishedProjects(): Promise<Project[]> {
  try {
    const q = query(
      collection(db, PROJECTS_COLLECTION),
      where('status', '==', 'published'),
    );
    const snapshot = await getDocs(q);

    return snapshot.docs
      .map((docSnap) => mapDocToProject(docSnap.data()))
      .sort((a, b) => a.title.localeCompare(b.title));
  } catch (error) {
    console.warn('[Firebase] Failed to load published projects:', error);
    return [];
  }
}

export async function getPublishedProjectBySlug(
  slug: string,
): Promise<Project | null> {
  if (!PROJECT_CONSTRAINTS.SLUG_PATTERN.test(slug)) {
    return null;
  }

  try {
    const q = query(
      collection(db, PROJECTS_COLLECTION),
      where('slug', '==', slug),
      where('status', '==', 'published'),
      limit(1),
    );
    const snap = await getDocs(q);

    if (!snap.empty) {
      return mapDocToProject(snap.docs[0].data());
    }

    return null;
  } catch (error) {
    console.warn(`[Firebase] Failed to lookup project "${slug}":`, error);
    return null;
  }
}

export async function ensureVerifiedAuthToken(): Promise<void> {
  const user = auth.currentUser;
  if (!user) return;
  if (user.emailVerified) {
    const tokenResult = await user.getIdTokenResult();
    if (tokenResult.claims.email_verified !== true) {
      await user.getIdToken(true);
    }
  }
}

export async function getAllProjectsForAdmin(): Promise<Project[]> {
  await ensureVerifiedAuthToken();
  const user = auth.currentUser;

  try {
    const snapshot = await getDocs(collection(db, PROJECTS_COLLECTION));
    return snapshot.docs
      .map((docSnap) => mapDocToProject(docSnap.data()))
      .sort((a, b) => a.title.localeCompare(b.title));
  } catch (error) {
    // Secondary admins registered in /admins/{uid} cannot run unfiltered list due to
    // Firestore rules Cost-Optimization Clause, so query published + own drafts if registered.
    if (user) {
      try {
        const adminDoc = await getDoc(doc(db, 'admins', user.uid));
        if (adminDoc.exists()) {
          const [pubSnap, ownSnap] = await Promise.all([
            getDocs(
              query(
                collection(db, PROJECTS_COLLECTION),
                where('status', '==', 'published'),
              ),
            ),
            getDocs(
              query(
                collection(db, PROJECTS_COLLECTION),
                where('authorId', '==', user.uid),
              ),
            ),
          ]);
          const bySlug = new Map<string, Project>();
          for (const docSnap of [...pubSnap.docs, ...ownSnap.docs]) {
            const mapped = mapDocToProject(docSnap.data());
            if (mapped.slug) {
              bySlug.set(mapped.slug, mapped);
            }
          }
          return Array.from(bySlug.values()).sort((a, b) =>
            a.title.localeCompare(b.title),
          );
        }
      } catch {
        // Fall through to structured Firestore error reporting below
      }
    }
    handleFirestoreError(error, OperationType.LIST, PROJECTS_COLLECTION);
  }
}

export interface ProjectInput {
  slug: string;
  title: string;
  category: string;
  description: string;
  coverUrl: string;
  technologies: string[];
  featured: boolean;
  cmsStatus: 'draft' | 'published';
  status: 'development' | 'completed';
  demoUrl?: string;
  githubUrl?: string;
}

export function validateProjectInput(input: ProjectInput): string | null {
  const slug = input.slug.trim();
  const title = input.title.trim();
  const category = input.category.trim();
  const description = input.description.trim();
  const coverUrl = input.coverUrl.trim();
  const demoUrl = input.demoUrl?.trim() ?? '';
  const githubUrl = input.githubUrl?.trim() ?? '';

  if (!slug || slug.length > PROJECT_CONSTRAINTS.MAX_SLUG_LENGTH) {
    return `Slug wajib diisi (maksimal ${PROJECT_CONSTRAINTS.MAX_SLUG_LENGTH} karakter).`;
  }
  if (!PROJECT_CONSTRAINTS.SLUG_PATTERN.test(slug)) {
    return 'Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung (-).';
  }
  if (!title || title.length > PROJECT_CONSTRAINTS.MAX_TITLE_LENGTH) {
    return `Judul wajib diisi (maksimal ${PROJECT_CONSTRAINTS.MAX_TITLE_LENGTH} karakter).`;
  }
  if (!category || category.length > PROJECT_CONSTRAINTS.MAX_CATEGORY_LENGTH) {
    return `Kategori wajib diisi (maksimal ${PROJECT_CONSTRAINTS.MAX_CATEGORY_LENGTH} karakter).`;
  }
  if (!description || description.length > PROJECT_CONSTRAINTS.MAX_DESCRIPTION_LENGTH) {
    return `Deskripsi wajib diisi (maksimal ${PROJECT_CONSTRAINTS.MAX_DESCRIPTION_LENGTH} karakter).`;
  }
  if (!coverUrl || coverUrl.length > PROJECT_CONSTRAINTS.MAX_COVER_URL_LENGTH) {
    return `URL Cover wajib diisi (maksimal ${PROJECT_CONSTRAINTS.MAX_COVER_URL_LENGTH} karakter).`;
  }
  if (
    !coverUrl.startsWith('/') &&
    !coverUrl.startsWith('https://') &&
    !coverUrl.startsWith('http://')
  ) {
    return 'Cover harus berupa gambar yang diunggah atau URL http(s) yang valid.';
  }
  if (input.technologies.length > PROJECT_CONSTRAINTS.MAX_TECHNOLOGIES) {
    return `Maksimal ${PROJECT_CONSTRAINTS.MAX_TECHNOLOGIES} teknologi.`;
  }
  if (demoUrl.length > PROJECT_CONSTRAINTS.MAX_URL_LENGTH) {
    return `Live Demo URL maksimal ${PROJECT_CONSTRAINTS.MAX_URL_LENGTH} karakter.`;
  }
  if (demoUrl && !demoUrl.startsWith('https://') && !demoUrl.startsWith('http://')) {
    return 'Live Demo URL harus diawali https:// atau http://.';
  }
  if (githubUrl.length > PROJECT_CONSTRAINTS.MAX_URL_LENGTH) {
    return `GitHub URL maksimal ${PROJECT_CONSTRAINTS.MAX_URL_LENGTH} karakter.`;
  }
  if (githubUrl && !githubUrl.startsWith('https://') && !githubUrl.startsWith('http://')) {
    return 'GitHub URL harus diawali https:// atau http://.';
  }

  return null;
}

export async function createProjectInFirestore(
  input: ProjectInput,
): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Silakan login sebagai admin terlebih dahulu.');
  }
  await ensureVerifiedAuthToken();

  const validationError = validateProjectInput(input);
  if (validationError) {
    throw new Error(validationError);
  }

  const slug = input.slug.trim();
  const path = `${PROJECTS_COLLECTION}/${slug}`;

  const payload: Omit<FirestoreProjectDoc, 'demoUrl' | 'githubUrl'> & {
    demoUrl?: string;
    githubUrl?: string;
    createdAt: ReturnType<typeof serverTimestamp>;
    updatedAt: ReturnType<typeof serverTimestamp>;
  } = {
    slug,
    title: input.title.trim(),
    category: input.category.trim(),
    description: input.description.trim(),
    coverUrl: input.coverUrl.trim(),
    technologies: input.technologies
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, PROJECT_CONSTRAINTS.MAX_TECHNOLOGIES),
    featured: Boolean(input.featured),
    status: input.cmsStatus,
    developmentStatus: input.status,
    authorId: user.uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (input.demoUrl?.trim()) {
    payload.demoUrl = input.demoUrl.trim();
  }
  if (input.githubUrl?.trim()) {
    payload.githubUrl = input.githubUrl.trim();
  }

  try {
    await setDoc(doc(db, PROJECTS_COLLECTION, slug), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateProjectInFirestore(
  slug: string,
  input: ProjectInput,
): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Silakan login sebagai admin terlebih dahulu.');
  }
  await ensureVerifiedAuthToken();

  const validationError = validateProjectInput({ ...input, slug });
  if (validationError) {
    throw new Error(validationError);
  }

  const path = `${PROJECTS_COLLECTION}/${slug}`;
  const updatePayload: Record<string, unknown> = {
    title: input.title.trim(),
    category: input.category.trim(),
    description: input.description.trim(),
    coverUrl: input.coverUrl.trim(),
    technologies: input.technologies
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, PROJECT_CONSTRAINTS.MAX_TECHNOLOGIES),
    featured: Boolean(input.featured),
    status: input.cmsStatus,
    developmentStatus: input.status,
    demoUrl: input.demoUrl?.trim() ?? '',
    githubUrl: input.githubUrl?.trim() ?? '',
    updatedAt: serverTimestamp(),
  };

  try {
    await updateDoc(doc(db, PROJECTS_COLLECTION, slug), updatePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteProjectInFirestore(slug: string): Promise<void> {
  await ensureVerifiedAuthToken();
  const path = `${PROJECTS_COLLECTION}/${slug}`;
  try {
    await deleteDoc(doc(db, PROJECTS_COLLECTION, slug));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
