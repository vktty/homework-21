function curriedAdd(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    }
  }
}

console.log(curriedAdd(1)(2)(3));

const addFirst = curriedAdd(1);
const addSecond = addFirst(2);
const addThird = addSecond(3);
const result = addThird;

console.log(result);