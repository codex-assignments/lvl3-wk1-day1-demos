"use strict";

// COMMONJS
// function add(x, y) {
//     const result = x + y;
//     console.log(result);
//     return result
// }

// module.exports = add



// type: module
export default function add(x, y) {
  const result = x + y;
  console.log(result);
  return result;
}

export function subtract(x, y) {
  const result = x - y;
  console.log(result);
  return result;
}

export function divide(x, y) {
  const result = x/y;
  console.log(result);
  return result;
}

