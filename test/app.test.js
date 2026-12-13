const { test } = require('node:test');
const assert = require('node:assert');

const http = require('http');
const { spawn } = require('child_process');

test('Application health endpoint should return UP', async () => {
    const app = spawn('node', ['app.js'], {
        env: { ...process.env, APP_VERSION: 'V1' }
    });

    await new Promise(resolve => setTimeout(resolve, 500));

    const response = await fetch('http://127.0.0.1:3000/health');
    const data = await response.json();

    assert.strictEqual(response.status, 200);
    assert.strictEqual(data.status, 'UP');
    assert.strictEqual(data.version, 'V1');

    app.kill();
});

test('Application homepage should return application information', async () => {
    const app = spawn('node', ['app.js'], {
        env: { ...process.env, APP_VERSION: 'V1' }
    });

    await new Promise(resolve => setTimeout(resolve, 500));

    const response = await fetch('http://127.0.0.1:3000/');
    const data = await response.json();

    assert.strictEqual(response.status, 200);
    assert.strictEqual(data.application, 'Jenkins-CICD-Demo');
    assert.strictEqual(data.version, 'V1');

    app.kill();
});
