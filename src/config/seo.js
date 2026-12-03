const seo = {
    home: {
        title: 'Nicholas C. Taylor | Full-Stack Software Engineer',
        description: 'Full-stack software engineer with six years of professional IT experience, specializing in Angular, TypeScript, Node.js, and modern web development.',
        path: '/'
    },
    projects: {
        title: 'Software Engineering Projects | Nicholas C. Taylor',
        description: 'Explore my full-stack software projects, featuring modern web applications, responsive interfaces, backend APIs, and practical engineering solutions.',
        path: '/projects'
    },
    skills: {
        title: 'Technical Skills & Capabilities | Nicholas C. Taylor',
        description: 'Explore my technical skills in Angular, TypeScript, Node.js, Express, API development, application architecture, and enterprise IT operations.',
        path: '/skills'
    },
    about: {
        title: 'About Me | Nicholas C. Taylor, Software Engineer',
        description: 'Learn about my six years of professional IT experience, career progression, engineering philosophy, and journey into full-stack software development.',
        path: '/about'
    },
    contact: {
        title: 'Contact | Nicholas C. Taylor, Software Engineer',
        description: 'Connect with Nicholas C. Taylor for software engineering opportunities, full-stack development roles, professional networking, and project collaborations.',
        path: '/contact'
    },
    notFound: {
        title: 'Page Not Found | Nicholas C. Taylor',
        description: 'The requested page could not be found.',
        robots: 'noindex, nofollow'
    },
    error: {
        title: 'Server Error | Nicholas C. Taylor',
        description: 'The page is temporarily unavailable. Please try again later.',
        robots: 'noindex, nofollow'
    }
};

function getSiteUrl() {
    if (!process.env.SITE_URL) return null;
    const url = new URL(process.env.SITE_URL);
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password ||
        url.pathname !== '/' || url.search || url.hash) {
        throw new Error('SITE_URL must be an absolute HTTP(S) origin without credentials, a path, query, or fragment.');
    }
    return url.origin;
}

export const siteUrl = getSiteUrl();

function getImageUrl(image) {
    if (!image) return null;
    const url = siteUrl ? new URL(image, `${siteUrl}/`) : new URL(image);
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) {
        throw new Error('SEO_IMAGE_URL must be an HTTP(S) URL or a path relative to SITE_URL.');
    }
    return url.href;
}

const image = process.env.SEO_IMAGE_URL || (siteUrl ? '/images/hero_section_image.webp' : null);
const imageUrl = getImageUrl(image);

export function getMetadata(page = 'home', overrides = {}) {
    const metadata = { ...seo.home, robots: 'index, follow', ...seo[page], ...overrides };
    return {
        ...metadata,
        canonicalUrl: siteUrl && metadata.path ? new URL(metadata.path, `${siteUrl}/`).href : null,
        imageUrl,
        imageAlt: process.env.SEO_IMAGE_ALT || 'Nicholas C. Taylor — Full-Stack Software Engineer'
    };
}

export default seo;
