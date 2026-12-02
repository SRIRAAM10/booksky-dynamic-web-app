var overlay = document.querySelector(".overlay");
var popup = document.querySelector(".popup");
var cancelpopup = document.getElementById("closepop");

cancelpopup.addEventListener("click", function (event) {
    event.preventDefault();

    popup.style.display = "none";
    overlay.style.display = "none";
});

function Addbook() {
    overlay.style.display = "block";
    popup.style.display = "block";
}

var add_book = document.querySelector(".Add");
var input1 = document.querySelector(".inputaddbook1");
var input2 = document.querySelector(".inputaddbook2");
var input3 = document.querySelector(".inputaddbook3");
var container = document.querySelector(".container");

add_book.addEventListener("click", function (event) {

    event.preventDefault();

    var div = document.createElement("div");

    div.setAttribute("class", "book-container");

    div.innerHTML = `
        <h2>${input1.value}</h2>
        <h5>Author:${input2.value}</h5>
        <p>${input3.value}</p>
        <button type="button" onclick="removeb(event)">Delete</button>
    `;

    container.append(div);

    popup.style.display = "none";
    overlay.style.display = "none";

    // Clear inputs
    input1.value = "";
    input2.value = "";
    input3.value = "";
});

function removeb(event) {
    event.target.parentElement.remove();
}