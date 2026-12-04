import test from 'node:test';
import assert from 'node:assert/strict';
import ejs from 'ejs';
import app from '../src/app.js';
import contact from '../data/contact.json' with { type: 'json' };
import { navigationLinks } from '../data/navigation.js';
import { getMetadata } from '../src/config/seo.js';
import { fileURLToPath } from 'node:url';

const template = fileURLToPath(new URL('../src/views/pages/contactPage.ejs', import.meta.url));
const renderContact = (address) => ejs.renderFile(template, {
    contact: {
        ...contact,
        channels: contact.channels.map(channel => channel.id === 'email' ? { ...channel, address } : channel)
    },
    navigationLinks,
    socialLinks: app.locals.socialLinks,
    activeNav: 'contact',
    metadata: getMetadata('contact')
});
const cardFor = (html, id) => html.match(new RegExp(`<article[^>]*aria-labelledby="contact-${id}"[\\s\\S]*?</article>`))[0];

test('email card exposes one mailto action and a separate copy button', async () => {
    const address = 'developer+portfolio@example.com';
    const html = await renderContact(address);
    const card = cardFor(html, 'email');
    assert.match(card, /href="mailto:developer\+portfolio@example\.com"/);
    assert.match(card, /<span>developer\+portfolio@example\.com<\/span>/);
    assert.match(card, /<button[^>]*type="button"[^>]*data-copy-email="developer\+portfolio@example\.com"/);
    assert.match(card, /aria-label="Copy email address"/);
    assert.match(card, /role="status" aria-live="polite" aria-atomic="true"/);
    assert.match(card, /class="contact-copy-control" hidden/);
    for (const [, contents] of card.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)) {
        assert.doesNotMatch(contents, /<button\b/);
    }
});

test('email configuration preserves the other cards and safely handles a missing address', async () => {
    const configured = await renderContact('developer@example.com');
    const unconfigured = await renderContact('');
    for (const id of ['linkedin', 'github']) {
        assert.equal(cardFor(configured, id), cardFor(unconfigured, id));
    }
    const email = cardFor(unconfigured, 'email');
    assert.match(email, /aria-disabled="true"/);
    assert.doesNotMatch(email, /mailto:|data-copy-email/);
});

test('LinkedIn and GitHub cards link to the configured profiles in a new tab', async () => {
    const html = await renderContact('developer@example.com');
    for (const id of ['linkedin', 'github']) {
        const card = cardFor(html, id);
        const channel = contact.channels.find(channel => channel.id === id);
        assert.ok(card.includes(`href="${channel.url}" target="_blank" rel="noopener noreferrer"`));
        assert.match(card, /opens in a new tab/);
        assert.doesNotMatch(card, /aria-disabled="true"/);
    }
});


test('footer and About social links reuse Contact profile URLs and open new tabs', async () => {
    const locals = {
        navigationLinks,
        socialLinks: app.locals.socialLinks,
        activeNav: 'about',
        metadata: getMetadata('about')
    };
    const html = await ejs.renderFile(fileURLToPath(new URL('../src/views/pages/aboutPage.ejs', import.meta.url)), locals);
    for (const id of ['github', 'linkedin']) {
        const url = contact.channels.find(channel => channel.id === id).url;
        assert.equal(app.locals.socialLinks[id], url);
        const anchors = [...html.matchAll(/<a\b[^>]*>/g)].map(match => match[0]).filter(anchor => anchor.includes(`href="${url}"`));
        assert.equal(anchors.length, 2);
        for (const anchor of anchors) {
            assert.match(anchor, /target="_blank" rel="noopener noreferrer"/);
            assert.match(anchor, /opens in a new tab/);
            assert.doesNotMatch(anchor, /aria-disabled/);
        }
    }
});
