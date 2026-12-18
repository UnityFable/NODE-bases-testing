import { describe, expect, test } from '@jest/globals';
import { getUUID } from '../../src/plugins/get-uuid.plugin';;

describe('get-uuid.plugin', () => {
  test('getUUID should return a UUID', () => {
    const uuid = getUUID();

    expect(typeof uuid).toBe('string');
    expect(uuid.length).toBe(36);
  });
});