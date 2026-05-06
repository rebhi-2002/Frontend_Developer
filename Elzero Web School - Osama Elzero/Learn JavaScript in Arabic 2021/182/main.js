/*
  Promise XHR
*/

// let myRequest = new XMLHttpRequest();
// myRequest.onreadystatechange = function () {
//   if (this.readyState === 4 && this.status === 200) {
//     let jsData = JSON.parse(this.responseText);
//     for (let i = 0; i < jsData.length; i++) {
//       let div = document.createElement("div");
//       let repoName = document.createTextNode(jsData[i.name]);
//       div.appendChild(repoName);
//       document.body.appendChild(div);
//     }
//   }
// };

// myRequest.open("GET", "https://api.github.com/users/elzerowebschool/repos");
// myRequest.send();

// ==================================================================

const getData = (apiLink) => {
  new Promise((resolve, reject) => {
    let myRequest = new XMLHttpRequest();
    myRequest.onload = function () {
      if (this.readyState === 4 && this.status === 200) {
        resolve(JSON.parse(this.responseText));
      } else {
        reject(Error("No Data Found"));
      }
    };
    myRequest.open("GET", apiLink);
    myRequest.send();
  });
};

getData("https://api.github.com/users/elzerowebschool/repos")
  .then((result) => {
    result.length = 10;
    return result;
  })
  .then((result) => console.log(result[0].name))
  .catch((rej) => console.log(rej));

// "https://api.github.com/users/elzerowebschool/repos"

//   let jsData = JSON.parse(this.responseText);
//   for (let i = 0; i < jsData.length; i++) {
//     let div = document.createElement("div");
//     let repoName = document.createTextNode(jsData[i.name]);
//     div.appendChild(repoName);
//     document.body.appendChild(div);
//   }
