const letters = "llllluuu";
const hashMapLetters = [...letters].reduce((acc, current) => {
  return current in acc
    ? { ...acc, [current]: acc[current] + 1 }
    : { ...acc, [current]: 1 };
}, {});
console.log(hashMapLetters);
