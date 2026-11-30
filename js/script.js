document.addEventListener('DOMContentLoaded', () => {
    const iklanContainer = document.querySelector('.iklan');
    const dots = document.querySelectorAll('.iklan-dots .dot');
    if (!iklanContainer || dots.length === 0) return;

    const intervalTime = 5000;
    let autoScrollInterval;
    let currentIndex = 0;
    const totalItems = dots.length;
    let isAutoScrolling = false;

    function updateDots(index) {
        dots.forEach((dot, idx) => {
            if (idx === index) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function scrollToSlide(index) {
        isAutoScrolling = true;
        const slideWidth = iklanContainer.clientWidth;
        iklanContainer.scrollTo({
            left: slideWidth * index,
            behavior: 'smooth'
        });
        currentIndex = index;
        updateDots(currentIndex);

        setTimeout(() => {
            isAutoScrolling = false;
        }, 600);
    }

    function startAutoScroll() {
        clearInterval(autoScrollInterval);
        autoScrollInterval = setInterval(() => {
            currentIndex = (currentIndex + 1) % totalItems;
            scrollToSlide(currentIndex);
        }, intervalTime);
    }

    iklanContainer.addEventListener('scroll', () => {
        if (isAutoScrolling) return;

        const slideWidth = iklanContainer.clientWidth;
        if (slideWidth > 0) {
            const index = Math.round(iklanContainer.scrollLeft / slideWidth);
            if (index >= 0 && index < totalItems && index !== currentIndex) {
                currentIndex = index;
                updateDots(currentIndex);
            }
        }
    });

    iklanContainer.addEventListener('mouseenter', () => clearInterval(autoScrollInterval));
    iklanContainer.addEventListener('mouseleave', () => startAutoScroll());
    iklanContainer.addEventListener('touchstart', () => clearInterval(autoScrollInterval), { passive: true });
    iklanContainer.addEventListener('touchend', () => startAutoScroll());

    startAutoScroll();

    const iklan1Trigger = document.getElementById('iklan-1-trigger');
    const popupModal = document.getElementById('popup-iklan-1');
    const popupClose = document.querySelector('.popup-close');

    if (iklan1Trigger && popupModal) {
        iklan1Trigger.addEventListener('click', () => {
            popupModal.classList.add('active');
            clearInterval(autoScrollInterval);
        });

        const closeModal = () => {
            popupModal.classList.remove('active');
            startAutoScroll();
        };

        if (popupClose) {
            popupClose.addEventListener('click', closeModal);
        }

        popupModal.addEventListener('click', (e) => {
            if (e.target === popupModal) {
                closeModal();
            }
        });
    }
});
