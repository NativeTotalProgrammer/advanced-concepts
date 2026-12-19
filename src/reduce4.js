const hashMapLetters = (str = "") => {
  const myDic = {};
  for (let l of str) {
    l in myDic ? (myDic[l] += 1) : (myDic[l] = 1);
  }

  return myDic;
};

const letters = "sdqwqweadssfdvfdbgnhjmuioiuoiloololopoiioiuiuyhgfvdQQQ";
console.log(hashMapLetters(letters));
