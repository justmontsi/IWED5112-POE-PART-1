/* ========================================
   057 Cafe Grill & Lounge - Main JavaScript
   ======================================== */

// Wait for the DOM to be fully loaded before running scripts
document.addEventListener('DOMContentLoaded', function() {

    // ========== BACK TO TOP BUTTON ==========
    // Get the button element
    const backToTopBtn = document.getElementById('backToTopBtn');

    // Only run if the button exists on the page
    if (backToTopBtn) {
        // Show the button when the user scrolls down 300px from the top
        window.addEventListener('scroll', function() {
            if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
                backToTopBtn.style.display = 'block';
                backToTopBtn.style.opacity = '1';
            } else {
                backToTopBtn.style.opacity = '0';
                setTimeout(function() {
                    if (document.body.scrollTop <= 300 && document.documentElement.scrollTop <= 300) {
                        backToTopBtn.style.display = 'none';
                    }
                }, 300);
            }
        });

        // Smooth scroll to top when the button is clicked
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ========== LIGHTBOX IMAGE SLIDESHOW ==========
    // Check if lightbox elements exist on the page
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCounter = document.getElementById('lightbox-counter');

    if (lightbox && lightboxImg) {
        // Array of image paths - USING ORIGINAL NAMES WITH SPACES
        const images = [
            '_images/057 cafe 7.jpg',
            '_images/057 cafe 3.jpg',
            '_images/057 cafe 6.jpg',
            '_images/057 cafe 5.jpg'
        ];
        
        // Array of alt text for each image
        const imageAlt = [
            '057 Cafe Logo and branding',
            'Weekly menu specials board',
            'Wings Thursday special promotion',
            'Thursday Brass Houffe event flyer'
        ];
        
        let currentIndex = 0;

        // Make the openLightbox function globally accessible
        window.openLightbox = function(index) {
            currentIndex = index;
            lightboxImg.src = images[currentIndex];
            lightboxImg.alt = imageAlt[currentIndex];
            if (lightboxCounter) {
                lightboxCounter.textContent = (currentIndex + 1) + ' of ' + images.length;
            }
            lightbox.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        };

        // Make the closeLightbox function globally accessible
        window.closeLightbox = function() {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        };

        // Make the changeImage function globally accessible
        window.changeImage = function(direction) {
            currentIndex += direction;
            if (currentIndex < 0) {
                currentIndex = images.length - 1;
            } else if (currentIndex >= images.length) {
                currentIndex = 0;
            }
            lightboxImg.src = images[currentIndex];
            lightboxImg.alt = imageAlt[currentIndex];
            if (lightboxCounter) {
                lightboxCounter.textContent = (currentIndex + 1) + ' of ' + images.length;
            }
        };

        // Close lightbox when clicking outside the image
        lightbox.addEventListener('click', function(e) {
            if (e.target === this) {
                window.closeLightbox();
            }
        });

        // Close lightbox when pressing Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                window.closeLightbox();
            }
            if (e.key === 'ArrowLeft') {
                window.changeImage(-1);
            }
            if (e.key === 'ArrowRight') {
                window.changeImage(1);
            }
        });
    }

    // ========== AUTOMATIC DATE DISPLAY ==========
    // Check if date display element exists
    const dateDisplay = document.getElementById('current-date');
    
    if (dateDisplay) {
        function updateDate() {
            const now = new Date();
            const options = {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            };
            const formattedDate = now.toLocaleDateString('en-ZA', options);
            dateDisplay.innerHTML = '🕐 ' + formattedDate;
        }
        
        // Update immediately when page loads
        updateDate();
        
        // Update every second
        setInterval(updateDate, 1000);
    }

});