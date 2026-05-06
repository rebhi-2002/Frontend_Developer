/*
  Regular Expression

  Quantifiers
  n+    => One Or More
  n*    => zero or more
  n?    => zero or One
*/

let mails = "o@nn.sa osama@gmail.com elzero@gmail.net osama@mail.ru"; // All Emails

// let mailsRe = /\w@\w\w.sa/gi; // ['o@nn.sa']
// let mailsRe = /\w+@/gi; // (4) ['o@', 'osama@', 'elzero@', 'osama@']
// let mailsRe = /\w+@\w+/gi; // (4) ['o@nn', 'osama@gmail', 'elzero@gmail', 'osama@mail']
// let mailsRe = /\w+@\w+.(com|net)/gi; // (2) ['osama@gmail.com', 'elzero@gmail.net']
let mailsRe = /\w+@\w+.\w+/gi; // (4) ['o@nn.sa', 'osama@gmail.com', 'elzero@gmail.net', 'osama@mail.ru']

console.log(mails.match(mailsRe));

// ------------------------------------------------------------------------------------------

let nums = "0110 10 150 05120 0560 350 00"; // 0 Numbers Or No 0

// let numsRe = /0\d0/gi; // null
// let numsRe = /0\d+0/gi; // (3) ['0110', '05120', '0560']
let numsRe = /0\d*0/gi; // (4) ['0110', '05120', '0560', '00']

console.log(nums.match(numsRe));

// ------------------------------------------------------------------------------------------

let urls = "https://google.com http://www.website.net web.com"; // http + https

// let urlsRe = /https/gi; // ['https']
// let urlsRe = /https?/gi; // (2) ['https', 'http']
// let urlsRe = /https?:\/\//gi; // (2) ['https://', 'http://']
// let urlsRe = /https?:\/\/(www.)?/gi; // (2) ['https://', 'http://www.']
// let urlsRe = /https?:\/\/(www.)?\w+/gi; // (2) ['https://google', 'http://www.website']
// let urlsRe = /https?:\/\/(www.)?\w+.\w+/gi; // (2) ['https://google.com', 'http://www.website.net']
let urlsRe = /(https?:\/\/)?(www.)?\w+.\w+/gi; // (3) ['https://google.com', 'http://www.website.net', 'web.com']

console.log(urls.match(urlsRe));
