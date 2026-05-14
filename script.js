// BUTTON ALERTS

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        alert("Your request has been submitted successfully!");

    });

});


// CARD HOVER EFFECT

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.backgroundColor = "#e8ffe8";

    });

    card.addEventListener("mouseleave", () => {

        card.style.backgroundColor = "white";

    });

});