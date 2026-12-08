import request from 'supertest';
import { describe, expect, it } from 'vitest';
import app from '../../src/app.js';

describe('Backend foundation routes and error middleware', () => {
  it('GET /api/health returns service status and valid metadata', async () => {
    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
    expect(response.body.service).toBe('jamva-backend');
    expect(typeof response.body.uptimeSeconds).toBe('number');
    expect(Number.isNaN(Date.parse(response.body.timestamp))).toBe(false);
    expect(['connected', 'disconnected', 'not_configured']).toContain(
      response.body.database?.status
    );
  });

  it('returns 404 JSON payload from centralized error handler for unknown routes', async () => {
    const response = await request(app).get('/api/non-existent-endpoint');

    expect(response.status).toBe(404);
    expect(response.body.status).toBe('error');
    expect(response.body.message).toBe('Route not found: GET /api/non-existent-endpoint');
  });
});
