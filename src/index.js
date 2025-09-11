function MyArray(...args) {
  this.length = 0;
  for (let i = 0; i < args.length; i++) {
    this.push(args[i]);
  }
}

function MyArrayProto() {
  this.push = function () {
    if (arguments) {
      for (let i = 0; i < arguments.length; i++) {
        this[this.length++] = arguments[i];
      }
    }
    return this.length;
  };
  this.reduceRight = function (callback, acc, startValue) {
    if (startValue) {
      acc = startValue;
      for (let i = this.length - 1; i > 0; i--) {
        acc = callback(acc, this[i], i, this);
      }
    } else {
    acc = this[this.length - 1];
      for (let i = this.length - 1; i > 0; i--) {
        acc = callback(acc, this[i - 1], i, this);
      }
    }
    return acc;
  };
}

MyArray.prototype = new MyArrayProto();
MyArray.prototype.constructor = MyArray;

const arrOfArr = new MyArray([1, 2], [3, 4], [5, 6]);
console.log(arrOfArr.reduceRight((a, b) => a.concat(b), 5));
console.log("hello".split("").reduceRight((a, b) => a.concat(b)));
console.log([1, 5].reduceRight((a, b) => a / b, 5))
