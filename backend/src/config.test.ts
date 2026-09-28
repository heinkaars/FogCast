import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { computeConfigErrors } from './config.js';

describe('computeConfigErrors', () => {
  test('no errors when both are set', () => {
    assert.deepEqual(
      computeConfigErrors({ openaiApiKey: 'sk-test', allowedOrigins: ['https://example.com'] }),
      []
    );
  });

  test('flags a missing OPENAI_API_KEY', () => {
    const errors = computeConfigErrors({ openaiApiKey: '', allowedOrigins: ['https://example.com'] });
    assert.equal(errors.length, 1);
    assert.match(errors[0], /OPENAI_API_KEY/);
  });

  test('flags an empty ALLOWED_ORIGINS', () => {
    const errors = computeConfigErrors({ openaiApiKey: 'sk-test', allowedOrigins: [] });
    assert.equal(errors.length, 1);
    assert.match(errors[0], /ALLOWED_ORIGINS/);
  });

  test('flags both when neither is set', () => {
    const errors = computeConfigErrors({ openaiApiKey: '', allowedOrigins: [] });
    assert.equal(errors.length, 2);
  });
});
