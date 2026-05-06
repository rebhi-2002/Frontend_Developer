// function removeCharFrom(word, c) {
//   return word
//     .split("")
//     .filter(function (char) {
//       return char !== c.toLowerCase() && char !== c.toUpperCase();
//     })
//     .join("");
// }

// Arrow Function Version
// ES(6)

function removeCharFrom(word, c) {
  return word
    .split("")
    .filter((x) => x !== c.toLowerCase() && x !== c.toUpperCase())
    .join("");
}

console.log(removeCharFrom("ElddzeroD WebDD ddSchool", "d"));
console.log(removeCharFrom("ElxzeroX Web Sxchool", "x"));
console.log(removeCharFrom("Elzero@ Web@@ @@School", "@"));

// "ddDDElzeroddDD".replace(/d/gi, ""); // Elzero Web School
