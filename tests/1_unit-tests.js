const chai = require('chai');
const assert = chai.assert;
const Solver = require('../controllers/sudoku-solver.js');
let solver = new Solver();

const validPuzzle = '1.5..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.37.';

suite('Unit Tests', () => {
    test('Logic handles a valid puzzle string of 81 characters', () => {
        assert.strictEqual(solver.validate(validPuzzle), true);
    });
    test('Logic handles a puzzle string with invalid characters', () => {
        assert.property(solver.validate(validPuzzle.replace('1', 'a')), 'error');
    });
    test('Logic handles a puzzle string that is not 81 characters', () => {
        assert.property(solver.validate('123'), 'error');
    });
    test('Logic handles a valid row placement', () => {
        assert.isTrue(solver.checkRowPlacement(validPuzzle, 0, 1, '3'));
    });
    test('Logic handles an invalid row placement', () => {
        assert.isFalse(solver.checkRowPlacement(validPuzzle, 0, 1, '5'));
    });
    test('Logic handles a valid column placement', () => {
        assert.isTrue(solver.checkColPlacement(validPuzzle, 0, 1, '3'));
    });
    test('Logic handles an invalid column placement', () => {
        assert.isFalse(solver.checkColPlacement(validPuzzle, 0, 1, '2'));
    });
    test('Logic handles a valid region placement', () => {
        assert.isTrue(solver.checkRegionPlacement(validPuzzle, 0, 1, '3'));
    });
    test('Logic handles an invalid region placement', () => {
        assert.isFalse(solver.checkRegionPlacement(validPuzzle, 0, 1, '2'));
    });
    test('Valid puzzle strings pass the solver', () => {
        assert.property(solver.solve(validPuzzle), 'solution');
    });
    test('Invalid puzzle strings fail the solver', () => {
        const invalid = '115..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.37.';
        assert.property(solver.solve(invalid), 'error');
    });
    test('Solver returns the expected solution', () => {
        const solution = '135762984946381257728459613694517832812936745357824196473298561581673429269145378';
        assert.strictEqual(solver.solve(validPuzzle).solution, solution);
    });
});