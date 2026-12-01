import { revalidateTag, revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    const secret = process.env.REVALIDATE_SECRET || 'secret-revalidation-token-publishing-2026';

    if (authHeader !== `Bearer ${secret}`) {
      return NextResponse.json({ message: 'Unauthorized webhook request' }, { status: 401 });
    }

    const body = (await request.json()) as {
      model?: string;
      entry?: { slug?: string };
    };
    const model = body.model;
    const entry = body.entry;

    revalidateTag('articles', 'max');
    if (entry?.slug) {
      revalidateTag(`article-${entry.slug}`, 'max');
      revalidatePath(`/en/articles/${entry.slug}`);
      revalidatePath(`/ar/articles/${entry.slug}`);
      revalidatePath(`/it/articles/${entry.slug}`);
    }

    revalidatePath('/en');
    revalidatePath('/ar');
    revalidatePath('/it');

    return NextResponse.json({
      revalidated: true,
      timestamp: Date.now(),
      model,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { message: 'Error triggering on-demand revalidation', error: message },
      { status: 500 }
    );
  }
}
