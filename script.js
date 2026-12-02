let price = 10;
let cups = 0;

function increase() {
    cups = cups + 1;
    document.getElementById("cups").innerHTML = cups;
    document.getElementById("total").innerHTML = cups * price;
}

function decrease() {
    if (cups > 0) {
        cups = cups - 1;
    }
    else {
        cups = 0;
    }

    document.getElementById("cups").innerHTML = cups;
    document.getElementById("total").innerHTML = cups * price;
}

function addReview() {
    let name = document.getElementById("name").value;
    let review = document.getElementById("review").value;

    if (name == "" || review == "") {
        alert("Please enter your name and review.");
    }
    else {
        document.getElementById("showReview").innerHTML = name + ": " + review;
    }
}
