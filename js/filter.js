// Select all filter buttons & project cards
const filterButtons = document.querySelectorAll("#filterButton");
const projectCards = document.querySelectorAll(".project-card")

const filterCards = e => {
    // Update active button styling
    document.querySelector(".active-filter").classList.remove("active-filter");
    e.target.classList.add("active-filter");

    const filterName = e.target.getAttribute("filter-type");

    projectCards.forEach(card => {
        const projectType = card.getAttribute("project-type")
        
        if (filterName === projectType || filterName === "all") {
            card.classList.remove("hide");
        } else {
            card.classList.add("hide");
        }
    })
};

filterButtons.forEach(button => button.addEventListener("click", filterCards));