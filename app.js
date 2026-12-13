
const http = require('http');

const PORT = 3000;

// Uygulama sürümünü environment variable üzerinden alıyoruz.
const APP_VERSION = process.env.APP_VERSION || 'V1';

const server = http.createServer((req, res) => {

    // Health check endpoint
    if (req.url === '/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            status: 'UP',
            version: APP_VERSION
        }));
        return;
    }

    // Ana sayfa
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            application: 'Jenkins-CICD-Demo',
            version: APP_VERSION,
            message: `Application is running ${APP_VERSION}`
        }));
        return;
    }

    // Bulunamayan endpoint
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
        error: 'Not Found'
    }));
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Application ${APP_VERSION} is running on port ${PORT}`);
});

