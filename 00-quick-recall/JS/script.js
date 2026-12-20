// console.log("checking");


// console.log(a);
// var a = 10;

// console.log(a);
// let a = 10;


// console.log(typeof null);
// console.log(typeof NaN);


// console.log([] == false);
// console.log([] === false);


// console.log(1 + "2" + 3);
// console.log(1 + 2 + "3");

// let a = { count: 1 };
// let b = a;
// b.count = 5;
// console.log(a.count);


// const arr = [1, 2, 3];
// console.log(arr.map(x => x * 2));
// console.log(arr.filter(x => x > 1));



// console.log("start");

// setTimeout(() => console.log("timeout"), 0);
// Promise.resolve().then(() => console.log("promise"));

// console.log("end");


// for (var i = 0; i < 3; i++) {
//     setTimeout(() => console.log(i), 0);
// }


// for (let i = 0; i < 3; i++) {
//     setTimeout(() => console.log(i), 0);
// }


// const user = { name: "Sam" };
// const copy = { ...user };
// copy.name = "Alex";
// console.log(user.name);


// console.log([10, 2, 30].sort());
// console.log([10, 2, 30].sort((a, b) => a - b));


// async function test() {
//     return 10;
// }
// console.log(test());


// console.log("5" - 2);
// console.log("5" + 2);
// console.log(true + 1);


// const user = { profile: { city: "Chennai" } };
// const copy = { ...user };
// copy.profile.city = "Delhi";
// console.log(user.profile.city);


// console.log(Boolean("false"));
// console.log(Boolean(""));
// console.log(Boolean([]));


// console.log({} == {});
// console.log({} === {});
// console.log([] == []);
// console.log([] === []);

// console.log([] === {});
// console.log([] == {});

// console.log({} == []);
// console.log({} === []);


// Promise.resolve(console.log("working"));
// Promise.reject(console.log("working"));


// const intervalId = setInterval(() => (
//     console.log("checking Interval")
// ), 3000);

// setTimeout(() => (
//     clearInterval(intervalId),
//     console.log("cleared Interval")
// ), 12000);


// closure
// debounce
// throttling
// lazy loading
//


// problems like find the duplicates and similar to that


// for loop
// for in
// for of
// forEach

//map, filter, reduce

// polyfill for map, filter and reduce

// call, apply and bind

// promise, race, allSettled and other types

// XMLHttpRequest:

// callback, callback hell, promise, async await, thenables then catch

// output based question

// blocks (scope), temporal deadzone, hoisting

// array methods, string methods, object methods

// template literals, types of function, difference between arrow and named function hoisting nature

// object and array destructuring, class constructors, super, # realated to class basics

// ES6 features and ES7...

// operators like nullish ?? && ...(spread and rest)

// while loop and do while loop

// factory function and generator function overview

// var let const

// Implicit and Explicit type coerection

// Map, Set, WeakMap and WeakSet

// What is the difference between function declarations, function expressions, and arrow functions?


const btn = document.createElement("button");

btn.innerText = "I am button created using DOM"

btn.addEventListener('click', () => {
    console.log("Hello World");
})

document.body.appendChild(btn);


// factorial of 5

// function factorial(n) {
//     if (n == 0 || n == 1) {
//         return 1
//     }
//     return n * factorial(n - 1)
// }
// console.log(factorial(5));


// function fibonacci(n) {
//     if (n <= 1) {
//         return n
//     }

//     return fibonacci(n - 1) + fibonacci(n - 2)
// }

// console.log(fibonacci(7));

// const employees = [
//     { name: "John", department: "IT" },
//     { name: "David", department: "HR" },
//     { name: "Alex", department: "IT" },
//     { name: "Sam", department: "HR" }
// ];

// const groupedEmployees = Object.groupBy(
//     employees,
//     employee => employee.department
// );

// console.log(groupedEmployees);


// function getData() {

//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Data Received!!!");
//         })
//     })
// }

// getData().then((result) => console.log(result)).catch((error) => console.log("error", error));


//Coding Exercises


// 1 Reverse a string without using the built-in reverse() method.

// const myName = "kesavan";
// let result = ""
// for (let i = myName.length - 1; i >= 0; i--) {
//     result += myName[i]
// }
// console.log(result);


// 2 Check whether a string is a palindrome.

// function isPalindrome(str) {
//     let reversedStr = ""
//     for (let i = str.length - 1; i >= 0; i--) {
//         reversedStr += str[i]
//     }
//     return reversedStr == str
// }
// console.log(isPalindrome("suxus"));
// console.log(isPalindrome("suxdxus"));


// function isPalindromeSentence(str) {
//     let reversedStr = ""

//     for (let i = 0; i < str.length; i++) {
//         if (str[i] !== " ") {
//             reversedStr += str[i].toLowerCase()
//         }
//     }

//     return reversedStr == reversedStr.split("").reverse().join("")
// }
// console.log(isPalindromeSentence("a man is sinam a"));
// console.log(isPalindromeSentence("A man is sinam a"));


// 3 Count the frequency of each character in a string.

// const frequencyStr = "kesavan is a goodboy"

