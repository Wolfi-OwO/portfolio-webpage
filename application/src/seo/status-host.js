// status.woofi-developments.at serves one static bundle for every path. Its two real pages need their own title,
// description and canonical before any script runs, and a sitemap that is not the www one.
const ORIGIN = 'https://status.woofi-developments.at';

export const STATUS_PAGES = {
    '/': {
        title: 'Service status - Woofi Developments',
        description:
            'Live uptime for NetViz, Burrow, Metrion, Kontor, nutrilens and the Woofi Developments website.',
    },
    '/incidents': {
        title: 'Incident history - Woofi Developments',
        description:
            'Past outages of NetViz, Burrow, Metrion, Kontor, nutrilens and the Woofi Developments website, with start and duration.',
    },
};

export const isStatusHost = (req) => /^status\./i.test(req.hostname);

export function renderStatusPage(template, requested) {
    // The path written into the HTML is our own key, never the request's string.
    const [path, page] = Object.entries(STATUS_PAGES).find(([key]) => key === requested) ?? [];
    // Any other path shows the overview again: keep those copies out of the index.
    if (!page) return template.replace('content="index, follow"', 'content="noindex, follow"');
    return template
        .replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
        .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/g, `$1${page.description}$2`)
        .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${page.title}$2`)
        .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${ORIGIN}${path}$2`)
        .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${ORIGIN}${path}$2`);
}

export function statusSitemap() {
    const urls = Object.keys(STATUS_PAGES)
        .map((path) => `  <url><loc>${ORIGIN}${path}</loc></url>`)
        .join('\n');
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export const statusRobots = () => `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`;
