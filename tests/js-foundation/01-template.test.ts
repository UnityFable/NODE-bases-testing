import { describe, expect, test } from '@jest/globals';
import { emailTemplate } from '../../src/js-foundation/01-template';

describe('01-template', () => {
  test('email template should contain a greeting', () => {
    expect(emailTemplate).toContain('Hi, ');
  });

  test('should contain {{name}} and {{orderId}}', () => {
    expect(emailTemplate).toMatch(/{{name}}/);
    expect(emailTemplate).toMatch(/{{orderId}}/);

    expect(emailTemplate).toContain('{{name}}');
    expect(emailTemplate).toContain('{{orderId}}');
  });
});