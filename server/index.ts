import express from 'express';
import { setupVite, serveStatic, log } from './vite';
import { createServer } from 'http';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

(async () => {
    const server = createServer(app);

    // Setup vite in development, serve static files in production
    if (app.get('env') === 'development') {
        await setupVite(app, server);
    } else {
        serveStatic(app);
    }

    // Serve the app on port 5000
    const port = parseInt(process.env.PORT || '5001', 10);
    server.listen(
        {
            port,
            host: '0.0.0.0',
            reusePort: true,
        },
        () => {
            log(`Static site serving on port ${port}`);
        }
    );
})();
