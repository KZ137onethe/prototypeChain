// const a = {}
// const b = function () {}
// const c = [1, 2, 3]
// const d = new Date()
// const e = /\s*;\s*/

// console.log(a, b)
// const prototypeB = Object.getPrototypeOf(b)
// const prototypeC = Object.getPrototypeOf(c)
// const prototypeD = Object.getPrototypeOf(d)
// const prototypeE = Object.getPrototypeOf(e)
// console.log(prototypeB === Function.prototype)
// console.log(prototypeC === Array.prototype)
// console.log(prototypeD === Date.prototype)
// console.log(prototypeE === RegExp.prototype)

// function b() {}
// console.log(Object.getPrototypeOf(b), b.prototype)

console.log(Object.getPrototypeOf(Object).constructor === Function)
