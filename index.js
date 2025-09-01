// 1. Welcome message on top of the page
const greeting = document.createElement("p");
greeting.textContent = "Hello! Thanks for visiting my website!";
greeting.style.textAlign = "center";
greeting.style.fontWeight = "bold";
greeting.style.marginBottom = "20px";
document.body.prepend(greeting);

// 2. Contact form submission alert
const form = document.getElementById("contact-form");

form.addEventListener("submit", function(event){
    event.preventDefault(); // prevents page reload
    alert("Thank you! Your message has been received.");
    form.reset(); // clears the form after submission
});

// 3. Dynamic footer with current year
const footer = document.createElement("footer");
footer.textContent = `© Raniel Musyoki ${new Date().getFullYear()}`;
document.body.appendChild(footer);
