const utils = require('../util/fileUtil');

// I solved the first star, but got stuck on the other.
// Then I let Claude solve both and this is the results...

const firstStar = (input) => {
  let { width, trees, isTree } = parse(input);
  let count = 0;
  for (const [x, y] of trees) {
    for (let d = 1; x + d < width; d++) {
      if (hasSquare(isTree, x, y, d, 0)) count++;
    }
  }
  return count;
}

const secondStar = (input) => {
  let { trees, isTree } = parse(input);
  let count = 0;
  for (const [x, y] of trees) {
    for (const [qx, qy] of trees) {
      const dx = qx - x;
      const dy = qy - y;
      if (dx > 0 && dy >= 0 && hasSquare(isTree, x, y, dx, dy)) count++;
    }
  }
  return count;
}

const parse = (rows) => {
  const height = rows.length;
  const width = Math.max(...rows.map((r) => r.length));
  const grid = new Uint8Array(width * height);
  const trees = [];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < rows[y].length; x++) {
      if (rows[y][x] === "#") {
        grid[y * width + x] = 1;
        trees.push([x, y]);
      }
    }
  }

  const isTree = (x, y) =>
    x >= 0 && y >= 0 && x < width && y < height && grid[y * width + x] === 1;

  return { width, height, trees, isTree };
}

function hasSquare(isTree, x, y, dx, dy) {
  return (
    isTree(x + dx, y + dy) &&
    isTree(x + dx - dy, y + dy + dx) &&
    isTree(x - dy, y + dx)
  );
}

exports.run = () => {
  let input = utils.getInput('2026', 'day03', '\n');
  console.log('Answer for first star', firstStar(input));
  console.log('Answer for second star', secondStar(input));
}

exports.runOne = firstStar;
exports.runTwo = secondStar;
