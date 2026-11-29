---
title: "The 20 most common JavaScript questions in technical interviews"
description: "Complete answers to the 20 most frequent JavaScript interview questions: closures, hoisting, the event loop, promises, prototypes and more."
pubDate: 2025-03-05
author: "Pablo Alcalde García"
tags: ["javascript", "interviews", "frontend", "programming"]
draft: false
---

If you are preparing for a frontend or full-stack development interview, there is one thing that is almost guaranteed: you will be asked about JavaScript. It doesn't matter whether the role is React, Vue, Angular or Svelte; the underlying language is still JS and interviewers want to know you have solid foundations. In this article I've collected the 20 questions that come up most often, with detailed answers and clear code examples.

---

## 1. What is a closure in JavaScript?

A closure is the ability of a function to remember and access the variables of the outer scope where it was defined, even after that scope has finished executing.

```javascript
function createCounter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}

const counter = createCounter();
counter(); // 1
counter(); // 2
counter(); // 3
```

The inner function has access to `count` even though `createCounter` has already finished. This is a closure. They are widely used to encapsulate state, create factory functions and in the module pattern.

---

## 2. What is hoisting?

Hoisting is JavaScript's behaviour of moving declarations (not initialisations) to the top of their scope before executing the code.

```javascript
console.log(name); // undefined (no error)
var name = "Pablo";

greet(); // works
function greet() {
  console.log("Hello");
}
```

Variables declared with `var` are hoisted but their value isn't, hence `undefined`. Declared functions are hoisted completely. Variables with `let` and `const` are also hoisted but enter the "temporal dead zone" and throw an error if you use them before declaring them.

---

## 3. How does the Event Loop work?

JavaScript is single-threaded, which means it runs one thing at a time. The event loop is the mechanism that lets it handle asynchronous operations without blocking.

The flow is: synchronous code runs on the Call Stack. Asynchronous operations (timers, fetch, events) are handed to the Web APIs. When they finish, their callbacks go to the Callback Queue (or the Microtask Queue for Promises). The event loop constantly checks whether the Call Stack is empty and, if it is, moves the next callback onto the stack.

Microtasks (Promise callbacks) have priority over macrotasks (setTimeout, setInterval).

---

## 4. What is the difference between `==` and `===`?

`==` compares values with type coercion. `===` compares values AND types without coercion.

```javascript
0 == false;  // true (coercion: false becomes 0)
0 === false; // false (different types: number vs boolean)
"" == false; // true
"" === false; // false
```

The practical rule: always use `===` unless you have a very specific reason not to.

---

## 5. What is `this` in JavaScript?

`this` is a reference to the current execution context, and its value depends on how the function is called, not on where it is defined.

- In the global context: `this` is `window` (browser) or `global` (Node)
- In an object method: `this` is the object calling the method
- In a regular function (strict mode): `this` is `undefined`
- In an arrow function: `this` is the `this` of the lexical context where it was defined (it has no `this` of its own)

```javascript
const obj = {
  name: "Pablo",
  greet: function () {
    console.log(this.name); // "Pablo"
  },
  greetArrow: () => {
    console.log(this.name); // undefined (this is the global)
  },
};
```

---

## 6. What is the difference between `let`, `const` and `var`?

- `var`: function-scoped, can be re-declared, can be reassigned, full hoisting
- `let`: block-scoped, cannot be re-declared, can be reassigned, temporal dead zone
- `const`: block-scoped, cannot be re-declared, cannot be reassigned (but you can mutate objects/arrays)

```javascript
const arr = [1, 2, 3];
arr.push(4); // this works
arr = []; // this throws an error
```

---

## 7. What are Promises? And async/await?

A Promise is an object that represents the eventual result of an asynchronous operation. It can be in the pending, fulfilled or rejected state.

```javascript
const promise = fetch("https://api.example.com/data")
  .then((res) => res.json())
  .then((data) => console.log(data))
  .catch((error) => console.error(error));
```

`async/await` is syntactic sugar over Promises that makes asynchronous code more readable:

```javascript
async function getData() {
  try {
    const res = await fetch("https://api.example.com/data");
    const data = await res.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
```

Both do the same thing; `async/await` is more readable for complex flows.

---

## 8. What is prototypal inheritance?

In JavaScript, objects have an internal `[[Prototype]]` property that points to another object. When you access a property that doesn't exist on the object, JavaScript looks for it along the prototype chain.

```javascript
const animal = {
  breathe() {
    return "breathing";
  },
};

const dog = Object.create(animal);
dog.bark = function () {
  return "woof";
};

dog.breathe(); // "breathing" (inherited from the prototype)
```

ES6 classes are syntactic sugar over this prototype system.

---

## 9. What is the difference between `null` and `undefined`?

- `undefined`: a variable has been declared but has no assigned value. It is also what functions return when they have no explicit `return`.
- `null`: an explicit value meaning "intentional absence of value". You assign it yourself.

```javascript
let variable; // undefined
let other = null; // null (intentionally assigned)

typeof undefined; // "undefined"
typeof null; // "object" (a historical JS bug)
```

