/*
  Identifiers
  - Name Conventions And Rules
  - Reserved Words
*/

// JavaScript طريقة التسمية السليمة الخاصة بال
var userName = "Sayed";

console.log(userName);

/*
  - var us er = "Sayed"; // the space not valid => var us = er = "Sayed";
  - var 1user = "Sayed"; // بتاعك برقم لكن ممكن تحط الرقم في النص أو في الأخر identifier مينفعش تبدأ اسم ال

  - var #$_us1$_er_$ = "Sayed"; // سواء في الأول أو في النص أو في الآخر special character بنفعش تحط أي
  - var @$_us1$_er_$ = "Sayed"; // سواء في الأول أو في النص أو في الآخر special character بنفعش تحط أي
  - var $_us1$@_er_$ = "Sayed"; // سواء في الأول أو في النص أو في الآخر special character بنفعش تحط أي

  // حساس case sensitive الاسم
  - var user = "Sayed";
  - var User = "Ahmed";

  // الكلمات المجحوزة
  - var var = "Sayed"; // 'var' is not allowed as a variable declaration name.
  - var if = "Sayed"; //
  - var function = "Sayed"; //
*/

/* // VALID
  - var us1er1 = "Sayed"; // بتاعك برقم لكن ممكن تحط الرقم في النص أو في الأخر identifier مينفعش تبدأ اسم ال
  - var _us1_er_ = "Sayed"; // في أي مكان في الإٍسم identifier و تحط ال underscore ب identifier تقدر تبدأ اسم ال
  - var $_us1$_er_$ = "Sayed"; // في أي مكان برضو dollar sign وتحط ال dollar sign ب identifier بتقدر تبدأ الإسم بتاع ال
*/
