let btn = document.getElementById("toggle");
btn.addEventListener("click", function () {
    let current = document.documentElement.dataset.theme;
    let newTheme = current === "Dark" ? "Light" : "Dark"
    document.documentElement.dataset.theme = newTheme;
    btn.innerHTML = newTheme === 'Dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});


function showPage(pageId, clickedBtn) {
    // Hide all pages
    document.querySelectorAll('.mypage')
        .forEach(p => p.classList.remove('active'));

    // Show the target
    document.getElementById(pageId).classList.add('active');

    // Update which tab is highlighted
    document.querySelectorAll('.about-link button')
        .forEach(b => b.classList.remove('active'));
    clickedBtn.classList.add('active');
}
// Payment method selection
const paymentHeaders = document.querySelectorAll('.donation-payment-header');
const paymentMethods = document.querySelectorAll('.donation-payment-method');

paymentHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const tab = header.getAttribute('data-tab');

        // Remove active class from all payment methods
        paymentMethods.forEach(method => {
            method.classList.remove('active');
        });

        // Add active class to the selected payment method
        document.getElementById(tab).classList.add('active');
    });
});
// mobile navigation
const navToggle = document.getElementById("navToggle");
const menu = document.getElementById("menu");

navToggle.addEventListener("click", () => {

    menu.classList.toggle("active");

    const icon = navToggle.querySelector("i");

    if (menu.classList.contains("active")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");

    } else {

        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");

    }

});
const dropdowns = document.querySelectorAll(".dropdown");

dropdowns.forEach((dropdown) => {
    const trigger = dropdown.querySelector("a");

    trigger.addEventListener("click", (e) => {
        if (window.innerWidth <= 900) {
            e.preventDefault();
            dropdown.classList.toggle("active");
        }
    });
});
