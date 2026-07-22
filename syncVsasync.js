// console.log('apple 1')
// setTimeout(() => {
//     console.log('apple 2')
// }, 0);

// console.log('apple 3')
const fs = require('fs');
// this is asynchronous programing
// fs.readFile("text/sdf.txt","utf-8",(error,data)=>{
//     if(error){
//         return false;
//     }
//     console.log(data)
// })
// console.log('end sctiptt')
// this is synchronous programming
const data = fs.readFileSync('text/sdf.txt','utf-8');
console.log(data);
console.log('end script')