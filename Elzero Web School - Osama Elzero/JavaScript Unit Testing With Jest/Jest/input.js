/*
  [1] If No Name Is Given It Will Show "Unknown"
  [2] If Name Starts Or End With Space It Will Ne Trimmed
  [3] If Name Length > 10 It Will Show Only First 10 Characters
  [4] If Name Starts With Underscore It Will Not Show The Underscore
*/

function filterName(name) {
  if (name === undefined) {
    name = "Unknown";
  }

  if (name.startsWith(" ") || name.endsWith(" ")) {
    name = name.trim();
    // String.trim(): string
    // Removes the leading and trailing white space and line terminator characters from a string.
  }

  if (name.length > 10) {
    name = name.substring(0, 10); // => 0,1,2,3,4,5,6,7,8,9
    // String.substring(start: number, end?: number | undefined): string
    // The zero-based index number indicating the beginning of the substring.
    // Returns the substring at the specified location within a String object.
  }

  if (name.startsWith("_")) {
    name = name.substring(1); // from 1 to (infinity) ∞
  }

  return name;
}

module.exports = filterName;
