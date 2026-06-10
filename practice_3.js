// let el = document.querySelector("h2");

// el.innerText = el.innerText + " from apna college students";

let el = document.querySelectorAll(".box");

// console.log(el[0]);
// console.log(el[1]);
// console.log(el[2]);

let i=1;
for(let div of el){
    div.innerText = `unique text ${i}`;
    i++;
}