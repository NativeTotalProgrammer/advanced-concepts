const users = [
  { id: 1, name: "A", score: 10 },
  { id: 2, name: "B", score: 1 },
  { id: 3, name: "C", score: 1 },
  { id: 4, name: "D", score: 1 },
  { id: 5, name: "E", score: 10 },
];

// const groupingData = users.reduce(
//   (collector, current, idx, arr) => {
//     console.log(current);
//     return {
//       sumOfIds: (collector.sumOfIds += current.id),
//       str: (collector.str += current.name),
//       points: (collector.points += current.score),
//     };
//   },
//   { sumOfIds: 0, str: "", points: 0 },
// );

// console.log("=>", groupingData);

const inicial = { sumOfIds: 0, str: "", points: 0 };

const groupingData = users.reduce((collector, current) => {
  console.log(collector);
  return {
    sumOfIds: collector.sumOfIds + current.id,
    str: collector.str + current.name,
    points: collector.points + current.score,
  };
}, inicial);

console.log(inicial); // { sumOfIds: 0, str: "", points: 0 } -> ¡100% intacto!
console.log(groupingData); // { sumOfIds: 15, str: "ABCDE", points: 23 }
