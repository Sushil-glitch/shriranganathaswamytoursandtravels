import { business, destinations, photos, services, site } from '../src/config/site.config.js';

const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v != null && (!Array.isArray(v) || v.length)));

function siteUrl() {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = process.env.SITE_URL || site.url || (vercel && `https://${vercel}`);
  return url ? url.replace(/\/$/, '') : null;
}

function structuredData(url, image) {
  return {
    '@context': 'https://schema.org',
    ...clean({
      '@type': ['LocalBusiness', 'TravelAgency'],
      '@id': url && `${url}/#business`,
      name: business.name,
      description: site.description,
      url,
      image,
      telephone: business.phone,
      email: business.email,
      openingHours: business.hours?.schema,
      sameAs: business.social.map((s) => s.url).filter(Boolean),
      areaServed: ['Bengaluru', ...destinations.map((d) => d.name)],
      address: clean({
        '@type': 'PostalAddress',
        streetAddress: business.address?.street,
        addressLocality: business.city,
        addressRegion: business.state,
        postalCode: business.address?.postalCode,
        addressCountry: business.country,
      }),
      makesOffer: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.text } })),
    }),
  };
}

/** Builds SEO tags, sitemap.xml and robots.txt from site.config.js. */
export default function seo() {
  const url = siteUrl();
  let isSsr = false;
  return {
    name: 'site-seo',
    configResolved(config) {
      isSsr = Boolean(config.build.ssr);
      if (config.command === 'build' && !isSsr && !url) {
        config.logger.warn('No site URL set: canonical link and sitemap.xml are skipped. Set site.url in site.config.js.');
      }
    },
    transformIndexHtml() {
      const image = `${url ?? ''}/photos/share.jpg`;
      const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' });
      return [
        { tag: 'title', children: site.title, injectTo: 'head' },
        meta({ name: 'description', content: site.description }),
        meta({ name: 'theme-color', content: '#123D35' }),
        meta({ property: 'og:type', content: 'website' }),
        meta({ property: 'og:site_name', content: business.name }),
        meta({ property: 'og:title', content: site.title }),
        meta({ property: 'og:description', content: site.description }),
        meta({ property: 'og:locale', content: 'en_IN' }),
        meta({ property: 'og:image', content: image }),
        meta({ property: 'og:image:width', content: '1200' }),
        meta({ property: 'og:image:height', content: '630' }),
        meta({ property: 'og:image:alt', content: photos.heroMunnar.alt }),
        meta({ name: 'twitter:card', content: 'summary_large_image' }),
        ...(url
          ? [meta({ property: 'og:url', content: `${url}/` }), { tag: 'link', attrs: { rel: 'canonical', href: `${url}/` }, injectTo: 'head' }]
          : []),
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(structuredData(url, image)).replace(/</g, '\\u003c'),
          injectTo: 'head',
        },
      ];
    },
    generateBundle() {
      if (isSsr) return;
      const emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source });
      emit('robots.txt', `User-agent: *\nAllow: /\n${url ? `\nSitemap: ${url}/sitemap.xml\n` : ''}`);
      if (url) {
        const today = new Date().toISOString().slice(0, 10);
        emit('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${url}/</loc>\n    <lastmod>${today}</lastmod>\n  </url>\n</urlset>\n`);
      }
    },
  };
}
