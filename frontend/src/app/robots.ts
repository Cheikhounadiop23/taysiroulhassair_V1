// Construit le fichier robots.txt de Next.js. Les directives s’adressent aux robots d’indexation. Les droits d’accès sont vérifiés dans l’API.

import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/'],
    },
    sitemap: 'https://daara-taysiroul-hassir.sn/sitemap.xml',
  };
}
