const theFilter = require("../input");

describe("Validate The Input Field", () => {
  test("Check If Name Is Empty", () => {
    expect(theFilter()).toBe("Unknown");
    //  Expected: "Unknown";
    //  Received: undefined;
  });

  test("Check For Spaces (Start + End)", () => {
    expect(theFilter(" Osama ")).toBe("Osama");
    expect(theFilter(" Osama")).toBe("Osama");
    expect(theFilter("Osama ")).toBe("Osama");
  });

  test("Check If Name Length > 10 Characters", () => {
    expect(theFilter("Osama_Mohamed_Elsayed")).toBe("Osama_Moha");
  });

  test("Check If Name Not Starts With Underscore", () => {
    expect(theFilter("_Osama")).toBe("Osama");
  });
});
