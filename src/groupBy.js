const data = [
  { id: 1, product: "A", quantity: 3 },
  { id: 2, product: "B", quantity: 1 },
  { id: 3, product: "C", quantity: 0 },
  { id: 4, product: "D", quantity: 7 },
  { id: 5, product: "E", quantity: 10 },
];

const r = Object.groupBy(data, (i) => {
  return i.quantity > 5 ? "enough" : "re stock";
});

console.log(r);
