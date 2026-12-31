
document.addEventListener("DOMContentLoaded", () => {

    const filters = document.querySelectorAll(".work-filter");
    const cards = document.querySelectorAll(".work-card");

    filters.forEach(button => {

        button.addEventListener("click", () => {

            const category = button.dataset.category;

            filters.forEach(filter => {
                filter.classList.remove("active");
                filter.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            cards.forEach(card => {

                const matches =
                    category === "all" ||
                    card.dataset.category === category;

                card.hidden = !matches;

                if (
                    matches &&
                    card.animate &&
                    !matchMedia("(prefers-reduced-motion: reduce)").matches
                ) {

                    card.animate(
                        [
                            { opacity: 0, translate: "0 26px" },
                            { opacity: 1, translate: "0 0" }
                        ],
                        { duration: 520, easing: "cubic-bezier(.2,.8,.2,1)" }
                    );

                }

            });

        });

    });

});
