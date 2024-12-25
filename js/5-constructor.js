/**
 * constructor 是 JavaScript 中构造函数上的prototype上的一个的属性，通常指向该构造函数本身
 * 因为所有函数constructor指向Function
 * 所有对象的原型最终都会指向Object.prototype，而Object.constructor -> Object.getPrototypeOf(Object).constructor -> Function.prototype.constructor
 * 故任何对象的constructor的终点是Function，而Function.constructor === Function
 */
const a = {} // new Object()
const b = () => ({}) // 比较特殊，它不是通过new Function来创建的，但所有函数constructor指向Function
const c = function () {} // new Function()
const d = new Date()
const e = [] // new Array()

console.log(
  a.hasOwnProperty("constructor"),
  Object.getPrototypeOf(a).constructor,
  a.constructor === Object, // a -> Object.prototype.constructor -> Object
)
console.log(
  b.hasOwnProperty("constructor"),
  Object.getPrototypeOf(b).constructor,
  b.constructor === Function,
)
console.log(
  c.hasOwnProperty("constructor"),
  Object.getPrototypeOf(c).constructor,
  c.constructor === Function,
)
console.log(
  d.hasOwnProperty("constructor"),
  Object.getPrototypeOf(d).constructor,
  d.constructor === Date,
)
console.log(
  e.hasOwnProperty("constructor"),
  Object.getPrototypeOf(e).constructor,
  e.constructor === Array,
)

const c1 = new c()
console.log(
  c1.hasOwnProperty("constructor"),
  Object.getPrototypeOf(c1).constructor,
  c1.constructor === c,
)
// 因为c1的原型为c.prototype，所以下面成立
console.log(c.prototype.constructor === c)

// 修改constructor
// // 方式一
// Object.setPrototypeOf(c1, {
//   say() {
//     console.log("haha")
//   },
// })
// // 方式二
// c.prototype = {
//   say() {
//     console.log("haha")
//   },
// }

Object.setPrototypeOf(c1, {
  constructor: c1,
  say() {
    console.log("haha")
  },
})
console.log(c1.constructor === c1)

// 应用场景: Class 类继承
// 而类本质上是构造函数的语法糖
class Animal {
  constructor(name) {
    this.name = name
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name)
    this.breed = breed
  }
}

const emo = new Dog("boqi", "英国短毛犬")
console.log(emo.constructor === Dog)

// 动态生成对象
function Point(x, y) {
  this.x = x
  this.y = y
}

const point1 = new Point("2", "3")
const point2 = point1.constructor("3", "4")

console.log(b.constructor === Function)
console.log(c.constructor === Function)
