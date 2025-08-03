const checkParity = (value) => {
  if (typeof value !== "number" || !Number.isInteger(value)) {
    return `${value} not is number`;
  }

  if (value % 2 === 0) {
    return `${value} is an even number`;
  } else {
    return `${value} is odd`;
  }
};

console.log(checkParity("a"));  
console.log(checkParity(10));   
console.log(checkParity(7));
