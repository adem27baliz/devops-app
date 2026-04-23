const request = require('supertest');
const app = require('../app');

describe('Basic API tests', () => {

    test('GET / should return Hello DevOps', async () => {
        const res = await request(app).get('/');
        expect(res.text).toBe('Hello DevOps');
    });

    test('GET /health should return OK', async () => {
        const res = await request(app).get('/health');
        expect(res.text).toBe('OK');
    });

});