document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.querySelector("main section input");
    const heroText = document.querySelector("main section p");

    // Initial state (hidden)
    searchInput.style.opacity = "0";
    searchInput.style.transform = "translateY(20px)";
    heroText.style.opacity = "0";
    heroText.style.transform = "translateY(20px)";

    // Animate text
    setTimeout(() => {
        heroText.style.transition = "all 0.8s ease";
        heroText.style.opacity = "1";
        heroText.style.transform = "translateY(0)";
    }, 200);

    // Animate search box
    setTimeout(() => {
        searchInput.style.transition = "all 0.8s ease";
        searchInput.style.opacity = "1";
        searchInput.style.transform = "translateY(0)";
    }, 500);

    // Glow while typing
    searchInput.addEventListener("input", () => {
        searchInput.style.boxShadow = "0 0 15px rgba(226, 55, 68, 0.7)";
        clearTimeout(searchInput.typingTimeout);
        searchInput.typingTimeout = setTimeout(() => {
            searchInput.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.2)";
        }, 500);
    });
});
