import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import {
  mimeForCoverFilename,
  resolveSafeCoverPath,
} from '../../../lib/cover-storage';

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const filename = params.filename ?? '';
  const targetPath = resolveSafeCoverPath(filename);

  if (!targetPath) {
    return new Response('Not Found', { status: 404 });
  }

  try {
    const buffer = await readFile(targetPath);
    return new Response(buffer, {
      status: 200,
      headers: {
        'Content-Type': mimeForCoverFilename(filename),
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch {
    return new Response('Not Found', { status: 404 });
  }
};
