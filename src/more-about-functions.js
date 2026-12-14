const words = ["peace", "   peace", " peace "];

const idx = words.findIndex((str) => str === " peace ");
const idx2 = words.indexOf(" peace ");

// console.log(idx);
// console.log(idx2);

const users = [
  { id: 1, username: "A", isActive: true },
  { id: 1, username: "A", isActive: true },
  { id: 1, username: "Luis", isActive: true },
];

const r = users.find((u) => {
  return u.username === "Luis";
});

// const r = users.every((u) => {
//   return u.username === "A";
// });

// const r = users.every((u) => {
//   return u.username === "A";
// });

console.log(r);
console.log(r.username);
