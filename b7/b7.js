const sum = (...arrays) => {
  return arrays.map(arr => {
    return arr.reduce((sum, x) => {
      if (typeof x === "number") {
        return sum + x;
      }
      return sum;
    }, 0);
  });
};
console.log(sum([1, 2], [6, 7, 8], [12, 8])); 
