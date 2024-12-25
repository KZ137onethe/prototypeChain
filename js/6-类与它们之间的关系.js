/**
 * 从功能和行为上比较，下面是等价的
 * （一些细节不比较，比如说：class 类中必须是严格模式，class 类不能像函数一样直接调用 => 能 Person() 但不能 PersonClass()...等等）
 */

// 函数构造器方式
function Person(name, age) {
  this.name = name
  this.age = age
}

// 默认情况下：Person.prototype.constructor = Person

Person.prototype.info = function () {
  return `This man's name is : ${this.name}, age : ${this.age}`
}

// 类方式
class PersonClass {
  constructor(name, age) {
    this.name = name
    this.age = age
  }

  info() {
    return `This man's name is : ${this.name}, age : ${this.age}`
  }
}

const tom = new Person("tom", 18)
const mary = new PersonClass("mary", 33)

console.log(tom.info(), mary.info())
