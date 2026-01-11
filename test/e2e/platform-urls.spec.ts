import { test, expect } from '@playwright/test';
import platformData from '../../data/platforms.json';

/**
 * Tests that verify platform reporting URLs are accessible.
 * These tests make actual HTTP requests to external URLs.
 * Run periodically to catch broken links.
 */
test.describe('Platform URL Health Check', () => {
  // These tests hit external URLs - skip by default, run with: npm run test:urls
  test.describe.configure({ mode: 'parallel' });

  for (const platform of platformData.platforms) {
    test.skip(`${platform.name} reporting URL should be accessible`, async ({ request }) => {
      const response = await request.head(platform.reportingUrl, {
        timeout: 30000,
        ignoreHTTPSErrors: true,
      });

      // Accept 200, 301, 302, 403 (some forms block HEAD requests but work in browser)
      const acceptableStatuses = [200, 301, 302, 303, 307, 308, 403, 405];
      expect(
        acceptableStatuses.includes(response.status()),
        `${platform.name} URL returned ${response.status()}: ${platform.reportingUrl}`
      ).toBe(true);
    });
  }
});

test.describe('Platform Data Integrity', () => {
  test('all platforms should have required fields', async () => {
    for (const platform of platformData.platforms) {
      expect(platform.id, `Platform missing id`).toBeTruthy();
      expect(platform.name, `${platform.id} missing name`).toBeTruthy();
      expect(platform.reportingUrl, `${platform.id} missing reportingUrl`).toBeTruthy();
      expect(platform.method, `${platform.id} missing method`).toBeTruthy();
      expect(['form', 'email'].includes(platform.method), `${platform.id} has invalid method`).toBe(true);

      if (platform.method === 'email') {
        expect(platform.emailAddress, `${platform.id} is email method but missing emailAddress`).toBeTruthy();
      }

      expect(platform.templateFields?.bodyTemplate, `${platform.id} missing bodyTemplate`).toBeTruthy();
    }
  });

  test('all platform IDs should be unique', async () => {
    const ids = platformData.platforms.map(p => p.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  test('all resources should have required fields', async () => {
    for (const resource of platformData.resources) {
      expect(resource.name).toBeTruthy();
      expect(resource.url).toBeTruthy();
      expect(resource.description).toBeTruthy();
    }
  });

  test('should have expected number of platforms', async () => {
    // Update this if platforms are added/removed
    expect(platformData.platforms.length).toBe(18);
  });

  test('should have expected number of resources', async () => {
    expect(platformData.resources.length).toBe(4);
  });
});
