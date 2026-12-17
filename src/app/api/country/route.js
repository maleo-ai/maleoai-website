// Vercel works the country out from the visitor's IP address. It is not stored.
export function GET(request) {
  return Response.json({ country: request.headers.get('x-vercel-ip-country') });
}
