import { describe, expect, test } from '@jest/globals';
import { buildMakePerson } from '../../src/js-foundation/05-factory-functions';

describe('05-factory-functions', () => {
  const getUUID = () => '1234';
  const getAge = () => 35;

  test('buildMakePerson should return a function', () => {
    const makePerson = buildMakePerson({ getUUID, getAge });

    expect(typeof makePerson).toBe('function');
  });

  test('makePerson should return a person', () => {
    const makePerson = buildMakePerson({ getUUID, getAge });
    const jhonDoe = makePerson({ name: 'Jhon Doe', birthdate: '1999-01-28' });

    expect(jhonDoe).toStrictEqual({
      id: '1234',
      name: 'Jhon Doe',
      birthdate: '1999-01-28',
      age: 35
    });
  });
});