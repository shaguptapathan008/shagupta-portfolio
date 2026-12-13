
/* ==========================================
   SHAGUPTA PATHAN — PORTFOLIO INTERACTIONS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        // Close the menu after clicking a navigation link
        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
            });
        });

        // Close the menu with the Escape key
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
            }
        });

        // Close the mobile menu when switching to desktop width
        window.addEventListener("resize", function () {
            if (window.innerWidth > 760) {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
            }
        });
    }

    // Automatically display the current year
    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // Handle a missing profile photo
    const profileImage = document.getElementById("profileImage");

    if (profileImage) {
        function handlePhotoError() {
            if (profileImage.dataset.errorHandled === "true") {
                return;
            }

            profileImage.dataset.errorHandled = "true";
            profileImage.style.display = "none";

            const message = document.createElement("div");
            message.className = "photo-error";
            message.textContent =
                "Add your photo at Image/Photo.jpeg";

            message.style.minHeight = "290px";
            message.style.display = "grid";
            message.style.placeItems = "center";
            message.style.padding = "25px";
            message.style.background = "#f0edff";
            message.style.color = "#6747e8";
            message.style.textAlign = "center";
            message.style.fontWeight = "600";

            profileImage.insertAdjacentElement("afterend", message);
        }

        profileImage.addEventListener("error", handlePhotoError);

        // Also handle the case where the image failed before this script ran
        if (profileImage.complete && profileImage.naturalWidth === 0) {
            handlePhotoError();
        }
    }

});
