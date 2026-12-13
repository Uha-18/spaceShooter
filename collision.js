const r = require("raylib");

const isPlayerCollidingWithEnemy = (player, enemy) => {
  const playerRec = {
    x: player.x,
    y: player.y,
    width: 200,
    height: 100,
  };

  const enemyRec = {
    x: enemy.x,
    y: enemy.y,
    width: enemy.width,
    height: enemy.height,
  };

  return r.CheckCollisionRecs(playerRec, enemyRec);
};

const hasPlayerCollision = (world) =>
  world.enemies.some((enemy) =>
    isPlayerCollidingWithEnemy(world.player, enemy),
  );

const isBulletOutOfBounds = (bullet, screenHeight) =>
  bullet.y + bullet.height < 0 || bullet.y > screenHeight;

const removeOutOfBoundsBullets = (world) => {
  world.bullets = world.bullets.filter(
    (bullet) => !isBulletOutOfBounds(bullet, world.screen.height),
  );
};

const isBulletCollidingWithEnemy = (bullet, enemy) => {
  const bulletRec = {
    x: bullet.x,
    y: bullet.y,
    width: bullet.width,
    height: bullet.height,
  };

  const enemyRec = {
    x: enemy.x,
    y: enemy.y,
    width: enemy.width,
    height: enemy.height,
  };

  return r.CheckCollisionRecs(bulletRec, enemyRec);
};

const handleBulletEnemyCollision = (world) => {
  const collidedEnemies = world.enemies.filter((enemy) =>
    world.bullets.some((bullet) => isBulletCollidingWithEnemy(bullet, enemy)),
  );

  if (collidedEnemies.length > 0) {
    r.PlaySound(world.hitSound);
  }

  world.enemies = world.enemies.filter(
    (enemy) => !collidedEnemies.includes(enemy),
  );

  world.bullets = world.bullets.filter(
    (bullet) =>
      !collidedEnemies.some((enemy) =>
        isBulletCollidingWithEnemy(bullet, enemy),
      ),
  );
};

const handlePlayerEnemyCollision = (world) => {
  if (hasPlayerCollision(world)) {
    world.gameOver = true;
    if (!world.endSoundPlayed) {
      r.PlaySound(world.endSound);
      world.endSoundPlayed = true;
    }
  }
};

module.exports = {
  handleBulletEnemyCollision,
  hasPlayerCollision,
  handlePlayerEnemyCollision,
  removeOutOfBoundsBullets,
};
