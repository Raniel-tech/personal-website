const greeting = document.createElement("p");
greeting.textContent = "Hello! Thanks for visiting my website!";
greeting.style.textAlign = "center";
greeting.style.fontWeight = "bold";
greeting.style.marginBottom = "20px";
document.body.prepend(greeting);

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(event){
    event.preventDefault();
    alert("Thank you! Your message has been received.");
    form.reset(); 
});

const footer = document.createElement("footer");
footer.textContent = `© Raniel Musyoki ${new Date().getFullYear()}`;
document.body.appendChild(footer);
