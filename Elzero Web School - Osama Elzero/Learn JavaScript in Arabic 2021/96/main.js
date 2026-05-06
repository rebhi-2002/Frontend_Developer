/*
  DOM CSS
  - style
  - cssText
  - removeProperty(propertyName) [Inline, Stylesheet]
  - setProperty(propertyName, value, priority)
*/

let element = document.getElementById("my-div");

element.style.color = "red";
// element.style.backgroundColor = "red";
element.style.fontWeight = "bold";

element.style.cssText = "font-weight: bold; color: green; opacity: 0.9;";

element.style.removeProperty("color");
element.style.setProperty("font-size", "40px", "important");

// console.log(document.styleSheets); // StyleSheetList {0: CSSStyleSheet, length: 1}
// console.log(document.styleSheets[0]); // CSSStyleSheet {ownerRule: null, type: 'text/css', href: 'file:///D:/%D9%85%D8%AC%D9%84%D8%AF%20%D8%AC%D8%AF…arn%20JavaScript%20in%20Arabic%202021/96/main.css', ownerNode: link, parentStyleSheet: null, …}
// console.log(document.styleSheets[0].rules); //CSSRuleList {0: CSSStyleRule, length: 1}
// console.log(document.styleSheets[0].rules[0]);

document.styleSheets[0].rules[0].style.removeProperty("line-height");
document.styleSheets[0].rules[0].style.setProperty("background-color", "red", "important");
