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

    // Helper untuk Modal Pop Up Iklan 1, 2, 3
    const setupIklanPopup = (triggerId, modalId) => {
        const trigger = document.getElementById(triggerId);
        const modal = document.getElementById(modalId);
        if (!trigger || !modal) return;

        const closeBtn = modal.querySelector('.popup-close');

        trigger.addEventListener('click', () => {
            modal.classList.add('active');
            clearInterval(autoScrollInterval);
        });

        const closeModal = () => {
            modal.classList.remove('active');
            startAutoScroll();
        };

        if (closeBtn) {
            closeBtn.addEventListener('click', closeModal);
        }

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    };

    setupIklanPopup('iklan-1-trigger', 'popup-iklan-1');
    setupIklanPopup('iklan-2-trigger', 'popup-iklan-2');
    setupIklanPopup('iklan-3-trigger', 'popup-iklan-3');

    // Modal Pop Up Produk Interactivity
    const productTriggers = document.querySelectorAll('.product-trigger');
    const popupProduk = document.getElementById('popup-produk');
    const popupProdukClose = document.getElementById('popup-produk-close');
    const popupProdukImg = document.getElementById('popup-produk-img');
    const popupProdukTitle = document.getElementById('popup-produk-title');
    const popupProdukDesc = document.getElementById('popup-produk-desc');
    const popupProdukPrice = document.getElementById('popup-produk-price');
    const btnTambahKeranjang = document.getElementById('btn-tambah-keranjang');

    if (popupProduk && productTriggers.length > 0) {
        let currentProductData = {};

        productTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault(); // Mencegah navigasi default href="#"

                const title = trigger.getAttribute('data-title') || '';
                const price = trigger.getAttribute('data-price') || '';
                const img = trigger.getAttribute('data-img') || '';
                const desc = trigger.getAttribute('data-desc') || '';

                currentProductData = { title, price, img, desc };

                if (popupProdukTitle) popupProdukTitle.textContent = title;
                if (popupProdukPrice) popupProdukPrice.textContent = price;
                if (popupProdukDesc) popupProdukDesc.textContent = desc;
                if (popupProdukImg) {
                    popupProdukImg.src = img;
                    popupProdukImg.alt = title;
                }

                popupProduk.classList.add('active');
            });
        });

        const closeProductPopup = () => {
            popupProduk.classList.remove('active');
        };

        if (popupProdukClose) {
            popupProdukClose.addEventListener('click', closeProductPopup);
        }

        popupProduk.addEventListener('click', (e) => {
            if (e.target === popupProduk) {
                closeProductPopup();
            }
        });

        if (btnTambahKeranjang) {
            btnTambahKeranjang.addEventListener('click', () => {
                alert(`Produk "${currentProductData.title}" (${currentProductData.price}) berhasil ditambahkan ke keranjang!`);
                closeProductPopup();
            });
        }
    }
});
