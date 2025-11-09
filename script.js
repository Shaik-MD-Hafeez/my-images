// Wait for the entire page to load before running the script
document.addEventListener('DOMContentLoaded', () => {

    // --- Modal Image Gallery Logic ---

    // 1. Get all the necessary elements
    const modal = document.getElementById('image-modal');
    const modalImage = document.getElementById('modal-image');
    const closeModal = document.querySelector('.modal-close');
    
    // Get all images with the class 'gallery-item'
    const galleryItems = document.querySelectorAll('.gallery-item');

    // 2. Add click event to each gallery image
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            // When an image is clicked:
            modal.style.display = 'block'; // Show the modal
            modalImage.src = item.src;     // Set the modal image's src to the clicked image's src
            modalImage.alt = item.alt;     // Copy the alt text
        });
    });

    // 3. Add click event to the close button
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none'; // Hide the modal
    });

    // 4. Also close modal if user clicks outside the image (on the dark background)
    modal.addEventListener('click', (e) => {
        // Check if the click is on the modal background itself (not the image)
        if (e.target === modal) {
            modal.style.display = 'none'; // Hide the modal
        }
    });

});