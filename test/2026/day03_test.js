const sut = require('../../src/2026/day03');
const fs = require('fs');
const assert = require('assert');

describe('2026 - 03', () => {

  describe('firstStar', () => {
    let input = fs.readFileSync('./test/data/2026/day03-1', 'utf8').split('\n');

    it(' should count squares in the forest', () => {
      assert.strictEqual(sut.runOne(input), 30);
    });

  });

  describe('secondStar', () => {
    let input = fs.readFileSync('./test/data/2026/day03-2', 'utf8').split('\n');

    it(' should count squares in the forest even if the map has to rotate', () => {
      assert.strictEqual(sut.runTwo(input), 196);
    });

  });

});

