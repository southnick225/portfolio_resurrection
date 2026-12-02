import express from 'express';
import path from 'node:path';
import routes from './routes/index.js';
import { navigationLinks } from '../data/navigation.js';

const app = express();

//allows every ejs template to acces these properties without explicitly passing through the res.render()
app.locals.navigationLinks = navigationLinks;
app.locals.activeNav = null;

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
    console.log(error.error);

    res.status(500).json({
        message: 'Internal server error'
    });
});

export default app;
