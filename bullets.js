const r = require("raylib");

const createBullet = (world) => {
  const { player } = world;

  return {
    x: player.x + 50,
    y: player.y,
    width: 10,
    height: 20,
    velocity: 300,
  };
};

const updateBullets = (world, dt) => {
  world.shootTimer += dt;
  world.bullets.map((bullet) => (bullet.y -= bullet.velocity * dt));

  if (world.shootTimer >= world.shootInterval) {
    if (r.IsKeyDown(r.KEY_SPACE)) world.bullets.push(createBullet(world));
    world.shootTimer = 0;
  }
};

const drawBullets = (world) => {
  world.bullets.map((bullet) => r.DrawCircle(bullet.x, bullet.y, 5, r.YELLOW));
};

module.exports = { updateBullets, drawBullets };
