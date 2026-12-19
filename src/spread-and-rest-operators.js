const arr = [1, 2, 3, 4, 5];

function myFn(a, b, c, d, e) {
  console.log(a, b, c, d, e);
  return "Peace and Love";
}

console.log(myFn(...arr));
