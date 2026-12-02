import skillsProjects from '../../data/skillsProjects.json' with { type: 'json' };
import contact from '../../data/contact.json' with { type: 'json' };

export function renderHome(req, res) {
    res.render('pages/homepage', { activeNav: 'home' });
}

export function renderProjects(req, res) {
    res.render('pages/projects', { activeNav: 'projects', skillsProjects });
}

export function renderProjectCaseStudy(req, res, next) {
    const project = skillsProjects.find(project => String(project.id) === req.params.id);
    if (!project) return next();
    res.render('pages/projectCaseStudy', { activeNav: 'projects', project });
}

export function renderSkills(req, res) {
    res.render('pages/skillsPage', { activeNav: 'skills', skillsProjects });
}

export function renderAbout(req, res) {
    res.render('pages/aboutPage', { activeNav: 'about' });
}

export function renderContact(req, res) {
    res.render('pages/contactPage', { activeNav: 'contact', contact });
}

export function notFound(req, res) {
    res.status(404).json({
        message: 'Route not found'
    });
}
