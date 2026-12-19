const players = [
  { id: 1, playerName: "A", score: 10 },
  { id: 2, playerName: "B", score: 20 },
  { id: 3, playerName: "C", score: 30 },
  { id: 4, playerName: "D", score: 40 },
  { id: 5, playerName: "E", score: 50 },
];

const startValue = 0;

const r = players.reduce((acc, current) => {
  return (acc += current.score);
}, startValue);

console.log("=>", r);
