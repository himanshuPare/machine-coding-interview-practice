// console.info('from -: Polyfill_arrayMethodes.js');
// console.info(' Polifills of flat');

// Array.prototype.myFlat = function (depth = 1) {
//   const result = [];
//   function flating(arr, d) {
//     for (let item of arr) {
//       if (Array.isArray(item) && d > 0) {
//         flating(item, d - 1);
//       } else {
//         result.push(item);
//       }
//     }
//   }

//   flating(this, depth);

//   return result;
// };

// Array.prototype.myFlatInfinite = function () {
//   return this.reduce(
//     (acc, val) =>
//       Array.isArray(val) ? acc.concat(val.myFlatInfinite()) : acc.concat(val),
//     []
//   );
// };

// console.log('myFlat', [1, [2, [3, [4, [5, [6, [7]]]]]]].myFlat(2));
// console.log(
//   'myFlatInfinite',
//   [1, [2, [3, [4, [5, [6, [7]]]]]]].myFlatInfinite()
// );

// console.info(' Polifills of deepClone');

// function deepClone(obj) {
//   if (typeof obj !== 'object' || obj === null) {
//     return obj;
//   }

//   const copy = Array.isArray(obj) ? [] : {};

//   for (let key in obj) {
//     copy[key] = deepClone(obj[key]);
//   }

//   return copy;
// }

// let Obj = {
//   name: 'himanshu pare',
//   MobileNo: [
//     { ext: '+91', number: '9826647700' },
//     { ext: '+91', number: '7477070598' },
//   ],
//   hobies: ['cricet', 'reading Books'],
// };
// let shelloCopy = { ...Obj };
// let deepCopy = deepClone(Obj);
// Obj.name = 'anshul';
// shelloCopy.MobileNo.pop();
// console.log('Original -:', Obj);
// console.log('shelloCopy -: ', shelloCopy);
// console.log('deepCopy -:', deepCopy);

// console.info(' Polifills of currying');

// function currying(fn) {
//   return function curried(...args) {
//     if (args.length >= fn.length) {
//       return fn.apply(this, args);
//     } else {
//       return function (...nextArg) {
//         return curried.apply(this, [...args, ...nextArg]);
//       };
//     }
//   };
// }

// function sum(a, b, c, e) {
//   return a + b + c + e;
// }

// const curryingSum = currying(sum);

// console.log(curryingSum(2)(3)(4)(5)); // 👉 24
// console.log(curryingSum(2, 3)(4, 5)); // 👉 24
// console.log(curryingSum(2)(3, 4, 5));

function debouce(fn, delay) {
  let timeOut;
  return function (...args) {
    clearTimeout(timeOut);
    timeOut = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

function throtling(fn, delay) {
  let timeOut,
    isCall = false;
  return function (...args) {
    clearTimeout(timeOut);

    if (isCall) {
      isCall = false;
      timeOut = setTimeout(() => {
        fn.apply(this, args);
        isCall = true;
      }, delay);
    }
  };
}