---

## 10. How do the spread operator and the rest parameter work?

Spread (`...`) expands an iterable into its individual elements. Rest (`...`) groups several arguments into an array.

```javascript
// Spread
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5]; // [1, 2, 3, 4, 5]

const obj1 = { a: 1 };
const obj2 = { ...obj1, b: 2 }; // { a: 1, b: 2 }

// Rest
function sum(...numbers) {
  return numbers.reduce((acc, n) => acc + n, 0);
}
sum(1, 2, 3, 4); // 10
```

---

## 11. What are debounce and throttle?

Both are techniques for controlling how often a function runs.

**Debounce**: waits for a period of inactivity before running. Useful for real-time search (don't call the API on every keystroke).

**Throttle**: guarantees the function runs at most once every X milliseconds. Useful for scroll or resize events.

```javascript
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
```

---

## 12. How do `Array.prototype.map`, `filter` and `reduce` work?

They are higher-order array methods (they take functions as arguments):

- `map`: transforms each element and returns a new array of the same size
- `filter`: returns a new array containing only the elements that pass the predicate
- `reduce`: accumulates the elements into a single value

```javascript
const nums = [1, 2, 3, 4, 5];

nums.map((n) => n * 2);              // [2, 4, 6, 8, 10]
nums.filter((n) => n % 2 === 0);     // [2, 4]
nums.reduce((acc, n) => acc + n, 0); // 15
```

---

## 13. What is immutability and why does it matter?

Immutability means a value cannot change once created. Instead of mutating, you create new versions.

It matters because it prevents unexpected side effects, makes changes easier to track and is fundamental to reactive patterns (React, Redux).

```javascript
// Mutable (avoid)
const arr = [1, 2, 3];
arr.push(4);

// Immutable (prefer)
const newArr = [...arr, 4];
```

---

## 14. What are Symbols in JavaScript?

`Symbol` is a unique and immutable primitive type. Each symbol is guaranteed to be unique, which makes it ideal for creating object properties that won't collide.

```javascript
const id = Symbol("id");
const other = Symbol("id");
id === other; // false (they are unique)
```

They are widely used inside frameworks and to define custom behaviour through well-known symbols (`Symbol.iterator`, `Symbol.toPrimitive`, etc.).

---

## 15. What is the difference between `call`, `apply` and `bind`?

All three are used to explicitly set the value of `this`:

- `call`: invokes the function immediately, arguments passed individually
- `apply`: invokes the function immediately, arguments passed as an array
- `bind`: returns a new function with `this` fixed, does not run it

```javascript
function greet(city) {
  return `Hi, I'm ${this.name} from ${city}`;
}

const person = { name: "Pablo" };

greet.call(person, "Madrid");        // invokes immediately
greet.apply(person, ["Madrid"]);     // invokes immediately with an array
const fn = greet.bind(person);       // returns a new function
fn("Madrid");                        // you run it when you want
```

---

## 16. What is a generator in JavaScript?

A generator function can pause and resume its execution using `yield`. It returns an iterator.

```javascript
function* counter() {
  let i = 0;
  while (true) {
    yield i++;
  }
}

const gen = counter();
gen.next().value; // 0
gen.next().value; // 1
gen.next().value; // 2
```

They are the foundation of async/await and are useful for handling infinite or lazy data flows.

---

## 17. What is optional chaining (`?.`)?

It is a safe way to access nested properties without throwing an error if any level is `null` or `undefined`.

```javascript
const user = { profile: { name: "Pablo" } };

// Without optional chaining
const name = user && user.profile && user.profile.name;

// With optional chaining
const name = user?.profile?.name; // "Pablo"
const email = user?.contact?.email; // undefined (no error)
```

---

## 18. How does destructuring assignment work?

It lets you extract values from arrays or objects into variables concisely.

```javascript
// Objects
const { name, age, city = "Madrid" } = { name: "Pablo", age: 30 };

// Arrays
const [first, second, ...rest] = [1, 2, 3, 4, 5];

// In function parameters
function show({ name, age }) {
  console.log(`${name} is ${age} years old`);
}
```

---

## 19. What are WeakMap and WeakSet?

They are "weak" versions of Map and Set. The references they hold are weak, which means they don't prevent the garbage collector from removing the referenced objects.

They are used when you want to associate data with objects without causing memory leaks, especially in the context of DOM nodes or private caches.

---

## 20. What is the difference between a declared function and a function expression?

```javascript
// Declared function (fully hoisted)
function greet() { return "hello"; }

// Function expression (not hoisted, only the variable with var)
const say = function () { return "goodbye"; };

// Arrow function (expression, has no own this or arguments)
const shout = () => "HI!";
```

Arrow functions cannot be used as constructors, have no own `arguments` object and have no `prototype`.

---

## Conclusion

These 20 questions cover the core of what most JavaScript interviews assess. Don't memorise them mechanically: understand them, play with the examples in the browser console and build your own explanation of each concept. When you can explain something in your own words with an example you built yourself, it means you really understand it. And that shows in the interview.
