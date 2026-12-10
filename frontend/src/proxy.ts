// Proxy Next.js exécuté pour les chemins du matcher. Émet un nonce propre à la requête et applique la même CSP au rendu et à la réponse.

import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const isProduction = process.env.NODE_ENV === 'production';

// Extrait uniquement origine, port compris, à partir de l’URL configurée de l’API. La CSP travaille sur des origines.
function getApiOrigin(): string | null {
  // Adresse d’API fournie au build. Cette valeur publique est visible dans le client.
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) return null;

  try {
    return new URL(apiUrl).origin;
  } catch {
    return null;
  }
}

// Construit la politique à partir du nonce et de l’environnement, puis transmet les en-têtes nécessaires au moteur de rendu et au navigateur.
export function proxy(request: NextRequest) {
  // Valeur aléatoire propre à cette requête, réutilisée pour autoriser les scripts du rendu correspondant.
  const nonce = Buffer.from(randomUUID()).toString('base64');
  const apiOrigin = getApiOrigin();
  // Chaque directive borne les ressources admises pour son type. Le nonce de la requête est interpolé dans la directive des scripts.
  const policy = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isProduction ? '' : " 'unsafe-eval'"}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://images.unsplash.com https://randomuser.me",
    "font-src 'self' data:",
    `connect-src 'self'${apiOrigin ? ` ${apiOrigin}` : ''}`,
    "media-src 'self'",
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    "object-src 'none'",
    "frame-src 'none'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    ...(isProduction && apiOrigin?.startsWith('https://') ? ['upgrade-insecure-requests'] : []),
  ].join('; ');

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('Content-Security-Policy', policy);
  requestHeaders.set('x-nonce', nonce);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set('Content-Security-Policy', policy);
  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
