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


