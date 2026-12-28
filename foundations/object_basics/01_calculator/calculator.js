const add = function(a, b) {
	return a + b;
};

const subtract = function(a, b) {
	return a - b;
};

const sum = function(a) {
  let sum = 0;

  for (let num of a) {
    sum += num;
  }

  return sum;
};

const multiply = function(a) {
  let result = 1;

  for (let num of a) {
    result = result * num;
  }

  return result;
};

const power = function(a, b) {
	return a ** b;
};

const factorial = function(a) {
  let arr = [];

  for (let i = a; i > 0; i--) {
    arr.push(i);
  }

  return multiply(arr);
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
