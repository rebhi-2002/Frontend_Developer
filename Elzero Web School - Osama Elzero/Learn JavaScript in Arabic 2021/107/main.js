/*
  BOM [Browser Object Model]
  - open(URL [Opt], Window Name Or Target Attr [Opt], Win Features [Opt], History Rep)
  - close()
  - Window Features
  --- width [Num]
  --- height [Num]
  --- left [Num]
  --- top [Num]

  Search
  - Window.Open Window Features
*/

//window.close();

setTimeout(function () {
  //window.open("", "_blank"); // _blank : Default
  //window.open("", "_self");
  //window.open("", "", "");
  //window.open("https://google.com", "_blank", "width=400,height=400");
  window.open("https://google.com", "_blank", "width=400,height=400,left=200,top=100");
}, 2000);
