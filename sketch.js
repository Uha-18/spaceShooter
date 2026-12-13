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
  world.texture = r.LoadTexture("spaceshooter.png");
  world.enemy = r.LoadTexture("enemy.png");
  world.player = { x: world.screen.width / 2.6, y: 700 };
  world.bullet = { x: world.player.x, y: world.player.y };
  world.bullets = [];
  world.shootTimer = 0;
  world.shootInterval = 0.1;
  world.enemies = [];
  world.enemyTimer = 0;
  world.enemyInterval = 1.5;
  world.gameOver = false;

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
    { x: 0, y: 0, width: 739, height: 400 },
    { x: player.x, y: player.y, width: 200, height: 100 },
    { x: 0, y: 0 },
    0,
    r.WHITE,
  );

  b.drawBullets(world);
  e.drawEnemies(world);
  if (world.gameOver) r.DrawText(`GAME OVER...`, 250, 300, 50, r.GRAY);
  r.EndDrawing();
};

const teardown = () => {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
