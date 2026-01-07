const chai = require('chai');
const chaiHttp = require('chai-http');
const assert = chai.assert;
const server = require('../server');

chai.use(chaiHttp);

suite('Functional Tests', () => {
    const validPuzzle = '1.5..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.37.';

    suite('POST /api/solve', () => {
        test('Solve a puzzle with valid puzzle string', (done) => {
            chai.request(server).post('/api/solve').send({ puzzle: validPuzzle }).end((err, res) => {
                assert.equal(res.status, 200);
                assert.property(res.body, 'solution');
                done();
            });
        });
        // Add missing puzzle, invalid chars, incorrect length, unsolvable tests here...
    });

    suite('POST /api/check', () => {
        test('Check a puzzle placement with all fields', (done) => {
            chai.request(server).post('/api/check').send({ puzzle: validPuzzle, coordinate: 'A2', value: '3' }).end((err, res) => {
                assert.isTrue(res.body.valid);
                done();
            });
        });
        // Add conflict tests, missing fields, invalid coordinates, etc. here...
    });
});