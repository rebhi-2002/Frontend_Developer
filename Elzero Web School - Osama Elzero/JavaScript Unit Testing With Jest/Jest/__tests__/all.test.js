const allData = require("../all");

test("Check If Array Contains 6 Elements 1st Method", () => {
  expect(allData.length).toBe(6);
});

test("Check If Array Contains 6 Elements 2nd Method", () => {
  expect(allData).toHaveLength(6);
});

// test("Check If Array Contains 6 Elements 2nd Method", () => {
//   expect("Osamaa").toHaveLength(6);
// });
// test("Check If Array Contains 6 Elements 2nd Method", () => {
//   expect("Osama").toHaveLength(6);
// });

test("Check If Array Contains Number 3", () => {
  expect(allData).toContain(3);
});

test("Check If Array Not Contains Number 6", () => {
  expect(allData).not.toContain(6);
});

test("Check If Array Not Contains 5 Elements", () => {
  expect(allData).not.toHaveLength(5);
});

test("Check If Array Not Contains Number Zero", () => {
  for (let i = 0; i < allData.length; i++) {
    expect(allData[i]).not.toBe(0);
  }
  expect(allData).not.toContain(0);
});

test("Check If Array Contains Only Numbers 1st Method", () => {
  for (let i = 0; i < allData.length; i++) {
    expect(isNaN(allData[i])).toBe(false);
  }
});

test("Check If Array Contains Only Numbers 2nd Method", () => {
  for (let i = 0; i < allData.length; i++) {
    expect(isNaN(allData[i])).toBeFalsy();
  }
});

test("Check If Array Contains Only Numbers 3rd Method", () => {
  for (let i = 0; i < allData.length; i++) {
    expect(isNaN(allData[i])).not.toBeTruthy();
  }
});

test("Check If Array First Element Is Larger Than 1", () => {
  // expect(allData[0]).toBeGreaterThan(1);
  expect(allData[0]).toBeGreaterThanOrEqual(1);
});

// toBeGreaterThan | toBeGreaterThanOrEqual | toBeLessThan | toBeLessThanOrEqual

test("Check If Array First Element Is Less Than 5", () => {
  // expect(allData[0]).toBeLessThan(5);
  expect(allData[0]).toBeLessThanOrEqual(5);
});

test("Check For Undefined", () => {
  // let a = 1;
  let a;
  expect(a).toBeUndefined();
});

test("Check For Substring Inside String By RegExp", () => {
  let myString = "I Love Elzero Web School";
  expect(myString).toMatch(/Elzero/);
  // expect(myString).toMatch(/elzero/);
});

test("Check For Property Age", () => {
  let myObject1 = { name: "Osama", age: 37 };
  expect(myObject1).toHaveProperty("age");
  // expect(myObject).toHaveProperty("ages");
});

test("Check For Property Age Value Is 37", () => {
  let myObject2 = {
    name: "Osama",
    // age: 37,
    age: 38,
  };
  expect(myObject2).toHaveProperty("age", 38);
});

expect.extend({
  toBeLargerThan(received, target) {
    const pass = received > target;
    if (pass) {
      return {
        message: () => `Expected ${received} To Be Larger Than ${target}`,
        pass: true,
      };
    } else {
      return {
        message: () =>
          `Error: Expected ${received} To Be Larger Than ${target}; But ${received} Is Not Larger Than ${target}`,
        pass: false,
      };
    }
  },
});

test("Check If Number Is Larger Than Other Number", () => {
  // expect(10).toBeLargerThan(8);
  // expect(10).toBeLargerThan(12);
});

/*
expect.extend({
  toBeLargerThan(received, target) {
    const pass = received > target;
    if (pass) {
      return {
        message: () => `Expected ${received} To Be Larger Than ${target}`,
        pass: false,
      };
    } else {
      return {
        message: () =>
          `Error: Expected ${received} To Be Larger Than ${target}`,
        pass: true,
      };
    }
  },
});

test("Check If Number Is Larger Than Other Number", () => {
  // expect(10).toBeLargerThan(8);
  expect(10).toBeLargerThan(12);
});
*/

test("Check If Number Is Larger Than Other Number", () => {
  expect(10).toBeLargerThan(9);
});
