const objA = { name: "haha" }
const objB = Object.getPrototypeOf(objA)
const objC = Object.getPrototypeOf(objB)
// console.log(objA, objB, objC)

/**
 * 对象的原型也是一个对象，原型的终点是null(MDN规定的，且null没有原型)
 * https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Inheritance_and_the_prototype_chain
 */
console.log(Object.prototype.toString.call(objB) === "[object Object]")

// 测试环境用
objA.__proto__ = {
  age: 18,
}

objA.__proto__.__proto__ = {
  score: 99,
}

objA.__proto__.__proto__.__proto__ = {
  address: "北京",
}

console.log("objA.age =>", objA.score)

// 获取对象的原型的终点，并通过间谍函数记录该对象到终点调用原型的次数
function recordPrototype(obj) {
  let calledCount = 0

  // 第一次调用的obj必须是一个函数
  if (calledCount === 0 && !Object.prototype.toString.call(obj) === "[object Object]") return false

  while (obj !== null) {
    const prototype = Object.getPrototypeOf(obj)
    calledCount++
    if (calledCount === 3) {
      /**
       * Object 构造函数
       * https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/Object
       */
      console.log(prototype)
    }
    if (calledCount === 4) {
      console.log(prototype === Object.prototype)
    }
    obj = prototype
  }

  return {
    end: obj,
    getCalledCount: () => calledCount,
  }
}

const result = recordPrototype(objA)

console.log("objA的原型终点是：", result.end, "调用原型的次数：", result.getCalledCount())
