/* ============================================================================== *|

function remove_dublicate_words_from(sentence) {
  let wordsList = sentence.split(" ");
  let result = [];
  for (let i = 0; i < wordsList.length; i++) {
    if (result.indexOf(wordsList[i]) === -1) {
      result.push(wordsList[i]);
    }
  }
  return result.join(" ");
}

/* ============================================================================== *|

function remove_dublicate_words_from(sentence) {
  let wordsList = sentence.split(" ");
  // console.log(wordsList); // (6) ['Hello', 'Elzero', 'Web', 'Web', 'Hello', 'School']

  let newSet = new Set(wordsList);
  // console.log(newSet); // Set(4) {'Hello', 'Elzero', 'Web', 'School'}

  // let arrayFromSet = [...newSet];
  let arrayFromSet = Array.from(newSet);
  // console.log(arrayFromSet); // (4) ['Hello', 'Elzero', 'Web', 'School']

  let joinWords = arrayFromSet.join(" ");
  console.log(joinWords); // Hello Elzero Web School
}

/* ============================================================================== */

function remove_dublicate_words_from(sentence) {
  return [...new Set(sentence.split(" "))].join(" ");
  return Array.from(new Set(sentence.split(" "))).join(" ");
}

/* ============================================================================== */

console.log(remove_dublicate_words_from("Hello Elzero Web Web Hello School")); // Hello Elzero Web School
