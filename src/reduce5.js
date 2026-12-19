const letters = "llllluuu";
const hashMapLetters = [...letters].reduce(
  (acc, current) =>
    current in acc
      ? { ...acc, [current]: acc[current] + 1 }
      : { ...acc, [current]: 1 },
  {},
);
console.log(hashMapLetters);

// { l : 5, u : 3}
