// Polifills of Bind,Apply,Call

console.info('from -: polyfill_call_apply_bind.js');
console.info(' Polifills of Bind,Apply,Call');
Function.prototype.myBind = function (context, ...bindArg) {
  const fn = this;
  return function (...callArg) {
    return fn.apply(context, [...bindArg, ...callArg]);
  };
};

Function.prototype.myCall = function (context, ...bindArg) {
  return this.apply(context, bindArg);
};

Function.prototype.myApply = function (context, bindArg) {
  return this.call(context, ...bindArg);
};

function greet(city, country) {
  console.log(`${this.name} from ${city}, ${country}`);
}

const person = { name: 'Himanshu' };

const boundFn = greet.myBind(person, 'Delhi');

boundFn('Bind');

greet.myCall(person, 'seliconwelly', 'Call');

greet.myApply(person, ['seliconwelly', 'Apply']);
