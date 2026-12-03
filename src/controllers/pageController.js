import { getMetadata } from '../config/seo.js';
import skillsProjects from '../../data/skillsProjects.json' with { type: 'json' };
import contact from '../../data/contact.json' with { type: 'json' };

export function renderHome(req, res) {
    res.render('pages/homepage', { metadata: getMetadata('home'), activeNav: 'home' });
}

export function renderProjects(req, res) {
    res.render('pages/projects', { metadata: getMetadata('projects'), activeNav: 'projects', skillsProjects });
}

export function renderProjectCaseStudy(req, res, next) {
    const project = skillsProjects.find(project => String(project.id) === req.params.id);
    if (!project) return next();
    res.render('pages/projectCaseStudy', {
        metadata: getMetadata('projects', {
            title: `${project.title} | Nicholas C. Taylor`,
            description: project.description,
            path: `/projects/${encodeURIComponent(project.id)}`
        }),
        activeNav: 'projects',
        project
    });
}

export function renderSkills(req, res) {
    res.render('pages/skillsPage', { metadata: getMetadata('skills'), activeNav: 'skills', skillsProjects });
}

export function renderAbout(req, res) {
    res.render('pages/aboutPage', { metadata: getMetadata('about'), activeNav: 'about' });
}

export function renderContact(req, res) {
    res.render('pages/contactPage', { metadata: getMetadata('contact'), activeNav: 'contact', contact });
}

export function notFound(req, res) {
    res.set('X-Robots-Tag', 'noindex, nofollow');
    if (req.accepts(['html', 'json']) === 'json') {
        return res.status(404).json({ message: 'Route not found' });
    }
    res.status(404).render('404', { metadata: getMetadata('notFound', { path: null }) });
}
