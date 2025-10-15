let gulek = document.querySelector(".gulek");
let gulqopar = document.querySelector(".gulqopar");
let toggle = document.querySelector(".toggle");
let area = document.querySelector(".area");

let colors = ["red", "green", "blue", "yellow", "black", "gray"];

gulek.addEventListener("click", () => {
    let random = Math.floor(Math.random() * colors.length);
    let flowers = document.querySelectorAll(".circle");
    let p = document.createElement("p");
    p.style.backgroundColor = colors[random];
    p.classList.add("circle");
    p.innerHTML = flowers.length + 1;
    area.append(p);
});

gulqopar.addEventListener("click", () => {
    area.lastElementChild.remove();
});

toggle.addEventListener("click", () => {
    if (document.body.classList.contains("dark")) {
        document.body.classList.remove("dark");
    } else {
        document.body.classList.add("dark");
    }
});

area.addEventListener("click", (e) => {
    console.log(e.target);
    if (e.target.classList.contains("circle")) {
        e.target.remove();
    }
});