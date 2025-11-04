//Bài 1
console.log("Bài 1:");
const arr1 = [[1, 2, 3], [4, 5], [6]];
let sum = arr1
  .flat(Infinity)
  .reduce((acc, item) => (Number.isFinite(item) ? (acc += item) : acc), 0);
console.log("🚀 ~ sum:", sum);
console.log("====================");

//Bài 2
console.log("Bài 2:");
const arr2 = [
  [1, 2],
  [3, 4],
  [5, 6],
];

const flatArr = arr2.flat(Infinity);
console.log("🚀 ~ flatArr:", flatArr);
console.log("====================");

//Bài 3
console.log("Bài 3:");
const arr3 = [
  [1, 2, 3],
  [4, 5, 6],
];

let evenCount = arr3
  .flat(Infinity)
  .reduce((acc, item) => (item % 2 === 0 ? ++acc : acc), 0);
console.log("🚀 ~ evenCount:", evenCount);
console.log("====================");

//Bài 4
console.log("Bài 4:");
const arr4 = [[3, 9], [1, 5, 10], [8]];
let max = arr4
  .flat(Infinity)
  .reduce((acc, item) => (Number.isFinite(item) && item > acc ? item : acc), -Infinity); //ktra được với số âm
console.log("🚀 ~ max:", max);
console.log("====================");

//Bài 5
console.log("Bài 5:");
const arr = [
  [1, 2, 3],
  [2, 3, 4],
  [4, 5],
];

const uniqueArr = arr.flat(Infinity).reduce((acc, item) => {
  if (!acc.includes(item)) {
    acc.push(item);
  }
  return acc;
}, []);
console.log("🚀 ~ uniqueArr:", uniqueArr);
