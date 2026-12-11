const sidebar = document.querySelector(".sidebar");

/* Allow hamburger menu to toggle sidebar */
document.querySelector("#menu").addEventListener("click", function(event) {
    let sidebarState = sidebar.style.display;
    if (sidebarState == "none") {
        sidebar.style.display = "flex";
    } else {
        sidebar.style.display = "none";
    }
    event.preventDefault()
});

/* Close sidebar when clicking close button */
document.querySelector("#close").addEventListener("click", function(event) {
    sidebar.style.display = "none";
    event.preventDefault()
});

/* Remove sidebar if screen size increases to tablet size or larger */
window.addEventListener("resize", function() {
    let screenSize = window.innerWidth;
    if (screenSize > 768) {
       sidebar.style.display = "none"; 
    }
})