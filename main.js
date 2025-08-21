// Scroll Animation

const elements = document.querySelectorAll(".feat, .card, .srv");

window.addEventListener("scroll", () => {
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
    if (position < window.innerHeight - 100) {
        el.classList.add("show");
    }
    });
});

// Navbar Toggle

const menuIcon = document.querySelector(".header .icon");
const menuList = document.querySelector(".header .links ul");

menuIcon.addEventListener("click", () => {
    menuList.classList.toggle("show");
});


// Back To Up

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        backToTop.style.display = "block";
    } else {
    backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});