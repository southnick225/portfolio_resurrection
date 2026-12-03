import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { execFileSync } from 'node:child_process';
import ejs from 'ejs';

process.env.SITE_URL = 'https://portfolio.example';
process.env.SEO_IMAGE_URL = '/images/hero_section_image.webp';
const { default: app } = await import('../src/app.js');
const { default: seo, getMetadata } = await import('../src/config/seo.js');
const { default: projects } = await import('../data/skillsProjects.json', { with: { type: 'json' } });

function checkMetadata(html, metadata, canonicalPath) {
    for (const [pattern, count] of [
        [/<title>/g, 1], [/name="description"/g, 1], [/name="robots"/g, 1],
        [/property="og:title"/g, 1], [/property="og:description"/g, 1],
        [/property="og:image"/g, 1], [/name="twitter:card"/g, 1],
        [/name="twitter:title"/g, 1], [/name="twitter:description"/g, 1],
        [/name="twitter:image"/g, 1], [/rel="canonical"/g, canonicalPath ? 1 : 0],
        [/property="og:url"/g, canonicalPath ? 1 : 0]
    ]) assert.equal([...html.matchAll(pattern)].length, count, String(pattern));
    assert.ok(html.includes(`<title>${ejs.escapeXML(metadata.title)}</title>`));
    for (const name of ['property="og:title"', 'name="twitter:title"']) {
        assert.ok(html.includes(`${name} content="${ejs.escapeXML(metadata.title)}"`));
    }
    for (const name of ['name="description"', 'property="og:description"', 'name="twitter:description"']) {
        assert.ok(html.includes(`${name} content="${ejs.escapeXML(metadata.description)}"`));
    }
    assert.ok(html.includes('content="https://portfolio.example/images/hero_section_image.webp"'));
    if (canonicalPath) {
        assert.ok(html.includes(`rel="canonical" href="https://portfolio.example${canonicalPath}"`));
        assert.ok(html.includes(`property="og:url" content="https://portfolio.example${canonicalPath}"`));
    }
}

test('server-rendered SEO across pages, case studies, and errors', async t => {
    const server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');
    t.after(() => new Promise(resolve => server.close(resolve)));
    const base = `http://127.0.0.1:${server.address().port}`;
    for (const key of ['home', 'projects', 'skills', 'about', 'contact']) {
        await t.test(key, async () => {
            const response = await fetch(`${base}${seo[key].path}?tracking=ignored`, { headers: { Host: 'untrusted.example' } });
            assert.equal(response.status, 200);
            const html = await response.text();
            checkMetadata(html, seo[key], seo[key].path);
            assert.ok(!html.includes('untrusted.example'));
            assert.ok(html.includes('name="robots" content="index, follow"'));
        });
    }
    for (const project of projects) {
        await t.test(`project ${project.id}`, async () => {
            const path = `/projects/${project.id}`;
            const response = await fetch(`${base}${path}`);
            assert.equal(response.status, 200);
            checkMetadata(await response.text(), { title: `${project.title} | Nicholas C. Taylor`, description: project.description }, path);
        });
    }
    for (const path of ['/missing', '/projects/unknown']) {
        const response = await fetch(`${base}${path}`);
        assert.equal(response.status, 404);
        assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow');
        const html = await response.text();
        checkMetadata(html, seo.notFound, null);
        assert.ok(html.includes('name="robots" content="noindex, nofollow"'));
    }
    const missingJson = await fetch(`${base}/missing`, { headers: { Accept: 'application/json' } });
    assert.equal(missingJson.status, 404);
    assert.deepEqual(await missingJson.json(), { message: 'Route not found' });
    for (const accept of ['text/html', 'application/json']) {
        const response = await fetch(`${base}/`, { method: 'POST', headers: { Accept: accept, 'Content-Type': 'application/json' }, body: '{invalid' });
        assert.equal(response.status, 500);
        assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow');
        if (accept === 'text/html') {
            const html = await response.text();
            checkMetadata(html, seo.error, null);
            assert.ok(html.includes('name="robots" content="noindex, nofollow"'));
            assert.ok(!html.includes('SyntaxError'));
        } else assert.deepEqual(await response.json(), { message: 'Internal server error' });
    }
    const head = await fetch(`${base}/about`, { method: 'HEAD' });
    assert.equal(head.status, 200);
    assert.equal(await head.text(), '');
    const css = await fetch(`${base}/css/theme.css`);
    assert.equal(css.status, 200);
});

test('metadata fallback and escaping', async () => {
    assert.equal(getMetadata('unknown').title, seo.home.title);
    const metadata = getMetadata('home', { title: '<script>alert(1)</script>', description: '" onload="alert(1)' });
    const html = await ejs.renderFile('src/views/partials/head.ejs', { metadata });
    assert.ok(!html.includes('<script>'));
    assert.ok(html.includes('&lt;script&gt;'));
    assert.ok(!html.includes('content="" onload='));
});

test('configuration supports missing origins and validates deployment URLs', () => {
    function readConfig(settings) {
        const env = { ...process.env };
        delete env.SITE_URL;
        delete env.SEO_IMAGE_URL;
        Object.assign(env, settings);
        return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e',
            "import { getMetadata } from './src/config/seo.js'; console.log(JSON.stringify(getMetadata()));"
        ], { env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }));
    }
    const missing = readConfig({});
    assert.equal(missing.canonicalUrl, null);
    assert.equal(missing.imageUrl, null);
    const production = readConfig({ SITE_URL: 'https://portfolio.example/' });
    assert.equal(production.canonicalUrl, 'https://portfolio.example/');
    assert.equal(production.imageUrl, 'https://portfolio.example/images/hero_section_image.webp');
    const externalImage = readConfig({ SEO_IMAGE_URL: 'https://cdn.example/social.png' });
    assert.equal(externalImage.imageUrl, 'https://cdn.example/social.png');
    for (const SITE_URL of ['javascript:alert(1)', 'https://portfolio.example/path', 'https://user:password@portfolio.example', 'invalid']) {
        assert.throws(() => readConfig({ SITE_URL }));
    }
    assert.throws(() => readConfig({ SEO_IMAGE_URL: '/relative-without-origin.png' }));
    assert.throws(() => readConfig({ SEO_IMAGE_URL: 'javascript:alert(1)' }));
});
