const r = require("raylib");
const updatePlayerSpaceShip = (world) => {
  const { player } = world;
  if (r.IsKeyDown(r.KEY_RIGHT) && player.x < 650) {
    player.x += 5;
  }

  if (r.IsKeyDown(r.KEY_LEFT) && player.x > -50) {
    player.x -= 5;
  }
};

module.exports = { updatePlayerSpaceShip };
