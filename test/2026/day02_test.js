const sut = require('../../src/2026/day02');
const fs = require('fs');
const assert = require('assert');

describe('2026 - 02', () => {

  describe('firstStar', () => {
    it('should calculate how long the robot travels', () => {
      assert.strictEqual(sut.runOne('obbvb'.split('')), 16);
      assert.strictEqual(sut.runOne('roygbv'.split('')), 11);
      assert.strictEqual(sut.runOne('vbgyor'.split('')), 30);
      assert.strictEqual(sut.runOne('vvvvvv'.split('')), 35);
    });

  });

  describe('secondStar', () => {
    it(' should calculate how long the robot could travel', () => {
      assert.strictEqual(sut.runTwo('rybryb'.split('')), 32);
      assert.strictEqual(sut.runTwo('vrvbvg'.split('')), 33);
    });

  });

});

