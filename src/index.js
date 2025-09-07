const myReduceRight = (arr, callback, starValue) => {
  let result;
  if (starValue) {
    result = starValue;
    for (let i = arr.length - 1; i > 0; i--) {
      result = callback(result, arr[i], i, arr);
    }
  } else {
    result = arr[arr.length - 1];
    for (let i = arr.length - 1; i > 0; i--) {
      result = callback(result, arr[i - 1], i, arr);
    }
  }
  return result;
};
const arrOfArr = [
  [1, 2],
  [3, 4],
  [5, 6],
];
console.log(myReduceRight(arrOfArr, (a, b) => a.concat(b)));
