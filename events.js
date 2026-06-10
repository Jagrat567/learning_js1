// let btn1 = document.querySelector("#btn1");

// btn1.onclick = (e) => {
//     console.log("btn1 was clicked!!");
//     console.log(e);
// }

// const handler3 = ()=>{
//     console.log("btn1 was clicked - 3");
// }

// btn1.addEventListener("click",() => {
//     console.log("btn1 was clicked - 1");
// })

// btn1.addEventListener("click",() => {
//     console.log("btn1 was clicked - 2");
// })

// btn1.addEventListener("click",handler3);
// btn1.removeEventListener("click",handler3);

let body = document.querySelector("body");
let btn = document.querySelector("#btn2");
let isClicked = false;

btn.addEventListener("click",() => {

    if(!isClicked){
        btn.innerText = "Light Mode";
        body.style.backgroundColor = "black";
        console.log("if");
        isClicked = true;
    }
    else{
        btn.innerText = "Dark Mode";
        body.style.backgroundColor = "white";
        console.log("else");
        isClicked = false;
    }
})
