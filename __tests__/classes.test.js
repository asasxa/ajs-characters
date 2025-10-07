import { jest } from '@jest/globals';
import { Bowman, Swordsman, Magician, Daemon, Undead, Zombie } from '../src/classes.js';

const testCases = [
  { Class: Bowman, type: 'Bowman', attack: 25, defence: 25 },
  { Class: Swordsman, type: 'Swordsman', attack: 40, defence: 10 },
  { Class: Magician, type: 'Magician', attack: 10, defence: 40 },
  { Class: Daemon, type: 'Daemon', attack: 10, defence: 40 },
  { Class: Undead, type: 'Undead', attack: 25, defence: 25 },
  { Class: Zombie, type: 'Zombie', attack: 40, defence: 10 },
];

testCases.forEach(({ Class, type, attack, defence }) => {
  test(`should create ${type} with correct stats`, () => {
    const instance = new Class('Test');
    expect(instance.name).toBe('Test');
    expect(instance.type).toBe(type);
    expect(instance.attack).toBe(attack);
    expect(instance.defence).toBe(defence);
    expect(instance.health).toBe(100);
    expect(instance.level).toBe(1);
  });
});