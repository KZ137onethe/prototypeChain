// 方式一: Object.setPrototypeOf
const teacherA = {
  name: "tom",
  disciplines: "Mathematical",
}

const teacherB = {
  name: "mary",
  disciplines: "English",
}

const methods = {
  say() {
    const name =
      typeof this.name === "string"
        ? String(this.name).charAt(0).toUpperCase() + String(this.name).slice(1)
        : "who" // Tom
    console.log(`${name} say: good!`)
  },
  has(key) {
    return this.hasOwnProperty(key)
  },
  in(key) {
    return key in this
  },
  who(father) {
    if (Object.prototype.toString.call(father) !== "[object Object]") return false
    return {
      is: this === father,
      isProto: this === Object.getPrototypeOf(father),
    }
  },
}

/**
 * 设置对象原型
 * https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/setPrototypeOf
 */
Object.setPrototypeOf(teacherA, methods)
Object.setPrototypeOf(teacherB, methods)

teacherA.say()
teacherB.say()

console.log("res:", teacherA.who(teacherA))

console.log(teacherA.has("say"), teacherB.has("say"))
console.log(teacherA.in("say"), teacherB.in("say"))

// 方式二：{ __proto__: ... } 语法
// { __proto__: ... } 语法与 obj.__proto__ 访问器不同：前者是标准且未被弃用的。
const obj = {
  a: 1,
  b: 2,
  get f() {},
  __proto__: {
    c: 3,
    __proto__: 1,
  },
}

// 3 -> Number(3) -> Number.prototype
console.log(obj.__proto__.__proto__ === Object.prototype)
const o = Object.getPrototypeOf(Object.prototype)
console.log(o)

// console.log(obj.d, obj.method())
// console.log(obj.hasOwnProperty("d"), "d" in obj)
