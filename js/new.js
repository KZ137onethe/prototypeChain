/**
 * 手写 new 操作符
 * Object.create() -> https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/create
 * fn -> 构造函数
 * ...args -> 构造函数参数
 * 步骤：
 * 1.创建一个对象，这个对象的原型指向构造函数的prototype
 * 2.这个对象的this指向构造函数内部的this
 * 3.判断构造函数的返回值，如果返回的是引用数据类型则返回这个引用数据类型，否则不改变
 * 4.返回这个对象
 */
function New(fn, ...args) {
  if (
    Object.prototype.toString.call(fn) !== "[object Function]" ||
    (Object.prototype.toString.call(fn) === "[object Function]" && fn.prototype === undefined)
  ) {
    throw new Error("类型错误，必须为构造函数，箭头函数也不行")
  }
  let obj = Object.create(fn.prototype)
  const returnValue = fn.call(obj, ...args)
  // obj = {
  //   // fn(name, age) {
  //   //   this.name = name
  //   //   this.age = age
  //   // },
  //   name: "tom",
  //   age: 17,
  //   __proto__: fn.prototype,
  // }
  if (returnValue instanceof Object) {
    obj = returnValue
  }
  return obj
}

function Person(name, age) {
  this.name = name
  this.age = age
}

const p1 = new Person("tom", 17)
// Object.getPrototypeOf(p1) => Person.prototype
const p2 = New(Person, "tom", 17)

// a.a1 可以作为构造函数，但a.a2 不可以作为构造函数
const a = {
  a1: function () {},
  a2() {},
  a3: () => {},
  a4: {},
}
console.log(a) // reactive -> effect, triigger, track
a.a2.prototype = {}
console.log(a.a2.prototype)
const a2 = new a.a2()
const a3 = new a.a3()
// const a2 = new a.a2()
// const a2 = new a.a1()
// console.log(a2)
// console.log(a.a1.prototype)
