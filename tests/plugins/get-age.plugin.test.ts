import { describe, expect, jest, test } from '@jest/globals';
import { getAge } from '../../src/plugins/get-age.plugin';

describe('get-age.plugin', () => {
  test('getAge should return the age of a person', () => {
    const birthdate = '1999-01-28';
    const age = getAge(birthdate);

    expect(typeof age).toBe('number');
  });

  test('getAge should return current age', () => {
    const birthdate = '1999-01-28';
    const age = getAge(birthdate);

    const calculatedAge = new Date().getFullYear() - new Date(birthdate).getFullYear();

    expect(age).toBe(calculatedAge);
  });

  test('getAge should return an error', () => {
    try {
      getAge('');
    } catch (error: any) {
      expect(error.message).toBe('birthdate is required');
    }
  });

  test('getAge should return 0 years', () => {
    const spy = jest.spyOn(Date.prototype, 'getFullYear').mockReturnValue(1995);
    const birthdate = '1995-10-21';
    const age = getAge(birthdate);

    expect(age).toBe(0);
    expect(spy).toHaveBeenCalled();
  });
});