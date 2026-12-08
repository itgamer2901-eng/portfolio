
document.getElementById("login-form").onsubmit = function(event) {
    event.preventDefault();

    document.getElementById("login").style.display = "none";
    document.getElementById("site").style.display = "block";

    window.scrollTo(0, 0);
};
