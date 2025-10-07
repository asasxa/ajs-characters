import { jest, test, expect } from '@jest/globals';
import { Bowman } from '../src/classes.js'; //

test('should create character with valid name and type', () => {
  const char = new Bowman('Hero');
  expect(char.name).toBe('Hero');
  expect(char.type).toBe('Bowman');
  expect(char.health).toBe(100);
  expect(char.level).toBe(1);
  expect(char.attack).toBe(25);
  expect(char.defence).toBe(25);
});

test('should throw error for name < 2 chars', () => {
  expect(() => new Bowman('A')).toThrow('Name must be a string with 2–10 characters');
});

test('should throw error for name > 10 chars', () => {
  expect(() => new Bowman('VeryLongName')).toThrow('Name must be a string with 2–10 characters');
});


test('levelUp should increase level, attack, defence and reset health', () => {
  const char = new Bowman('Test');
  char.health = 50;
  char.levelUp();
  expect(char.level).toBe(2);
  expect(char.attack).toBe(30);   // 25 * 1.2 = 30
  expect(char.defence).toBe(30);  // 25 * 1.2 = 30
  expect(char.health).toBe(100);
});

test('levelUp should throw error if health is 0', () => {
  const char = new Bowman('Dead');
  char.health = 0;
  expect(() => char.levelUp()).toThrow("Can't level up a dead character");
});

test('damage should reduce health correctly', () => {
  const char = new Bowman('Test');
  char.defence = 20;
  char.damage(100);
  expect(char.health).toBe(20);
});

test('damage should not reduce health below 0', () => {
  const char = new Bowman('Test');
  char.damage(200);
  expect(char.health).toBe(0);
});

test('damage should do nothing when points are negative', () => {
  const char = new Bowman('Test');
  char.health = 50;
  char.damage(-10);
  expect(char.health).toBe(50);
});