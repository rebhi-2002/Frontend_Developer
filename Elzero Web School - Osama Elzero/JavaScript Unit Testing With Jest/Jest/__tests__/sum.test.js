const theSum = require("../sum");

/*
  test(name, fn, timeout) fn: Function
  it(name, fn, timeout) // it: Alias Name
  describe(name, fn); // describe('', () => {});
*/

/*

test("Return The Number", () => {
  expect(theSum(10)).toBe(10);
});

test("Return The Number 1 + Number 2", () => {
  expect(theSum(15, 25)).toBe(40);
});

test("Return The Number 1 + Number 2 + Number 3", () => {
  expect(theSum(10, 20, 30)).toBe(60);
});

// test("Return Null If No Number", () => {
//   expect(theSum()).toBe(0);
// });

test("Return 0 If No Number", () => {
  expect(theSum()).toBe(0);
});

test("Return The Number 1 + Number 2 + Number 3 + Number 4", () => {
  expect(theSum(10, 20, 30, 10)).toBe(70);
});

test("Return The Sum Result Of All Numbers", () => {
  expect(theSum(1, 9, 10, 40, 20, 10, 100, 10)).toBe(200);
});

// console.log([].reduce((a, b) => a + b));
// ● Test suite failed to run
// TypeError: Reduce of empty array with no initial value at Array.reduce (<anonymous>)

console.log([].reduce((a, b) => a + b, 1));
// ● Console
// console.log 1

*/

describe("Check The Numbers Sum Total", () => {
  describe.only("If No Numbers Or Only One Number", () => {
    test("Return 0 If No Number", () => {
      expect(theSum()).toBe(0);
    });

    test("Return The Number", () => {
      expect(theSum(10)).toBe(10);
    });
  });

  describe.skip("If More Than One Number", () => {
    // test.only("Return The Number 1 + Number 2", () => {
    //   expect(theSum(15, 25)).toBe(40);
    // });

    // test.only("Return The Number 1 + Number 2 + Number 3", () => {
    //   expect(theSum(10, 20, 30)).toBe(60);
    // });

    // test.skip("Return The Number 1 + Number 2", () => {
    //   expect(theSum(15, 25)).toBe(40);
    // });

    test("Return The Number 1 + Number 2", () => {
      expect(theSum(15, 25)).toBe(40);
    });

    test("Return The Number 1 + Number 2 + Number 3", () => {
      expect(theSum(10, 20, 30)).toBe(60);
    });

    // test.skip("Return The Number 1 + Number 2 + Number 3 + Number 4", () => {
    //   expect(theSum(10, 20, 30, 10)).toBe(70);
    // });

    test("Return The Number 1 + Number 2 + Number 3 + Number 4", () => {
      expect(theSum(10, 20, 30, 10)).toBe(70);
    });

    test("Return The Sum Result Of All Numbers", () => {
      expect(theSum(1, 9, 10, 40, 20, 10, 100, 10)).toBe(200);
    });
  });
});

console.log([].reduce((a, b) => a + b, 0));
