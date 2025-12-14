let input = document.getElementById("name");

let show = document.getElementById("show");
let result = document.getElementById("result");

show.addEventListener("click",()=>{
    result.textContent = input.value;
});