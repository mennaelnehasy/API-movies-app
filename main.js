 
let allMovies = [];


async function fetchMovies(url) {
    try {
        let response = await fetch(url);
        if (!response.ok) throw new Error("Network response was not ok");
        let data = await response.json();
        allMovies = data.results;
        displayMovies();
    } catch (error) {
        console.error("Error fetching movies:", error);
    }
}


document.querySelector(".item").addEventListener("click", () => {
    fetchMovies("https://api.themoviedb.org/3/movie/now_playing?api_key=eba8b9a7199efdcb0ca1f96879b83c44");
});

document.querySelector(".item2").addEventListener("click", () => {
    fetchMovies("https://api.themoviedb.org/3/movie/popular?api_key=068e641eda43a4d14ab43a28fed5d650");
});

document.querySelector(".item3").addEventListener("click", () => {
    fetchMovies("https://api.themoviedb.org/3/movie/top_rated?api_key=068e641eda43a4d14ab43a28fed5d650");
});

document.querySelector(".item4").addEventListener("click", () => {
    fetchMovies("https://api.themoviedb.org/3/trending/all/day?api_key=068e641eda43a4d14ab43a28fed5d650");
});

document.querySelector(".item5").addEventListener("click", () => {
    fetchMovies("https://api.themoviedb.org/3/movie/upcoming?api_key=068e641eda43a4d14ab43a28fed5d650");
});


fetchMovies("https://api.themoviedb.org/3/movie/now_playing?api_key=eba8b9a7199efdcb0ca1f96879b83c44");



document.getElementById("search").addEventListener("keyup", function () {
    let term = this.value.toLowerCase();
    let filteredMovies = allMovies.filter(movie => movie.original_title.toLowerCase().includes(term));
    displayMovies(filteredMovies);
});


document.getElementById("getMoviesWord").addEventListener("keyup", function () {
    fetchMovies(`https://api.themoviedb.org/3/search/movie?query=${this.value}&api_key=068e641eda43a4d14ab43a28fed5d650`);
});

function displayMovies(movies = allMovies) {
    let cartona = movies.map(movie => `
        <div class="col-md-6 col-lg-4 my-3 shadow">
            <div class="movie shadow rounded position-relative overflow-hidden">
                <div class="post">
                    <img src="${movie.poster_path ? 'https://image.tmdb.org/t/p/w500' + movie.poster_path : 'default.jpg'}" class="img-fluid rounded" />
                    <div class="layer d-flex align-items-center">
                        <div class="info p-2">
                            <h2>${movie.original_title}</h2>
                            <p>${movie.overview}</p>
                            <p>Rate: ${movie.vote_average}</p>
                            <p>${movie.release_date}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join("");
    document.getElementById("rowData").innerHTML = cartona;
}

let isOpen = false;
let btn = document.getElementById("Btn");
let slider = document.getElementById("slider");
let secondslide = document.querySelector(".secondslide");
let links = slider.querySelectorAll("a");

btn.addEventListener("click", function () {
    if (!isOpen) {
        slider.style.width = "200px";
        secondslide.style.left = "200px";

        links.forEach(link => {
            link.style.opacity = "0";
            link.style.transform = "translateY(100vh)";
            link.style.animation = "none";
        });

        setTimeout(() => {
            links.forEach((link, index) => {
                link.style.animation = `slideFromBottom 0.7s ease forwards`;
                link.style.animationDelay = `${index * 0.2}s`;
            });
        }, 500);

        isOpen = true;
    } else {
        slider.style.width = "0";
        secondslide.style.left = "0";
        isOpen = false;
    }
});
  
      
var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var phoneInput = document.getElementById("phone");
var ageInput = document.getElementById("age");
var passwordInput = document.getElementById("password");
var rePasswordInput = document.getElementById("RePassword");

 
var nameRegex = /^[a-zA-Z]{2,8}$/;
var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var phoneRegex = /^[0-9]{7,15}$/;
var ageRegex = /^[0-9]{1,3}$/;
var passwordRegex = /^.{4,12}$/; 

// Name validation
nameInput.onkeyup = function() {
    if (!nameRegex.test(nameInput.value)) {
        validationName.textContent = "Your name is not valid";
        validationName.style.color = "red";
        nameInput.classList.add("is-invalid");
    } else {
        validationName.textContent = "";
        nameInput.classList.remove("is-invalid");
    }
}  

emailInput.onkeyup = function() {
    if (!emailRegex.test(emailInput.value)) {
        validationEmail.textContent = "Your email is not valid";
        validationEmail.style.color = "red";
        emailInput.classList.add("is-invalid");
    } else {
        validationEmail.textContent = "";
        emailInput.classList.remove("is-invalid");
    }
}

phoneInput.onkeyup = function() {
    if (!phoneRegex.test(phoneInput.value)) {
        validationPhone.textContent = "Your phone is not valid";
        validationPhone.style.color = "red";
        phoneInput.classList.add("is-invalid");
    } else {
        validationPhone.textContent = "";
        phoneInput.classList.remove("is-invalid");
    }
}

ageInput.onkeyup = function() {
    if (!ageRegex.test(ageInput.value)) {
        validationAge.textContent = "Your age is not valid";
        validationAge.style.color = "red";
        ageInput.classList.add("is-invalid");
    } else {
        validationAge.textContent = "";
        ageInput.classList.remove("is-invalid");
    }
}

passwordInput.onkeyup = function() {
    if (!passwordRegex.test(passwordInput.value)) {
        validationPassword.textContent = "Password is not valid";
        validationPassword.style.color = "red";
        passwordInput.classList.add("is-invalid");
    } else {
        validationPassword.textContent = "";
        passwordInput.classList.remove("is-invalid");
    }
}

rePasswordInput.onkeyup = function() {
    if (rePasswordInput.value !== passwordInput.value) {
        validationRePassword.textContent = "Passwords do not match";
        validationRePassword.style.color = "red";
        rePasswordInput.classList.add("is-invalid");
    } else {
        validationRePassword.textContent = "";
        rePasswordInput.classList.remove("is-invalid");
    }
}

var submitBtn = document.querySelector(".contact-btn");

submitBtn.addEventListener("click", function(e) {
    e.preventDefault();

    if (
        nameRegex.test(nameInput.value) &&
        emailRegex.test(emailInput.value) &&
        phoneRegex.test(phoneInput.value) &&
        ageRegex.test(ageInput.value) &&
        passwordRegex.test(passwordInput.value) &&
        rePasswordInput.value === passwordInput.value
    ) {
        alert("Form submitted successfully!");

        nameInput.value = "";
        emailInput.value = "";
        phoneInput.value = "";
        ageInput.value = "";
        passwordInput.value = "";
        rePasswordInput.value = "";
    } else {
        alert("Please fix errors before submitting!");
    }
});
