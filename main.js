const s = require("./sketch");

const loop = (world) => {
  while (s.running()) {
    s.update(world);
    s.draw(world);
  }
};

const main = () => {
  const world = s.setup();
  loop(world);
  s.teardown(world);
};
main();
