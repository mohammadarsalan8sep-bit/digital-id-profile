const navButtons = document.querySelectorAll(".card nav button");
const panels = document.querySelectorAll(".card > .panel");

navButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedPanel = button.dataset.panel;

        panels.forEach((panel) => {
            panel.classList.toggle("active", panel.id === selectedPanel);
        });

        navButtons.forEach((navButton) => {
            navButton.classList.toggle("active", navButton === button);
        });
    });
});