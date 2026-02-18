//Problem (reference copy)
const a = { name: 'Priti' };
const b = a;
b.name = 'Test';
console.log(b.name);



// Spread operator (most common)
const an = { name : 'pritiranjan', role : 'QA'}
const bn = {...an}
console.log(an.name)
console.log(bn.role)


// // Promises
// const prom = new Promise((resolve,rejects)=>{
//     setTimeout(()=>resolve(console.log('success')),1000)
// })

// States:

// Pending

// Fulfilled

// Rejected


// // Event Loop (important interview topic)
// JS is single-threaded, but async works because of:
// Call Stack
// Web APIs
// Callback Queue
// Microtask Queue (Promises)




// async function name() {
//   console.log('start');
  
//   // Create a promise that resolves after 1 second
//   await new Promise((resolve) => {
//     setTimeout(() => {
//       console.log('wewe');
//       resolve();
//     }, 1000);
//   });
  
//   console.log('end');
// }

// name();




// ✅ Dynamic Typing

// JavaScript variables can change type at runtime.

// let a = 10;
// a = 'text'; // valid





// Array Methods (examples)
// let arr = [2,3,4,5]
// console.log(arr.filter(x=>x>3))

// let arr = [2,3,4,5]
// console.log(arr.reduce((x,y)=>x+y))

// let arr = [2,3,4,5,6]
// console.log(arr.map(x => x+5))

// let arr = [2,3,4,5,6]
// console.log(arr.shift(4))//2
// console.log(arr)//[ 3, 4, 5, 6 ]

// let arr = [2,3,4,5,6]
// console.log(arr.push(10,20))//7
// console.log(arr)//[2,  3,  4, 5,6, 10, 20]


// let arr = [2,3,4,5,6]
// console.log(arr.pop())//6
// console.log(arr)


// let fruits = ['Apple', 'Banana', 'Cherry', 'Date'];
// fruits.splice(1,1,'me','you','him')
// console.log(fruits)//[ 'Apple', 'me', 'you', 'Date' ]

// let fruits = ['Apple', 'Banana', 'Cherry', 'Date'];
// fruits.unshift('me','you')
// console.log(fruits)//[ 'me', 'you', 'Apple', 'Banana', 'Cherry', 'Date' ]

//let fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Amla'];
// let fruits = [1,92,53,84,56,6,7,8,9,0]
// fruits.sort((x,y)=>x-y)
// console.log(fruits)//[ 'Amla', 'Apple', 'Banana', 'Cherry', 'Date' ]

// let fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Amla']
// let reverse = fruits.reverse()
// console.log(reverse)
// let name = 'pritiranjan'
// // let arr = name.split('')
// let join = name.reverse()
// // let join = arr1.join().split(',').join('')
// console.log(join)

// let fruits = ['Apple', 'Banana' ]
// let fr = ['Cherry', 'Date', 'Amla']
// console.log(fruits.concat(fr))

// let fruits = ['Apple', 'Banana' ]
// let fr = ['Cherry', 'Date', 'Amla']
// console.log(fruits.concat(fr))

// let fruits = 'Pritiranjan : Behera'
// let cutout = fruits.slice(fruits.indexOf(':')+1).trim()
// console.log(cutout)

// let fruits = [2,3,4,5,6];
// let finalF = fruits.filter(x => x % 2 == 0)
// console.log(finalF)

// let sentence = 'Pritiranjan : Behera'
// let parts = sentence.split(' ') // Split by space
// let index = parts.indexOf(':')+1
// console.log(parts[index])//Behera

// let sentence = 'Pritiranjan : Behera'
// let parts = sentence.split('') // Split by space
// console.log(parts)
// console.log((parts.join()).replace(/,/g,'').replace(': ',''))


//for...of Loop // we use this in object
// const object = {
//   "name": "p8",
//   "version": "1.0.0",
//   "description": "",
//   "main": "index.js",
//   "scripts": {},
//   "keywords": [],
//   "author": "",
//   "license": "ISC",
//   "type": "commonjs",
//   "devDependencies": {
//     "@playwright/test": "^1.58.1",
//     "@types/node": "^25.2.0"
//   }
// }

// for(const key in object){
//     console.log(`${key} : ${object[key]}`)
// }


// let fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Amla'];
// const me = [...fruits]
// console.log(me)




// const obj = {
//     nam : 'madhab',
//     faCount : 8,
//     isTrue : true,

//     getDetails : function(){
//         console.log(obj[this.nam])
//     }

// }
// console.log(obj[nam])
// //console.log(obj.isTrue,obj.getDetails)




// function user(nam,faCount,isTrue){
//     this.nam = nam
//     this.faCount = faCount
//     this.isTrue = isTrue
//     return this
// }
// console.log(this.nam)
// const userOn = user('me','she',false)
// console.log(userOn)
// const usertw = new user('le','je',true)
// console.log(usertw)



























