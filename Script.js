// HOME PAGE BUTTON

function welcome() {

    alert("Welcome to my Personal Portfolio Website!");

}


// CONTACT FORM

function sendMessage(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let message = document.getElementById("message").value;

    alert("Thank you " + name + "! Your message has been received.");

}