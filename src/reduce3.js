const players = [
  { id: 1, playerName: "A", score: 10 },
  { id: 2, playerName: "B", score: 20 },
  { id: 3, playerName: "C", score: 30 },
  { id: 4, playerName: "D", score: 40 },
  { id: 5, playerName: "E", score: 50 },
];

// const r = players.reduce((acc, current) => {
//   const prevTotal = Array.isArray(acc) ? acc[0].scoreTotal : acc.score;
//   return [{ scoreTotal: Array.isArray(acc) ? acc[0].scoreTotal : acc.score + current.score }];
// });

const r = players.reduce((acc, current) => [
  { scoreTotal: (acc[0]?.scoreTotal ?? acc.score) + current.score },
]);

console.log("=>", r); // Output: => [ { scoreTotal: 150 } ]

console.log("=>", r);

// const r = players.reduce(
//   (acc, current) => {
//     console.log(acc);
//     return [...acc, { ...current, scoreTotal: 0 + current.score }];
//   },
//   [{ id: 0, playerName: "Z", score: 0, scoreTotal: 0 }],
// );

// console.log("=>", r);
