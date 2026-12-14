import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

test("Win directions and draw", async (t) => {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  t.after(() => server.close());
  const { calculateWinner } = await server.ssrLoadModule(
    "/src/component/tic-tac-toe/index.jsx",
  );
  for (const line of [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [2, 4, 6],
  ]) {
    const cells = Array(9).fill(null);
    for (const index of line) cells[index] = "O";
    assert.equal(calculateWinner(cells), "O");
  }
  assert.equal(calculateWinner([..."XOXXOOOXX"]), null);
});
