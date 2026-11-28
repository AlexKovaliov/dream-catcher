import express from 'express';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';
import helmet from 'helmet';
import {initDatabase} from './config/database-init.js';
import dreamsRouter from './routes/dreams.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/*
Challenge: 

1. There is some code in this codebase which we shouldn’t deploy or push to GitHub. 
   Delete anything which is untidy, dangerous, or causes unnecessary bloat.
   hint.md for help!
*/

const app = express();
app.disable('x-powered-by');

// Needed for security headers! Do not delete!
if (process.env.NODE_ENV === 'production') {
    app.use(helmet());
}

const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(express.static(join(__dirname, 'public')));

// API Routes
app.use('/api/dreams', dreamsRouter);

// Initialize database then start server
try {
    await initDatabase();
    app.listen(PORT, () => {
        const isDev = process.env.NODE_ENV !== 'production';
        if (isDev) console.log(`Server running on http://localhost:${PORT}`);
    });
} catch (error) {
    console.error('Failed to initialize database:', error);
}
