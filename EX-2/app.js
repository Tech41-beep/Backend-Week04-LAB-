import express from 'express';
import articleRoutes from './routes/article.route.js';
import categoriesRoutes from './routes/categories.route.js';
import journalistRoutes from './routes/journalist.route.js';
import { logger } from './middleware/logger.middleware.js';
const app = express();

app.use(express.json());
app.use(logger);

// Routes


app.use('/articles', articleRoutes);    
app.use('/categories', categoriesRoutes);
app.use('/journalists', journalistRoutes);
// app.get('/', (req, res) => {
//     res.json(articles)
// });

export default app;