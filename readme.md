# 原型和原型链

#### 参考

文档：

1. [MDN - 继承与原型链](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Inheritance_and_the_prototype_chain)
2. [MDN - new](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/new)

视频：

1. [快速搞懂原型和原型链 - 小野的web世界](https://www.bilibili.com/video/BV1ci4y157Ci?spm_id_from=333.788.videopod.episodes&vd_source=1c6268f99220acd2592c93a3a87cbe31)
2. [手写new](https://www.bilibili.com/video/BV1y4421A7ch/?spm_id_from=333.1007.top_right_bar_window_history.content.click&vd_source=1c6268f99220acd2592c93a3a87cbe31)

#### 原型和原型链

原型是什么？
在JavaScript中，**每个对象**都有一个内置属性[[prototype]]，可以指向另一个对象，而这个属性[[prototype]]也就是**原型**
且原型的终点是**null** => [MDN - 继承与原型链](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Inheritance_and_the_prototype_chain)
故原型只能是对象或者null

原型链是什么？
以一个对象为基准，以对象原型为节点，连起来的链条，这就是**原型链**

原型和原型链的作用是为了实现**继承**

所谓继承就是：在编程中，**继承**是指将特性从父代传递给子代，以便新代码可以重用并基于现有代码的特性进行构建。

> 所有函数的原型指向Function.prototype => [MDN - Function](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function)
>
> <img src="./.image/Function.png" alt="Function" style="zoom: 50%;" />

#### 获取原型的方式

两种：

1. 非标准: `__proto__`
2. 标准: `Object.getPrototypeOf`

```javascript
let a = {}
console.log(a.__proto__ === Object.getPrototypeOf(a))
let b = function () {}
console.log(b.__proto__ === Object.getPrototypeOf(b))
```

#### 设置对象的原型

方式一：非标准`__proto__`属性直接赋值

```JavaScript
let obj = {}
obj.__proto__ = {
    age: 18
}
obj.__proto__.__proto__ = {
    score: 99
}
obj.__proto__.__proto__.__proto__ = {
    address: '北京'
}
console.log(age in obj, obj.hasOwnProperty('age'))
```

方式二：标准`Object.setPrototypeOf`

```javascript
let obj = {}
const attrs = {
    a: 1,
    b: function() { return 2 },
    c() { console.log('log c') }
}
obj.setPrototypeOf(obj, attrs)
console.log(a in obj, obj.hasOwnProperty('a'))
```

方式三：通过字面量的标准`{ __proto__: ... }` 语法

```javascript
let obj = {
	a: 1,
	b: 2,
    __proto__: {
        c: 3,
        __proto__: {
            d: 4,
            method: function() {
                console.log(this.c)
            }
        }
    }
}
console.log(obj.d)
obj.method()
```

方式四：通过函数的prototype来获取该函数的实例上的原型

> tip: 箭头函数不能是构造函数，所以箭头函数不能被new，即箭头函数没有自己的实例

```JavaScript
function person(name, age) {
    this.name = name
    this.age = age
}
const tom = new person('tom', 24)
console.log(Object.getPrototypeOf(tom) === person.prototype) // true
// 改变实例原型
person.prototype.school = '首尔大学'
console.log(tom.school) // 首尔大学
```

#### prototype

解释：所有的构造函数都有prototype属性，函数的prototype属性为该构造函数的实例的原型

```javascript
function Animal(name, breed) {
    this.name = name
    this.breed = breed
}
const dog = new Animal('阿万', '英国短毛犬')
Object.getPrototypeOf(dog) = Animal.prototype // true
```

箭头函数不是构造函数，所以没有prototype属性

```javascript
const a = () => ({})
console.log(a.prototype) // undeifned
```

抛出一个问题：根据 MDN 的文档原型的终点是null，那创建一个没有设置原型的字面量对象，一直取这个对象的原型，需要经过几次才会到达null呢？为什么？

```javascript
function recorProto(obj) {
    if(!(obj instanceof Object)) throw new Error('not object')
    let count = 0
    while(obj !== null) {
        const proto = Object.getPrototypeOf(obj)
        count++
        obj = proto
    }
    return count
}
const a = {}
console.log(recordProto)
```

#### constructor

解释：constructor 是 JavaScript 中构造函数上的prototype上的一个的属性，通常指向该构造函数本身。

示例：

```javascript
const fn = function() {}
fn.prototype.constructor = fn
```

constructor可以被修改，比如：

```javascript
function foo() {}
const fn = function() {}
fn.prototype.constructor = foo
const f = new fn()
console.log(f.constructor === foo)
```

下面抛出一个问题: 如果a是一个构造函数，它的constructor属性为什么是Function呢？

```javascript
const a = function() {}
a.constructor === Function // 为什么呢？
```

#### 原型-原型链终极图解

![原型链](./.image/原型链.png)

#### 手写new

在手写之前，需要明白new操作做了哪些事件：可以查看 [MDN - new - 描述](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/new#%E6%8F%8F%E8%BF%B0)

```javascript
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
const p2 = New(Person, "tom", 17)
```

