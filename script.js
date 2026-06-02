// A small greeting to confirm JavaScript is working
console.log("Portfolio loaded successfully!");

// Add a welcome message to the page
document.addEventListener("DOMContentLoaded", function () {
  const footer = document.querySelector("footer p");
  const today = new Date().toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  footer.textContent = `Built and pushed to GitHub on ${today} 🚀`;
});