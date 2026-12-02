const utils = require('../util/fileUtil');

const firstStar = (input) => {
  let reduced = input.map(x => parseInt(x))
    .reduce((a, c) => (a[c] = (a[c] || 0) + 1, a), {});
  let result = Object.keys(reduced)
    .sort((a, b) => reduced[b] - reduced[a])
    .slice(0, 3)
    .reduce((a, b) => a * b);

  return result;
}

const secondStar = (input) => {
  let reduced = input.map(x => parseInt(x))
    .reduce((a, c) => (a[c] = (a[c] || 0) + 1, a), {});
  let result = Object.keys(reduced)
    .sort((a, b) => reduced[a] - reduced[b])
    .slice(0, 3)
    .reduce((a, b) => a * b);

  return result;
}

exports.run = () => {
  let input = utils.getInput('2026', 'day01', '\n');
  console.log('Answer for first star', firstStar(input));
  console.log('Answer for second star', secondStar(input));
}

exports.runOne = firstStar;
exports.runTwo = secondStar;
