/*
  String Syntax + Character Escape Sequences
  \ Escape + Line Continue
  \
*/

console.log('Elzero'); // Elzero
console.log("Elzero"); // Elzero
//console.log('Elzero Web 'School''); // Uncaught SyntaxError: missing ) after argument list
console.log('Elzero Web "School"'); // Elzero Web "School"
console.log("Elzero Web 'School'"); // Elzero Web 'School'
console.log("Elzero Web \"School\""); // Elzero Web "School"
console.log('Elzero Web \'School\''); // Elzero Web 'School'
console.log('Elzero \\ Web \'School\''); // Elzero \ Web 'School'
console.log("Elzero \
Web \
School"); // Elzero Web School
console.log("Elzer\nWeb\nSchool");
/*
Elzer
Web
School
*/