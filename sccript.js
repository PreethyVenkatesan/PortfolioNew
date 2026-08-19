const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");


// Open / Close mobile menu

menuBtn.addEventListener("click", function () {

    navMenu.classList.toggle("active");

});


// Close menu when a link is clicked

const navLinks = document.querySelectorAll("#navMenu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

    });

});


// Scroll to top

const scrollTop = document.getElementById("scrollTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        scrollTop.classList.add("show");

    } else {

        scrollTop.classList.remove("show");

    }

});


scrollTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});