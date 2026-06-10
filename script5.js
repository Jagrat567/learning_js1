// function myFunc(input){
//     console.log(input);
// }

// myFunc("hi");

// function sum(a,b){
//     let c = a+b;
//     console.log("Sum = ",c);
//     return a+b;
// }

// let answer = sum(5,4);
// console.log(answer);

// const sum = (a,b) =>{
//     console.log(a+b);
    // return a+b;
// }

// console.log(sum(3,4));
// sum(3,4);

// function countVowels(str){
//     let len = str.length;
//     // console.log(len);
//     str = str.toLowerCase();
//     let vowels = "aeiou";
//     let i=0,j=0,b=0;
//     for(i=0;i<len;i++){
//         for(j=0;j<5;j++){
//             if(str[i]==vowels[j])
//                 b++;
//         }
//     }
//     console.log("Total Vowels = ",b);
// }

// let countV = (str)=>{
//     let len = str.length;
//     str = str.toLowerCase();
//     let vowels = "aeiou";
//     let i=0,j=0,b=0;
//     for(i=0;i<len;i++){
//         for(j=0;j<5;j++){
//             if(str[i]==vowels[j])
//                 b++;
//         }
//     }   
    // console.log(b);
//     return b;
// }

// let arr = [1,2,3,4,5];

// arr.forEach(function printVal(val,indx,arr){
//     console.log(val, indx ,arr);
// })

// let arr = [1,2,3,4];

// arr.forEach(function square(num){
//     console.log(num*num);
// });

// let b = arr.map(function giveBack(val){
//     return val;
// })

// let b = arr.filter(function hi(val){
//     return val%2==0;
// });

// const c = arr.reduce(function news(pre,curr){
//     return pre+curr;
// });

// let arr = [87,93,64,99,86];

// let c = arr.filter(function hi(value){
//     if(value>90){
//         let b = value;
//         return b;
//     }
// });

// let n = prompt("Enter a number");

// let arr = [];
// let i=1;

// for(i=1;i<=n;i++){
//     arr[i-1]=i;
// }

// console.log(arr);

// let b = arr.reduce(function hi(prev,curr){
//     return prev+curr;
// })

// let c = arr.reduce(function hi(prev,curr){
//     return prev*curr;
// })

// console.log(window);
// window.console.log("helllo");

// console.dir(document.body);
// console.log(document.body);

// document.body.childNodes[1].innerText = "ww";

// let heading = document.getElementById("heading");
// console.log(heading);

// let para = document.getElementsByClassName("para");
// console.log(para);

// let p = document.getElementsByTagName("p");
// console.log(p);

// let elements = document.querySelector("p");
// let elements = document.querySelector("p");
// console.dir(elements);

// let el = document.querySelector("div");
// console.dir(el);

// let div = document.querySelector("div");
// console.log(div);

// let print = div.getAttribute("id");
// console.log(print);

// let div = document.querySelector("div");
// console.log(div.getAttribute("id"));

// div.setAttribute("id","hi");

// console.log(div.getAttribute("id"));

// let div = document.querySelector("div");
// div.style.backgroundColor = "green";

// let el = document.createElement("button");

// el.innerText = "Click Me";

// let div = document.querySelector("div");

// div.append(el);

// let btn = document.createElement("button");
// btn.innerText = "Click me";
// btn.style.backgroundColor = "red";
// btn.style.color = "white";

// let body = document.querySelector("body");

// body.append(btn);