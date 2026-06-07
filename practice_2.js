// let input = prompt("Enter a number: ");
// console.log(input);

// if(input%5===0){
//     console.log("Multiple of 5");
// }
// if(input%5!==0){
//     console.log("Not a Multiple of 5");
// }
// else{
//     console.log("Invalid Input");
// }

// let grades = prompt("Enter grades: ");

// if(80<=grades && grades<=100){
//     console.log("A");
// }
// else if(70<=grades && grades<=79){
//     console.log("B");
// }
// else if(60<=grades && grades<=69){
//     console.log("C");
// }
// else if(50<=grades && grades<=59){
//     console.log("D");
// }
// else if(0<=grades && grades<=49){
//     console.log("F");
// }

// for(let i=0;i<5;i++){
//     console.log("Hi");
// }

// let b=0;
// let sum;

// for(let i=1;i<=5;i++){
//     sum = i+b;
//     b=sum;
// }
// console.log(sum);

// let i=1;

// while(i<=5){
//     console.log("i=",i);
//     i++;
// }

// let i=1;
// do{
//     console.log("i=",i);
//     i++;
// }while(i<=5);

// let string="Ironman";

// for(let i of string){
//     console.log("i=",i);
// }

// let student = {
//     name: "Tony Stark",
//     age: "20",
//     cgpa: 8.5,
//     isPass: true,
// };

// for(let key in student){
//     console.log(key);
//     console.log(student[key]);
// }


//Print all even numbers from 0-100

// console.log("Even Numbers:");
// for(let i=0;i<=100;i++){
//     if(i%2==0){
//         console.log(i);
//     }
// }

// let gameNumber = 25;
// let a;

// for(let i=1;i>=0;i++){
//     let a = prompt("Guess a Number: ");
//     console.log(a);
//     if(gameNumber==a){
//         console.log("Correct Number");
//         break;
//     }
// }

// let gameNum = 25;
// let userNum = prompt("Enter a number");

// while(gameNum!=userNum){
//     userNum = prompt("Try Again");
// }

// console.log("Correct Number");

// let str = "Jagrat";
// let a = 0;

// for(let i of str){
//     a++;
//     console.log(i);
// }

// console.log("Length of String = ",a);

// console.log(str.length);
// let str = "Jagrat";
// let len = str.length;

// for(let i=0;i<len;i++){
//     console.log(str[i]);
// }

// let special_string = `This is a template literal`;
// console.log(special_string);

// let obj = {
//     item: "pen",
//     price: 10,
// };

// let output = `the cost of ${obj.item} is ${obj.price} ruppes`;
// console.log(output);

// console.log("Hello \tWorld ")

// let str = "           Jagrat bisht                 ";
// let str = "01234";

// let a = str.toUpperCase();
// let a = str.toLowerCase();
// let a = str.trim();

// let a = str.slice(0,4);
// console.log(a);

// let str1 = "Saul";
// let str2 = "Goodman";

// console.log(str1.concat(str2));

// let b = "Tony" + 123;
// console.log(b);

// let c = "Califofofornia";

// let b = c.replaceAll("fo","to");

// console.log(c[1]);

// let str = prompt("Enter your full name : ");
// let len = str.length;

// let username = "@" + str + len;

// console.log(username);

// let heroes = ["Ironman", "hulk", "drstrange", "antman"];

// console.log(heroes);

// console.log(heroes[0]);
// console.log(heroes[1]);
// console.log(heroes[2]);

// heroes[0] = "spiderman";
// console.log(heroes[0]);
// let len = heroes.length;

// for(let i=0;i<len;i++){
//     console.log(heroes[i]);
// }

// for(let item of heroes){
//     console.log(item);
// }
// for(let item in heroes){
//     console.log(item);
// }

// let arr = [85,97,44,37,76,60];

// let b=0;
// for(let item of arr){
//     b = b+item;
//     console.log(b);
// }

// let len = arr.length;
// let average_marks = b/len;

// console.log(average_marks);

// let arr = [250,645,300,900,50];

// for(let item in arr){
//     let discount = 0.1*arr[item];
//     let newPrice = arr[item] - discount;
//     arr[item] = newPrice;
// }

// for(let item in arr){
//     console.log(arr[item]);
// }

// arr.push(55);
// console.log(arr.push(55));

// arr.pop();

// console.log(arr.toString());

// let arr_1 = [250,645,300,900,50];
// let arr_2 = ["Lenovo","HP","Asus","Dell","Acer"];

// let b = arr_1.concat(arr_2);
// console.log(b);
// let b = arr_2.unshift("Jagrat");
// console.log(b);

// let b = arr_1.shift();
// console.log(b);

// let b = arr_1.slice(1,3);
// console.log(b);

// let b = arr_1.splice(2,2,310,320);
// console.log(b);

/* let arr = ["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"];

arr.shift(); //Remove first element from array
console.log(arr);
arr.splice(1,1,"Ola"); //Remove uber and add ola
console.log(arr);
arr.push("Amazon"); //Add Amazon at the end
console.log(arr);
*/