// function checkFrequency(str) {
//     let arr = str.split(" ").join(" ").split("").reduce((acc, cur) => {
//         if (!acc[cur]) {
//             acc[cur] = 0
//         }
//         acc[cur] = acc[cur] + 1
//         return acc
//     }, {})
//     return arr
// }
// console.log(checkFrequency(frequencyStr))


// 4 Find the second-largest distinct number in an array.

// function secondLargest(arr) {
//     let largest = -Infinity
//     let secondLargest = -Infinity
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > largest) {
//             secondLargest = largest
//             largest = arr[i];
//         } else if (arr[i] > secondLargest && arr[i] < largest) {
//             secondLargest = arr[i]
//         }
//     }
//     return secondLargest == -Infinity ? null : secondLargest
// }
// console.log(secondLargest([10, 20, 30, 40, 50]));
// console.log(secondLargest([10, 20, 30, 40, 50, 60]));
// console.log(secondLargest([5, 5, 5]));


// 5 Remove duplicates from an array without using Set.

// const arr1 = [10, 20, 20, 30, 30, 40, 50];

// function removeDuplicate(arr) {
//     let res = arr.filter((num, ind) => arr.indexOf(num) == ind)
//     return res
// }
// console.log(removeDuplicate(arr1));

// function removeDuplicate(arr) {
//     let uniqueArr = []
//     for (let i = 0; i < arr.length; i++) {

//         if (!uniqueArr.includes(arr[i])) {
//             uniqueArr.push(arr[i])
//         }
//     }
//     return uniqueArr
// }
// console.log(removeDuplicate(arr1));


// function removeDuplicate(arr) {
//     let res = arr.reduce((acc, cur) => {
//         if (!acc.includes(cur)) {
//             acc.push(cur)
//         }
//         return acc
//     }, [])
//     return res
// }
// console.log(removeDuplicate(arr1));


// 6 Flatten a nested array using recursion.

// const arr = [1, 2, [3, 4], 5, 6]

// function flattenArray(arr) {
//     let flatArray = []
//     for (let i = 0; i < arr.length; i++) {
//         if (Array.isArray(arr[i])) {
//             flatArray = flatArray.concat(flattenArray(arr[i]))
//         } else {
//             flatArray.push(arr[i])
//         }
//     }
//     return flatArray
// }
// console.log(flattenArray(arr))


// function flattenArray(arr) {
//     let flatArray = arr.reduce((acc, cur) => {
//         if (Array.isArray(cur)) {
//             acc = acc.concat(flattenArray(cur))
//         } else {
//             acc.push(cur)
//         }
//         return acc
//     }, [])
//     return flatArray
// }
// console.log(flattenArray(arr))


// 7 Implement a recursive factorial function.

// const num = 5

// function factorial(num) {
//     if (num == 0 || num == 1) {
//         return 1
//     }
//     return num * factorial(num - 1)
// }
// console.log(factorial(num));



// 8 Write a function that checks whether two strings are anagrams.

// function isAnagram(str1, str2) {
//     let sortedStr1 = str1.split("").sort().join("")
//     let sortedStr2 = str2.split("").sort().join("")
//     return sortedStr1 == sortedStr2
// }
// console.log(isAnagram("silent", "listen"));
// console.log(isAnagram("hello", "world"));
// console.log(isAnagram("heart", "earth"));


// 9 Group objects by a specified property.

// const users = [
//     { name: "John", age: 25 },
//     { name: "Alice", age: 30 },
//     { name: "Bob", age: 25 },
//     { name: "David", age: 30 },
//     { name: "Sam", age: 25 }
// ];


// const result = Object.groupBy(users, user => user.age);
// console.log(result);


// function groupBy(obj) {
//     let res = obj.reduce((acc, cur) => {
//         if (!acc[cur.age]) {
//             acc[cur.age] = []
//         }
//         acc[cur.age].push(cur)
//         return acc
//     }, {})
//     return res
// }
// console.log(groupBy(users));


// 10 Implement a function that performs a deep clone for supported plain objects and arrays.

// const original = {
//     name: "John",
//     age: 25,
//     address: {
//         city: "Chennai",
//         country: "India"
//     },
//     hobbies: ["reading", "coding"]
// };

// method 1

// const cloned = JSON.parse(JSON.stringify(original));

// cloned.address.city = "Mumbai";
// cloned.hobbies.push("gaming");

// console.log(original.address.city); // Chennai
// console.log(original.hobbies);      // ["reading", "coding"]
// console.log(cloned.address.city);

// method 2

// let cloned = structuredClone(original)

// cloned.address.city = "Mumbai";
// cloned.hobbies.push("gaming");

// console.log(original.address.city); // Chennai
// console.log(original.hobbies);      // ["reading", "coding"]
// console.log(cloned.address.city);


// 11 Implement a function that compares two objects for structural equality.

// const obj1 = { a: 1, b: { c: 2 } }
// const obj2 = { a: 1, b: { c: 2 } }

// const result = JSON.stringify(obj1) === JSON.stringify(obj2)
// console.log(result);



// 12 Implement a once() utility that allows a function to execute only once.

// function once(fn) {
//     let called = false
//     let result;
//     return function (...args) {
//         if (!called) {
//             called = true
//             result = fn.apply(this, args)
//         }
//         return result
//     }
// }

// function greet(name) {
//     console.log("Hello", name);
//     return `Welcome ${name}`
// }

// const greetOnce = once(greet);

// console.log(greetOnce("John"));
// console.log(greetOnce("Doe"));
// console.log(greetOnce("Rob"));


// 13 Implement a memoization utility.

// function memoize(fn) {

//     let chache = {}

//     return function (...args) {
//         let key = JSON.stringify(args);

//         if (chache[key]) {
//             return chache[key]
//         }

//         let result = fn.apply(this, args)
//         chache[key] = result
//         return result
//     }
// }

// function add(a, b) {
//     console.log("Calculating....")
//     return a + b
// }

// const memoizeResult = memoize(add)

// console.log(memoizeResult(2, 3));

// console.log(memoizeResult(3, 5));
// console.log(memoizeResult(3, 5));



// function factorial(n) {
//     if (n <= 1) return 1;
//     console.log("Calculating...")
//     return n * factorial(n - 1);
// }

// const memoizedFactorial = memoize(factorial);

// console.log(memoizedFactorial(5)); // 120
// console.log(memoizedFactorial(5)); // 120 (cached)


// 14 Write a function to chunk an array into groups of a specified size.

// function chunkArray(arr, size) {
//     if (arr.length && size <= 1) {
//         return "Array or size should be more than 2"
//     }
//     let result = [];

//     for (let i = 0; i < arr.length; i = i + size) {
//         result.push(arr.slice(i, i + size))
//     }
//     return result
// }

// console.log(chunkArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3))


// 15 Implement a function that finds the intersection of two arrays.

// function intersection(arr1, arr2) {
//     let res = arr1.filter((val) => arr2.includes(val))
//     return res
// }
// console.log(intersection([1, 2, 3, 6], [2, 3, 4, 5]))


// function intersecVal(arr1, arr2) {
//     let set = new Set(arr2)
//     console.log("set", set)
//     let res = [... new Set(arr1)].filter((val) => set.has(val));
//     return res

// }
// console.log(intersecVal([1, 2, 3, 6], [2, 3, 4, 5]))


// 16 Implement a custom map() function.

// Map polyfil

// Array.prototype.myMap = function (cbk) {
//     let arr = this
//     let temp = []
//     for (let i = 0; i < arr.length; i++) {
//         temp[i] = cbk(this[i], i, this)
//     }
//     return temp
// }

// const arr = [1, 2, 3, 4, 5]

// const res = arr.map(num => num * 2)
// console.log(res)

// const res1 = arr.myMap(num => num * 2)
// console.log(res1)


// filter polyfill

// Array.prototype.myFilter = function (cbk) {
//     let arr = this
//     let temp = []
//     for (let i = 0; i < arr.length; i++) {
//         if (cbk(this[i], i, this)) {
//             temp.push(this[i])
//         }
//     }
//     return temp
// }

// const arr = [1, 2, 3, 4, 5]

// const res = arr.filter(num => num % 2 == 0)
// console.log(res)

// const res1 = arr.myFilter(num => num % 2 == 0)
// console.log(res1)


// reduce polyfill


// Array.prototype.myReduce = function (cbk, acc) {
//     let arr = this
//     let i = 0;
//     if (acc == undefined) {
//         acc = this[i++]
//     }
//     for (; i < arr.length; i++) {
//         acc = cbk(acc, this[i], i, this)
//     }
//     return acc
// }

// const arr = [1, 2, 3, 4, 5]

// const res = arr.reduce((acc, cur) => acc + cur, 0)
// console.log(res)

// const res1 = arr.myReduce((acc, cur) => acc + cur, 0)
// console.log(res1)


// Debounce vs Throttle

// Debounce

// function myDebounce(cbk, delay) {
//     let timer;
//     return (...args) => {
//         clearTimeout(timer);
//         timer = setTimeout(() => {
//             cbk(...args)
//         }, delay)
//     }
// }

// Throttle

// function myThrottle(cbk, delay) {
//     let timer;
//     return (...args) => {
//         if (!timer) {
//             cbk(...args)
//             timer = setTimeout(() => {
//                 timer = null
//             }, delay)
//         }
//     }
// }


// Write a polyfill for bind() or explain how you would implement one.


// function greet(city, country) {
//     return `Welcome ${this.name}, to our ${city}, ${country}`
// }

// const obj = { name: "Kesav" }

// const greetMsg = greet.bind(obj, "Chennai");

// console.log(greetMsg("India"));

// bind polyfill

// Function.prototype.myBind = function (context, ...args) {
//     let originalFunc = this
//     return (...newArgs) => {
//         return originalFunc.apply(context, [...args, ...newArgs]);
//     }
// }

// function greet(city, country) {
//     return `Welcome ${this.name}, to our ${city}, ${country}`
// }

// const obj = { name: "Kesav" }

// const greetMsg = greet.myBind(obj, "Chennai");

// console.log(greetMsg("India"));



// one practical example for debounce and throttling

// scenario based questions



