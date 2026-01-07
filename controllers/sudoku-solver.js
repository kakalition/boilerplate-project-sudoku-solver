class SudokuSolver {
  validate(puzzleString) {
    if (!puzzleString) return { error: 'Required field missing' };
    if (puzzleString.length !== 81) return { error: 'Expected puzzle to be 81 characters long' };
    if (/[^1-9.]/.test(puzzleString)) return { error: 'Invalid characters in puzzle' };
    return true;
  }

  checkRowPlacement(puzzleString, row, column, value) {
    let grid = this.transform(puzzleString);
    for (let i = 0; i < 9; i++) {
      if (grid[row][i] == value && i != column) return false;
    }
    return true;
  }

  checkColPlacement(puzzleString, row, column, value) {
    let grid = this.transform(puzzleString);
    for (let i = 0; i < 9; i++) {
      if (grid[i][column] == value && i != row) return false;
    }
    return true;
  }

  checkRegionPlacement(puzzleString, row, column, value) {
    let grid = this.transform(puzzleString);
    let startRow = Math.floor(row / 3) * 3;
    let startCol = Math.floor(column / 3) * 3;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (grid[startRow + i][startCol + j] == value && (startRow + i != row || startCol + j != column)) {
          return false;
        }
      }
    }
    return true;
  }

  transform(puzzleString) {
    let grid = [];
    for (let i = 0; i < 9; i++) {
      grid.push(puzzleString.slice(i * 9, i * 9 + 9).split(''));
    }
    return grid;
  }

  solve(puzzleString) {
    const validation = this.validate(puzzleString);
    if (validation !== true) return validation;

    let grid = this.transform(puzzleString);
    if (this.recursiveSolve(grid)) {
      return { solution: grid.flat().join('') };
    }
    return { error: 'Puzzle cannot be solved' };
  }

  recursiveSolve(grid) {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (grid[row][col] === '.') {
          for (let num = 1; num <= 9; num++) {
            let val = num.toString();
            if (this.isValid(grid, row, col, val)) {
              grid[row][col] = val;
              if (this.recursiveSolve(grid)) return true;
              grid[row][col] = '.';
            }
          }
          return false;
        }
      }
    }
    return true;
  }

  isValid(grid, row, col, val) {
    for (let i = 0; i < 9; i++) {
      if (grid[row][i] === val || grid[i][col] === val) return false;
    }
    let startRow = Math.floor(row / 3) * 3;
    let startCol = Math.floor(col / 3) * 3;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (grid[startRow + i][startCol + j] === val) return false;
      }
    }
    return true;
  }
}

module.exports = SudokuSolver;