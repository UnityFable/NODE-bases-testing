import { describe, expect, test } from '@jest/globals';
import { getUserById } from '../../src/js-foundation/03-callbacks';

describe('03-callbacks', () => {
  test('getUserById should return an error if user does not exists', (done) => {
    const id = 10;

    getUserById(id, (err, user) => {
      expect(err).toBe(`User not found with id ${id}`);
      expect(user).toBeUndefined();

      done();
    });
  });

  test('getUserById should return a valid user', () => {
    const id = 1;

    getUserById(id, (err, user) => {
      expect(err).toBeUndefined();
      expect(user).toStrictEqual({
        id: 1,
        name: 'Jhon Doe',
      });
    });
  });
});