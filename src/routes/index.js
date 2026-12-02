import { Router } from 'express';
import {
    renderHome,
    renderProjects,
    renderProjectCaseStudy,
    renderSkills,
    renderAbout,
    renderContact,
    notFound
} from '../controllers/pageController.js';

const router = Router();

router.get('/', renderHome);
router.get('/projects', renderProjects);
router.get('/projects/:id', renderProjectCaseStudy);
router.get('/skills', renderSkills);
router.get('/about', renderAbout);
router.get('/contact', renderContact);
router.use(notFound);

export default router;
