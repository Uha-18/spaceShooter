const r = require("raylib");
const p = require("./player.js");
const b = require("./bullets.js");
const e = require("./enemies.js");
const c = require("./collision.js");

const running = () => {
  return !r.WindowShouldClose();
};

const createWorld = () => {
  const world = {};
  world.screen = { width: 800, height: 800, FPS: 60 };
  initializeWindow(world.screen);

  r.InitAudioDevice();
  world.hitSound = r.LoadSound("hitSound.wav");
  world.endSound = r.LoadSound("endSound.wav");

  world.gameEnd = r.LoadTexture("gameEnd.png");
  world.texture = r.LoadTexture("spaceshooter.png");
  world.enemy = r.LoadTexture("enemy.png");

  world.player = { x: world.screen.width / 2.6, y: 700 };
  world.bullet = { x: world.player.x, y: world.player.y };

  world.bullets = [];
  world.enemies = [];

  world.shootTimer = 0;
  world.enemyTimer = 0;

  world.shootInterval = 0.2;
  world.enemyInterval = 1.5;

  world.gameOver = false;
  world.endSoundPlayed = false;

  return world;
};

const setup = () => {
  return createWorld();
};

const initializeWindow = (screen) => {
  const { width, height, FPS } = screen;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(width, height, "space shooter");
  r.SetTargetFPS(FPS);
};

const update = (world) => {
  if (world.gameOver) return;
  const dt = r.GetFrameTime();

  p.updatePlayerSpaceShip(world);
  b.updateBullets(world, dt);
  c.removeOutOfBoundBullets(world);

  e.generateEnemies(world, dt);
  e.updateEnemies(world, dt);

  c.handleBulletEnemyCollision(world);
  c.handlePlayerEnemyCollision(world);
};

const draw = (world) => {
  const { player } = world;
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  r.DrawTexturePro(
    world.texture,
    { x: 0, y: 0, width: 341, height: 343 },
    { x: player.x, y: player.y, width: 100, height: 100 },
    { x: 0, y: 0 },
    0,
    r.WHITE,
  );

  b.drawBullets(world);
  e.drawEnemies(world);

  if (world.gameOver) {
    r.DrawText("GAME OVER...", 200, 200, 70, r.RED);
  }

  r.EndDrawing();
};

const teardown = (world) => {
  r.UnloadSound(world.hitSound);
  r.UnloadSound(world.endSound);

  r.UnloadTexture(world.gameEnd);
  r.UnloadTexture(world.texture);
  r.UnloadTexture(world.enemy);

  r.CloseAudioDevice();
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
