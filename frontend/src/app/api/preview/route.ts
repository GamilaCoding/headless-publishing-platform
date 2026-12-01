import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get('secret');
  const slug = searchParams.get('slug');
  const locale = searchParams.get('locale') || 'en';

  const previewSecret = process.env.PREVIEW_SECRET || 'editorial-preview-secret-key-2026';

  // Check the secret
  if (secret !== previewSecret) {
    return new Response('Invalid preview authorization token', { status: 401 });
  }

  // Enable Draft Mode by setting the cookie
  const draft = await draftMode();
  draft.enable();

  // Redirect to the article path or home
  if (slug) {
    redirect(`/${locale}/articles/${slug}`);
  }

  redirect(`/${locale}`);
}
