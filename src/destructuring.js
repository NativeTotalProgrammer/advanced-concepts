const obj = {
  a: "A",
  e: "E",
  i: "I",
  o: "O",
  u: "U",
};

const { a = "", e = "", i = "", o = "", u = "" } = obj;

let vowels = `${a}${e}${i}${o}${u}`;

console.log(vowels);
