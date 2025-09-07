// Future JavaScript functionality can go here
// Example: Smooth scrolling
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth' });
  });
});
// Popup functionality
window.addEventListener("load", () => {
  const popup = document.getElementById("welcomePopup");
  const closeBtn = document.getElementById("closePopup");

  // Show popup when page loads
  popup.classList.add("show");

  // Close popup on button click
  closeBtn.addEventListener("click", () => {
    popup.classList.remove("show");
  });
});
//gallery images
const galleryData = {
  gates: ["sample1.jpg", "sample2.jpg", "sample3.jpg", "sample4.jpg"],
  windows: ["sample1.jpg", "sample2.jpg", "sample3.jpg", "sample4.jpg"],
  grills: ["sample1.jpg", "sample2.jpg", "sample3.jpg", "sample4.jpg"],
  railings: ["sample1.jpg", "sample2.jpg", "sample3.jpg", "sample4.jpg"],
  staircase: ["sample1.jpg", "sample2.jpg", "sample3.jpg", "sample4.jpg"],
  clamps: ["sample1.jpg", "sample2.jpg", "sample3.jpg", "sample4.jpg"],
  brackets: ["sample1.jpg", "sample2.jpg", "sample3.jpg", "sample4.jpg"],
  welding: ["sample1.jpg", "sample2.jpg", "sample3.jpg", "sample4.jpg"]
};

const galleryButtons = document.querySelectorAll(".gallery-btn");
const galleryContainer = document.getElementById("gallery-images");

galleryButtons.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.getAttribute("data-category");
    const existingSection = document.getElementById(`section-${category}`);

    if (existingSection) {
      // If section already open → remove it
      existingSection.remove();
      button.classList.remove("active");
    } else {
      // Add new category section
      const images = galleryData[category];
      const section = document.createElement("div");
      section.classList.add("gallery-section");
      section.id = `section-${category}`;

      section.innerHTML = `
        <h3>${button.textContent}</h3>  
        <div class="gallery-grid">
          ${images.map(img => `<img src="images/${img}" alt="${category} work">`).join("")}
        </div>
      `;

      galleryContainer.appendChild(section);
      button.classList.add("active");
    }

    // If no sections left → show default message
    if (galleryContainer.children.length === 0) {
      galleryContainer.innerHTML = "<p>Select a category to see our work.</p>";
    }
  });
});
