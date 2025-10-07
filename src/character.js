export class Character {
  constructor(name, type) {
    if (typeof name !== 'string' || name.length < 2 || name.length > 10) {
      throw new Error('Name must be a string with 2–10 characters');
    }

    const validTypes = ['Bowman', 'Swordsman', 'Magician', 'Daemon', 'Undead', 'Zombie'];
    if (!validTypes.includes(type)) {
      throw new Error(`Invalid type: ${type}. Must be one of: ${validTypes.join(', ')}`);
    }

    this.name = name;
    this.type = type;
    this.health = 100;
    this.level = 1;
    // attack и defence будут заданы в дочерних классах
  }

  levelUp() {
    if (this.health === 0) {
      throw new Error("Can't level up a dead character");
    }
    this.level += 1;
    this.attack = Math.round(this.attack * 1.2);
    this.defence = Math.round(this.defence * 1.2);
    this.health = 100;
  }

  damage(points) {
    if (points < 0) return; // защита от отрицательного урона
    const actualDamage = points * (1 - this.defence / 100);
    this.health = Math.max(0, this.health - actualDamage);
  }
}