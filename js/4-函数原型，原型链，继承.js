function person(name) {
  this.name = name
}

function a() {}
const b = () => ({})

// prototype -> 构造函数的原型，也是函数一个属性，该属性是一个对象
console.log(person.prototype)
console.log(Object.prototype.toString.call(person.prototype) === "[object Object]")

function say() {
  console.log(`${this.name} say: haha`)
}

person.prototype.say = say

const tom = new person("tom")
tom.say()

// person.prototype 指向由person创建的实例tom的原型（tom是person的实例）
console.log(Object.getPrototypeOf(tom) === person.prototype)

console.log(Object.getPrototypeOf(person.prototype) === Object.prototype)

/**
 * 对函数使用Object.getPrototypeOf()将拿到它的隐式原型（函数的__proto__），但没有意义，因为这是兼容之前的函数的__proto__
 * 现在函数已经不存在__proto__属性了
 */

// 显然不相等 a.__proto__
console.log(Object.getPrototypeOf(person) === person.prototype) // false
console.log(Object.getPrototypeOf(a) === Function.prototype) // true

// 箭头函数有原型，所以能取到原型链上的属性，但箭头函数不能是构造函数，没有实例，所以箭头函数的prototype为undefined
console.log(Object.getPrototypeOf(b) === Function.prototype, b.prototype, b.constructor)
