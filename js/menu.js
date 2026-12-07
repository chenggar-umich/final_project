const sidebar = document.querySelector(".sidebar");

/* Allow hamburger menu to toggle sidebar */
document.querySelector("#menu").addEventListener("click", function() {
    let sidebarState = sidebar.style.display;
    if (sidebarState == "none") {
        sidebar.style.display = "flex";
    } else {
        sidebar.style.display = "none";
    }
});

/* Close sidebar when clicking close button */
document.querySelector("#close").addEventListener("click", function() {
    sidebar.style.display = "none";
});

/* Remove sidebar if screen size increases to tablet size or larger */
window.addEventListener("resize", function() {
    let screenSize = window.innerWidth;
    if (screenSize > 768) {
       sidebar.style.display = "none"; 
    }
})