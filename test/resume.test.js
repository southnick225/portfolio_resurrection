import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import app from '../src/app.js';
import { navigationLinks } from '../data/navigation.js';

test('resume CTAs open the same served PDF in a new tab', async t => {
    const server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');
    t.after(() => new Promise(resolve => server.close(resolve)));
    const base = `http://127.0.0.1:${server.address().port}`;
    const resume = navigationLinks.find(item => item.id === 'resume');
    assert.equal(resume.href, '/documents/nicholas-taylor-resume.pdf');
    const response = await fetch(`${base}${resume.href}`);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^application\/pdf/);
    assert.match(await response.text(), /^%PDF-/);
    const html = await (await fetch(`${base}/about`)).text();
    const links = [...html.matchAll(/<a\b[^>]*href="\/documents\/nicholas-taylor-resume\.pdf"[^>]*>/g)];
    assert.equal(links.length, 3); // Desktop header, mobile menu, About CTA.
    for (const [link] of links) {
        assert.match(link, /target="_blank" rel="noopener noreferrer"/);
        assert.match(link, /PDF, opens in a new tab/);
        assert.doesNotMatch(link, /aria-disabled|\bdownload[\s=>]/);
    }
});
