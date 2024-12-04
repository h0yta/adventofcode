const utils = require('../util/fileUtil');

const firstStar = (input) => {
  let instructions = parseInstruction(input);

  return instructions
    .map(instruction => instruction.left * instruction.right)
    .reduce((a, b) => a + b, 0);
}

const secondStar = (input) => {
  let filteredInput = finlterInstruction(input);
  let instructions = parseInstruction(filteredInput);

  return instructions
    .map(instruction => instruction.left * instruction.right)
    .reduce((a, b) => a + b, 0);
}

const parseInstruction = function (instruction) {
  let instrRegex = /(mul\((\d+),(\d+)\))/g;
  let matches = [];
  do {
    m = instrRegex.exec(instruction);
    if (m) {
      matches.push(
        {
          left: parseInt(m[2]),
          right: parseInt(m[3])
        }
      )
    }
  } while (m);

  return matches;
}

const finlterInstruction = function (instruction) {
  let filterRegex = /(do\(\)|^).*?(don't\(\)|$)/gs;
  let matches = [];
  do {
    m = filterRegex.exec(instruction);
    if (m) {
      matches.push(m[0])
    }
  } while (m);

  return matches.join('');
}

exports.run = () => {
  let input = utils.getCompleteInput('2024', 'day03');
  console.log('Answer for first star', firstStar(input));
  console.log('Answer for second star', secondStar(input));
}

exports.runOne = firstStar;
exports.runTwo = secondStar;
