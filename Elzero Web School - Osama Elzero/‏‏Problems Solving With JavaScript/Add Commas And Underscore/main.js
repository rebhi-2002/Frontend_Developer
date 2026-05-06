function addCommasAndUnderscore(num) {
  // Convert To String
  // let result = num.toString(); // 120510650 | number to string بتحولك ال
  // let result = num.toLocaleString(); // 120,510,650 | الموجودة في النظام Localization على حسب ال string بتحول الرقم إلى
  // let result = num.toLocaleString("ar-EG"); // ١٢٠٬٥١٠٬٦٥٠
  // Link:- developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString
  let result = num.toLocaleString(); // Try Another Solution With RegExp
  // Convert To Array
  result = result.split(""); // (11) ['1', '2', '0', ',', '5', '1', '0', ',', '6', '5', '0']
  // Update The Last Comma Value
  // console.log(length - 4); // "," // Index 7 from left
  result[result.length - 4] = "_";
  // Convert To String
  result = result.join(""); // 120,510_650
  return result;
}

console.log(addCommasAndUnderscore(120)); // 120
console.log(addCommasAndUnderscore(1530)); // 1_530
console.log(addCommasAndUnderscore(120510650)); // 120,510_650
console.log(addCommasAndUnderscore(510650480910)); // 510,650,480_910
console.log(addCommasAndUnderscore(12069057014032)); // 12,069,057,014_032
