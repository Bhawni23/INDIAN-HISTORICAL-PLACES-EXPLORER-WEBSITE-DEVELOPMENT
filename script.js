
// 1. Dark Mode Function

function changeTheme() {
    document.body.classList.toggle("dark");
}


// 2. Search Images Function

function searchImages() {

    let input = document.getElementById("searchBox");
    let filter = input.value.toLowerCase();

    let photos = document.getElementsByClassName("photo");

    for (let i = 0; i < photos.length; i++) {

        let name = photos[i].innerText.toLowerCase();

        if (name.includes(filter)) {
            photos[i].style.display = "";
        } else {
            photos[i].style.display = "none";
        }
    }
}


// 3. Contact Form Validation

let form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let message = document.getElementById("message").value.trim();

        let result = document.getElementById("result");

        if (name === "" || email === "" || message === "") {

            result.innerHTML = "Please fill all the fields.";
            result.style.color = "red";

        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            result.innerHTML = "Please enter a valid email.";
            result.style.color = "red";

        } else {

            result.innerHTML = "Thank you! Your message is submitted successfully.";
            result.style.color = "green";

            form.reset();
        }

    });

}
