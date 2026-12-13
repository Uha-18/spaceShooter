const r = require("raylib");

const createEnemy = (world) => {
  const { screen } = world;
  return {
    x: Math.random() * (screen.width - 100),
    y: -100,
    width: 100,
    height: 100,
    velocity: 150,
  };
};

const generateEnemies = (world, dt) => {
  world.enemyTimer += dt;

  if (world.enemyTimer >= world.enemyInterval) {
    world.enemies.push(createEnemy(world));
    world.enemyTimer -= world.enemyInterval;
  }
};
const updateEnemies = (world, dt) => {
  for (const enemy of world.enemies) {
    enemy.y += enemy.velocity * dt;
  }
};
const drawEnemies = (world) => {
  for (const enemy of world.enemies) {
    r.DrawTexturePro(
      world.enemy,
      { x: 0, y: 0, width: 1024, height: 1024 },
      { x: enemy.x, y: enemy.y, width: 100, height: 100 },
      { x: 0, y: 0 },
      0,
      r.WHITE,
    );
  }
};
module.exports = {
  generateEnemies,
  updateEnemies,
  drawEnemies,
};
