// 任何对象都有原型
const info = { name: "haha" }

console.log(info)

// 方式一: 通过__proto__获取对象的原型, 目前MDN已弃用
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/proto#%E6%B5%8F%E8%A7%88%E5%99%A8%E5%85%BC%E5%AE%B9%E6%80%A7
const info_proto = info.__proto__
console.log("__proto__ ", info.__proto__)

// 方式二: 通过Object.getPrototypeOf来获取对象的原型，完美兼容
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/getPrototypeOf
const info_prototype = Object.getPrototypeOf(info)
console.log("Object.getPrototypeOf: ", Object.getPrototypeOf(info))

console.log(Object.getPrototypeOf(info) === Object.prototype)
