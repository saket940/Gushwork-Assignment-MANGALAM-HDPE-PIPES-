document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. STICKY HEADER FUNCTIONALITY
    // ==========================================
    const stickyHeader = document.getElementById('sticky-header');
    let lastScrollTop = window.scrollY;
    const scrollThreshold = 400; // The "first fold" threshold

    if (stickyHeader) {
        window.addEventListener('scroll', () => {
            let currentScroll = window.scrollY;

            // Appears when scrolling DOWN beyond first fold, disappears when scrolling UP
            if (currentScroll > scrollThreshold) {
                if (currentScroll > lastScrollTop) {
                    // Scrolling down -> Show header
                    stickyHeader.classList.remove('sticky-hidden');
                } else {
                    // Scrolling up -> Hide header
                    stickyHeader.classList.add('sticky-hidden');
                }
            } else {
                // Above threshold -> Always hide
                stickyHeader.classList.add('sticky-hidden');
            }

            // For Mobile or negative scrolling
            lastScrollTop = currentScroll <= 0 ? 0 : currentScroll; 
        });
    }

    // ==========================================
    // 2. IMAGE CAROUSEL & ZOOM FUNCTIONALITY
    // ==========================================
    const zoomContainer = document.getElementById('zoom-container');
    const mainImage = document.getElementById('main-image');
    const zoomResult = document.getElementById('zoom-result');
    const thumbnails = document.querySelectorAll('.thumb');
    
    // Configuration for zoom amount (2 = 200% scale)
    const zoomLevel = 2;

    if (zoomContainer && mainImage && zoomResult) {
        // A. Zoom Logic
        zoomContainer.addEventListener('mousemove', (e) => {
            zoomResult.style.backgroundImage = `url('${mainImage.src}')`;
            
            const rect = zoomContainer.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const xPercent = (x / rect.width) * 100;
            const yPercent = (y / rect.height) * 100;
            
            zoomResult.style.backgroundSize = `${rect.width * zoomLevel}px ${rect.height * zoomLevel}px`;
            zoomResult.style.backgroundPosition = `${xPercent}% ${yPercent}%`;
        });

        // B. Thumbnail Click Logic
        thumbnails.forEach((thumb) => {
            thumb.addEventListener('click', function() {
                // Remove active class from all, add to clicked
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Swap image (using string replacement for the Unsplash demo images)
                const thumbImgSrc = this.querySelector('img').src;
                const highResSrc = thumbImgSrc.replace('&w=200', '&w=800');
                
                mainImage.src = highResSrc;
                zoomResult.style.backgroundImage = `url('${highResSrc}')`;
            });
        });

        // C. Next/Prev Arrow Logic for Hero Carousel
        const btnPrev = document.querySelector('.carousel-nav.prev');
        const btnNext = document.querySelector('.carousel-nav.next');

        if (btnNext && btnPrev) {
            btnNext.addEventListener('click', () => {
                let activeIndex = Array.from(thumbnails).findIndex(t => t.classList.contains('active'));
                let nextIndex = (activeIndex + 1) % thumbnails.length;
                thumbnails[nextIndex].click();
            });

            btnPrev.addEventListener('click', () => {
                let activeIndex = Array.from(thumbnails).findIndex(t => t.classList.contains('active'));
                let prevIndex = (activeIndex - 1 + thumbnails.length) % thumbnails.length;
                thumbnails[prevIndex].click();
            });
        }
    }

    // ==========================================
    // 3. FAQ ACCORDION FUNCTIONALITY
    // ==========================================
    const accordions = document.querySelectorAll('.accordion-header');

    accordions.forEach(accordion => {
        accordion.addEventListener('click', function() {
            this.classList.toggle('active');
            const icon = this.querySelector('svg');
            const panel = this.nextElementSibling;
            
            // Smooth collapse/expand
            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
                if (icon) {
                    icon.style.transform = 'rotate(0deg)';
                    icon.style.color = 'var(--text-dark)';
                }
            } else {
                panel.style.maxHeight = panel.scrollHeight + "px";
                if (icon) {
                    icon.style.transform = 'rotate(180deg)';
                    icon.style.color = 'var(--primary-blue)';
                }
            }
            if (icon) icon.style.transition = 'transform 0.3s ease';
        });
    });

    // ==========================================
    // 4. APPLICATIONS SLIDER ARROWS
    // ==========================================
    const appSlider = document.getElementById('app-slider');
    const btnAppPrev = document.getElementById('app-prev');
    const btnAppNext = document.getElementById('app-next');

    if (appSlider && btnAppPrev && btnAppNext) {
        btnAppNext.addEventListener('click', () => {
            // Scroll right by the width of one card + gap (approx 374px)
            appSlider.scrollBy({ left: 374, behavior: 'smooth' }); 
        });
        btnAppPrev.addEventListener('click', () => {
            // Scroll left
            appSlider.scrollBy({ left: -374, behavior: 'smooth' });
        });
    }

    // ==========================================
    // 5. MANUFACTURING PROCESS TABS
    // ==========================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabBtns.length > 0 && tabContents.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active from all buttons and contents
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));

                // Add active to clicked button
                btn.classList.add('active');

                // Find target content and add active
                const targetId = btn.getAttribute('data-target');
                const targetContent = document.getElementById(targetId);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
    }

});
// ==========================================
    // 6. DOWNLOAD MODAL FUNCTIONALITY
    // ==========================================
    const modal = document.getElementById('downloadModal');
    const btnOpenModal = document.getElementById('open-download-modal');
    const btnCloseModal = document.querySelector('.close-modal');

    if (modal && btnOpenModal && btnCloseModal) {
        // Open modal on button click
        btnOpenModal.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('show');
            // Re-render Lucide icons in case the modal icon didn't load initially
            lucide.createIcons();
        });

        // Close modal on X button click
        btnCloseModal.addEventListener('click', () => {
            modal.classList.remove('show');
        });

        // Close modal when clicking outside the modal box
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('show');
            }
        });
    }
    
    // ==========================================
    // 7. QUOTE MODAL FUNCTIONALITY
    // ==========================================
    const quoteModal = document.getElementById('quoteModal');
    const btnOpenQuoteModal = document.querySelector('.open-quote-modal');
    const btnCloseQuoteModal = document.querySelector('.close-quote-modal');

    if (quoteModal && btnOpenQuoteModal && btnCloseQuoteModal) {
        // Open quote modal on button click
        btnOpenQuoteModal.addEventListener('click', (e) => {
            e.preventDefault();
            quoteModal.classList.add('show');
            lucide.createIcons();
        });

        // Close quote modal on X button click
        btnCloseQuoteModal.addEventListener('click', () => {
            quoteModal.classList.remove('show');
        });

        // Close quote modal when clicking outside the modal box
        window.addEventListener('click', (e) => {
            if (e.target === quoteModal) {
                quoteModal.classList.remove('show');
            }});
    }