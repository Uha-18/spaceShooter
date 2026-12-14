const r = require("raylib");

const isPlayerCollidedWithEnemy = (player, enemy) => {
  const playerRec = {
    x: player.x,
    y: player.y,
    width: 100,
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

const hasPlayerCollided = (world) =>
  world.enemies.some((enemy) => isPlayerCollidedWithEnemy(world.player, enemy));

const isBulletOutOfBounds = (bullet, screenHeight) =>
  bullet.y + bullet.height < 0 || bullet.y > screenHeight;

const removeOutOfBoundBullets = (world) => {
  world.bullets = world.bullets.filter(
    (bullet) => !isBulletOutOfBounds(bullet, world.screen.height),
  );
};

const isBulletCollidedWithEnemy = (bullet, enemy) => {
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
    world.bullets.some((bullet) => isBulletCollidedWithEnemy(bullet, enemy)),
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
        isBulletCollidedWithEnemy(bullet, enemy),
      ),
  );
};

const handlePlayerEnemyCollision = (world) => {
  if (hasPlayerCollided(world)) {
    world.gameOver = true;
    if (!world.endSoundPlayed) {
      r.PlaySound(world.endSound);
      world.endSoundPlayed = true;
    }
  }
};

module.exports = {
  handleBulletEnemyCollision,
  hasPlayerCollided,
  handlePlayerEnemyCollision,
  removeOutOfBoundBullets,
};
