/*
  DOM Chllenge
*/

let myBody = document.createElement("body");
let myHeader = document.createElement("header");
let myLogo = document.createElement("div");
let myUl = document.createElement("ul");
let myLi = document.createElement("li");
let myContent = document.createElement("div");
let myProduct = document.createElement("div");
let mySpan = document.createElement("span");
let myFooter = document.createElement("footer");

myHeader.className = "website-head";
myLogo.className = "logo";
myLogo.title = "Website Logo";
myUl.className = "menu";
myContent.className = "content";
myProduct.className = "product";
myFooter.className = "footer";

myHeader.appendChild(myLogo);
myLogo.appendChild(document.createTextNode("Elzero"));
myHeader.appendChild(myUl);
myUl.appendChild(myLi);
myLi.appendChild(document.createTextNode("Home"));
myLi.appendChild(document.createTextNode("About"));
myLi.appendChild(document.createTextNode("Service"));
myLi.appendChild(document.createTextNode("Contact"));

myContent.appendChild(myProduct);
myProduct.appendChild(mySpan);
mySpan.appendChild(document.createTextNode("1"));
myProduct.appendChild(document.createTextNode("product"));

myFooter.appendChild(document.createTextNode("Copyright 2021"));

myBody.appendChild(myHeader);
myBody.appendChild(myContent);
myBody.appendChild(myFooter);

document.body.appendChild(myBody);
console.log(myBody);

myBody.style.cssText =
  "margin: 0px;background-color: rgb(236, 236, 236);font-family: Tohama, Arial;";
myHeader.style.cssText =
  "display: flex;padding: 20px;background-color: rgb(255, 255, 255);justify-content: space-between;align-items: center;";
myLogo.style.cssText =
  "font-weight: bold;color: rgb(35, 169, 110);font-size: 26px;";
myUl.style.cssText = "padding: 0;margin: 0px;display: flex;list-style: none;";
myContent.style.cssText =
  "display: flex;padding: 20px;flex-wrap: wrap;justify-content: center;gap: 20px;min-height: calc(100vh - 142px);box-sizing: border-box;";
myProduct.style.cssText =
  "padding: 20px;background-color: rgb(255, 255, 255);border: 1px solid rgb(221, 221, 221);width: calc((100% - 40px) / 3);box-sizing: border-box;text-align: center;color: rgb(136, 136, 136);border-radius: 6px;";
mySpan.style.cssText =
  "font-size: 40px;color: black;font-weight: normal;display: block;margin-bottom: 10px;margin-top: 10px;";
myFooter.style.cssText =
  "background-color: rgb(35, 169, 110);font-size: 26px;text-align: center;padding: 20px;color: rgb(255, 255, 255);";
