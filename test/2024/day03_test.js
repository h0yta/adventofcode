const sut = require('../../src/2024/day03');
const fs = require('fs');
const assert = require('assert');

describe('2024 - 03', () => {

  describe('firstStar', () => {

    it(' should multiply all mul number', () => {
      assert.strictEqual(sut.runOne('xmul(2,4)%&mul[3,7]!@^do_not_mul(5,5)+mul(32,64]then(mul(11,8)mul(8,5))'), 161);
    });

  });

  describe('secondStar', () => {

    it(' should multiply all enabled mul numbers', () => {
      assert.strictEqual(sut.runTwo("xmul(2,4)&mul[3,7]!^don't()_mul(5,5)+mul(32,64](mul(11,8)undo()?mul(8,5))"), 48);
    });

  });

});

