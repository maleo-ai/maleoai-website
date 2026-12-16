import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { SignJWT, jwtVerify } from 'jose';

const getSecret = () => new TextEncoder().encode(process.env.JWT_SECRET);
export const COOKIE_NAME = 'admin_token';

export async function signAdminToken() {
  return new SignJWT({ role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('8h')
    .sign(getSecret());
}

export async function verifyAdminToken(token) {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload;
  } catch {
    return null;
  }
}

export function checkPassword(input) {
  // An unset password must never match a missing input
  return Boolean(process.env.ADMIN_PASSWORD) && input === process.env.ADMIN_PASSWORD;
}

// Middleware only guards /admin pages, so every /api/admin handler calls this first.
// Returns a 401 response to send back, or null when the caller is logged in.
export async function requireAdmin() {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (token && (await verifyAdminToken(token))) return null;
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}
