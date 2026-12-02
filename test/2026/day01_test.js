const sut = require('../../src/2026/day01');
const fs = require('fs');
const assert = require('assert');

describe('2026 - 01', () => {

  describe('firstStar', () => {
    let input = fs.readFileSync('./test/data/2026/day01-1', 'utf8').split('\n');

    it(' should multiple the three most common numbers', () => {
      assert.strictEqual(sut.runOne(input), 186276);
    });

  });

  describe('secondStar', () => {
    let input = fs.readFileSync('./test/data/2026/day01-2', 'utf8').split('\n');

    it(' should multiple the three least common numbers', () => {
      assert.strictEqual(sut.runTwo(input), 193050);
    });

  });

});

