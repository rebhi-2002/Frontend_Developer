/*
  DOM [Deal With Elements]
  - before [Element || String]
  - after [Element || String]
  - append [Element || String]
  - prepend [Element || String]
  - remove
*/

let element = document.getElementById("my-div");
let createdP = document.createElement("p");

// element.before("Hello From JS");
// element.after("Hello From JS");

// element.before(createdP);

// element.append("Hello From JS");
// element.prepend("Hello From JS");
// element.append(createdP);
// element.prepend(createdP);

// element.remove(); // ويظهرلك العنصر display: none ييجي واحد يلغي ال (css في ال) display: none بعكس لما تيجي تقله
// من الصفحة remove completely طبعا لازم تفرق بين انت محتاج تخفيه على شان هتظهره تاني وعادي لو الشخص شافه ولا محتاج انو يتعملو
