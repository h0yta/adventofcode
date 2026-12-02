const utils = require('../util/fileUtil');

const firstStar = (input) => {
  let waypoints = 'roygbv';
  let pos = 0;
  return input.map(x => {
    let index = waypoints.indexOf(x);
    let result;
    if (index === pos) {
      result = 6;
    } else if (index > pos) {
      result = index - pos;
    } else {
      result = 6 - pos + index;
    }
    pos = index;
    return result;
  }).reduce((a, b) => a + b);
}

const secondStar = (input) => {
  let waypoints = 'roygbv';
  let pos = 0;
  return input.sort((a, b) =>
    (waypoints.indexOf(b) === 0 ? 6 : waypoints.indexOf(b)) -
    (waypoints.indexOf(a) === 0 ? 6 : waypoints.indexOf(a)))
    .map(x => {
      let index = waypoints.indexOf(x);
      let result;
      if (index === pos) {
        result = 6;
      } else if (index > pos) {
        result = index - pos;
      } else {
        result = 6 - pos + index;
      }
      pos = index;
      return result;
    }).reduce((a, b) => a + b);
}

exports.run = () => {
  let input = utils.getInput('2026', 'day02', '');
  console.log('Answer for first star', firstStar(input));
  console.log('Answer for second star', secondStar(input));
}

exports.runOne = firstStar;
exports.runTwo = secondStar;
