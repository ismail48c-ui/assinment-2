console.log("hello");

var head = document.getElementById("head1")
var btn = document.getElementById("first btn")

function domMan(){
   head.innerText="third last class of main pulation"
   head.style.color="red"
}

btn.addEventListener("click",domMan)