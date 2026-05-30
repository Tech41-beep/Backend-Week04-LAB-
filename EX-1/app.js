import express from 'express';
import userRoutes from './routes/user.route.js';
import { logger } from './middleware/user.middleware.js';

const app = express();

app.use(express.json());
app.use(logger);

// Routes
app.use('/users', userRoutes);

// Root route
app.get('/', (req, res) => {
	res.json({ message: 'API is running' });
});

export default app;