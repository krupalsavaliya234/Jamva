import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchHealthStatus } from '../services/api.js';

describe('fetchHealthStatus', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns parsed health payload when API responds with 200', async () => {
    const mockPayload = { status: 'ok', service: 'jamva-backend' };
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => mockPayload,
      })
    );

    const result = await fetchHealthStatus();
    expect(result).toEqual(mockPayload);
  });

  it('throws an error when API responds with non-OK status', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 503,
      })
    );

    await expect(fetchHealthStatus()).rejects.toThrow('Health check failed with status 503');
  });
});
