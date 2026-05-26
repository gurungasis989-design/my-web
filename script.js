let a = document.getElementById("input-num");
let submitbtn = document.getElementById("submit-btn");
submitbtn.addEventListener("click", function(e) {
e.preventDefault();
let num = parseInt(a.value);

if (num%2 === 0) {
    result.textContent = num + " is an even number.";
    } else {
        result.textContent = num + " is an odd number";
    }
})

