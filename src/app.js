import express from 'express';
import path from 'node:path';
import routes from './routes/index.js';
import { getMetadata } from './config/seo.js';
import { navigationLinks } from '../data/navigation.js';
import contact from '../data/contact.json' with { type: 'json' };

const app = express();

//allows every ejs template to acces these properties without explicitly passing through the res.render()
app.locals.navigationLinks = navigationLinks;
app.locals.socialLinks = {
    github: contact.channels.find(channel => channel.id === 'github')?.url,
    linkedin: contact.channels.find(channel => channel.id === 'linkedin')?.url
};
app.locals.activeNav = null;
app.locals.metadata = getMetadata();

//configure ejs
app.set('view engine', 'ejs');
app.set('views', path.join(import.meta.dirname, 'views'));

//built-in middleware
app.use(express.json());
app.use(express.urlencoded({extended: true}));

//serve static assets
app.use(express.static(path.join(import.meta.dirname, 'public')));

//application routes
app.use('/', routes);

//global error handler
app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    res.set('X-Robots-Tag', 'noindex, nofollow');
    if (req.accepts(['html', 'json']) === 'json') {
        return res.status(500).json({ message: 'Internal server error' });
    }
    res.status(500).render('500', { metadata: getMetadata('error', { path: null }) });
});

export default app;
