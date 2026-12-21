import { NextResponse } from 'next/server';
import { createContactFormToken, getContactFormSecret } from '@/lib/contact-spam';

// A fresh token on every request: never cache it.
export const dynamic = 'force-dynamic';

/**
 * The contact form fetches a signed token when the page loads and sends it
 * back with the form (see lib/contact-spam.ts). Without a signing key the
 * token is null and the form API skips the token checks.
 */
export async function GET() {
  const secret = getContactFormSecret();
  return NextResponse.json(
    { token: secret ? createContactFormToken(secret) : null },
    { headers: { 'Cache-Control': 'no-store, max-age=0' } }
  );
}
