document.addEventListener('DOMContentLoaded', () => {
    const loginTrigger = document.getElementById('login-trigger');
    const popupLogin = document.getElementById('popup-login');
    const popupCloseBtn = document.getElementById('popup-close-btn');

    if (loginTrigger && popupLogin) {
        loginTrigger.addEventListener('click', () => {
            popupLogin.classList.add('active');
        });

        const closePopup = () => {
            popupLogin.classList.remove('active');
        };

        if (popupCloseBtn) {
            popupCloseBtn.addEventListener('click', closePopup);
        }

        popupLogin.addEventListener('click', (e) => {
            if (e.target === popupLogin) {
                closePopup();
            }
        });
    }
});
