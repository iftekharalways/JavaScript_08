// js/script.js

// Select all the elements we need from the DOM
const galleryImages = document.querySelectorAll('.gallery-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close-btn');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

// A variable to keep track of the currently open image index
let currentIndex = 0;

// Function to open the lightbox and display the clicked image
const showLightbox = (index) => {
    currentIndex = index;
    // Get the source of the clicked image
    const imgSrc = galleryImages[currentIndex].src;
    // Set the lightbox image source to the clicked image's source
    lightboxImg.src = imgSrc;
    // Make the lightbox visible by adding the 'show' class
    lightbox.classList.add('show');
};

// Function to close the lightbox
const hideLightbox = () => {
    lightbox.classList.remove('show');
};

// Function to show the next image in the gallery
const showNextImage = () => {
    // Increment the index and loop back to the start if at the end
    currentIndex = (currentIndex + 1) % galleryImages.length;
    showLightbox(currentIndex);
};

// Function to show the previous image in the gallery
const showPrevImage = () => {
    // Decrement the index and loop to the end if at the start
    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    showLightbox(currentIndex);
};

// --- Event Listeners ---

// Add a click listener to every gallery image
galleryImages.forEach((img, index) => {
    img.addEventListener('click', () => {
        console.log(`Image ${index} clicked!`); // Debugging: Check if the click is registered
        showLightbox(index);
    });
});

// Add click listeners for the lightbox controls
closeBtn.addEventListener('click', hideLightbox);
nextBtn.addEventListener('click', showNextImage);
prevBtn.addEventListener('click', showPrevImage);

// Add listener to close lightbox when clicking on the background
lightbox.addEventListener('click', (e) => {
    // If the clicked element is the lightbox itself (the dark background)
    if (e.target === lightbox) {
        hideLightbox();
    }
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    // Only navigate if the lightbox is currently visible
    if (lightbox.classList.contains('show')) {
        if (e.key === 'ArrowRight') {
            showNextImage();
        } else if (e.key === 'ArrowLeft') {
            showPrevImage();
        } else if (e.key === 'Escape') {
            hideLightbox();
        }
    }
});