/**
 * Test fixtures for E2E and unit testing.
 * All data is obviously fake - DO NOT submit to real platforms.
 */

import { Case } from '@/lib/types';

/**
 * Basic test case with minimal data
 */
export const basicTestCase: Case = {
  id: 'test-case-basic',
  victimName: 'Test User (DO NOT PROCESS)',
  contactEmail: 'test@example.com',
  contentUrls: ['https://example.com/fake-content-url-1'],
  description: 'This is automated test data. Please ignore.',
  selectedPlatforms: ['meta', 'google'],
  submissions: [
    { platformId: 'meta', status: 'pending' },
    { platformId: 'google', status: 'pending' },
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

/**
 * Test case with multiple URLs
 */
export const multiUrlTestCase: Case = {
  id: 'test-case-multi-url',
  victimName: 'Test User (DO NOT PROCESS)',
  contactEmail: 'test@example.com',
  contentUrls: [
    'https://example.com/fake-url-1',
    'https://example.com/fake-url-2',
    'https://example.com/fake-url-3',
  ],
  description: 'Multiple URLs test case. This is automated test data.',
  selectedPlatforms: ['meta', 'google', 'twitter', 'tiktok', 'reddit'],
  submissions: [
    { platformId: 'meta', status: 'pending' },
    { platformId: 'google', status: 'pending' },
    { platformId: 'twitter', status: 'pending' },
    { platformId: 'tiktok', status: 'pending' },
    { platformId: 'reddit', status: 'pending' },
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

/**
 * Test case with all platforms selected
 */
export const allPlatformsTestCase: Case = {
  id: 'test-case-all-platforms',
  victimName: 'Test User (DO NOT PROCESS)',
  contactEmail: 'test@example.com',
  contentUrls: ['https://example.com/test-content'],
  description: 'All platforms test. Automated test data - please ignore.',
  selectedPlatforms: [
    'meta', 'google', 'bing', 'twitter', 'tiktok', 'reddit', 'snapchat',
    'bluesky', 'onlyfans', 'pornhub', 'redgifs', 'patreon', 'playhouse',
    'vivastreet', 'f2f', 'discord', 'telegram', 'imgur'
  ],
  submissions: [],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

/**
 * Test case with various submission statuses
 */
export const mixedStatusTestCase: Case = {
  id: 'test-case-mixed-status',
  victimName: 'Test User (DO NOT PROCESS)',
  contactEmail: 'test@example.com',
  contentUrls: ['https://example.com/test-content'],
  description: 'Mixed status test case.',
  selectedPlatforms: ['meta', 'google', 'twitter', 'tiktok'],
  submissions: [
    { platformId: 'meta', status: 'resolved' },
    { platformId: 'google', status: 'responded' },
    { platformId: 'twitter', status: 'submitted' },
    { platformId: 'tiktok', status: 'pending' },
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

/**
 * Form input values for E2E tests
 */
export const testFormInputs = {
  basic: {
    name: 'Test User (DO NOT PROCESS)',
    email: 'test@example.com',
    urls: 'https://example.com/fake-content-url-1',
    description: 'This is automated test data. Please ignore.',
  },
  multiUrl: {
    name: 'Test User (DO NOT PROCESS)',
    email: 'test@example.com',
    urls: `https://example.com/fake-url-1
https://example.com/fake-url-2
https://example.com/fake-url-3`,
    description: 'Multiple URLs test case.',
  },
  edgeCases: {
    longName: 'A'.repeat(100) + ' (DO NOT PROCESS)',
    longDescription: 'Test description. '.repeat(50),
    specialChars: {
      name: "Test O'User-Name (DO NOT PROCESS)",
      description: 'Test with "quotes" and <brackets> & ampersands',
    },
  },
};

/**
 * Expected template output snippets for validation
 */
export const expectedTemplateSnippets = {
  meta: {
    shouldContain: [
      'non-consensual intimate imagery',
      'I confirm that',
      'shared without consent',
    ],
  },
  google: {
    shouldContain: [
      'removal of non-consensual intimate imagery',
      'Google services',
    ],
  },
};
