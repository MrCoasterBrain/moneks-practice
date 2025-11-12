// Плавная прокрутка для навигации с смещением
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.navbar').offsetHeight;
            const extraOffset = 0;
            const targetPosition = target.offsetTop - headerHeight - extraOffset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Изменение навигации при скролле
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('navbar-scrolled');
    } else {
        navbar.classList.remove('navbar-scrolled');
    }
});

// Обработка форм
document.addEventListener('DOMContentLoaded', function() {
    // Форма контактов
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            
            if (!this.checkValidity()) {
                event.stopPropagation();
                this.classList.add('was-validated');
            } else {
                alert('Спасибо! Ваше сообщение отправлено.');
                this.reset();
                this.classList.remove('was-validated');
                
                // Убираем подсветку полей
                const fields = this.querySelectorAll('.form-control');
                fields.forEach(field => {
                    field.classList.remove('is-valid', 'is-invalid');
                });
            }
        }, false);
    }

    // Форма обратного звонка
    const callbackForm = document.getElementById('callbackForm');
    if (callbackForm) {
        callbackForm.addEventListener('submit', function (event) {
            event.preventDefault();
            
            if (!this.checkValidity()) {
                event.stopPropagation();
                this.classList.add('was-validated');
            } else {
                alert('Спасибо! Мы перезвоним вам в ближайшее время.');
                this.reset();
                this.classList.remove('was-validated');
                
                // Убираем подсветку полей
                const fields = this.querySelectorAll('.form-control');
                fields.forEach(field => {
                    field.classList.remove('is-valid', 'is-invalid');
                });
                
                // Закрываем модальное окно
                const modal = bootstrap.Modal.getInstance(document.getElementById('orderModal'));
                if (modal) {
                    modal.hide();
                }
            }
        }, false);
    }
});