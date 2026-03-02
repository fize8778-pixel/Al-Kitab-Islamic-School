document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show');
            const icon = menuToggle.querySelector('i') || menuToggle;
            if (navMenu.classList.contains('show')) {
                icon.innerHTML = '&#10005;'; // X icon
            } else {
                icon.innerHTML = '&#9776;'; // Hamburger icon
            }
        });
    }

    // Form Submission Handling
    const registrationForm = document.getElementById('registrationForm');
    const formMessage = document.getElementById('formMessage');

    if (registrationForm) {
        registrationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a static site, we just show a confirmation message
            // Wait for a small delay to simulate network request
            const submitBtn = registrationForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'براہ کرم انتظار کریں...';
            submitBtn.disabled = true;

            setTimeout(() => {
                registrationForm.style.display = 'none';
                formMessage.style.display = 'block';
                formMessage.innerHTML = `
                    <div style="text-align: center; padding: 30px; background: #e8f5e9; border: 1px solid #4caf50; border-radius: 8px; color: #2e7d32;">
                        <h3>الحمدللہ!</h3>
                        <p>آپ کی رجسٹریشن کی درخواست کامیابی کے ساتھ موصول ہو گئی ہے۔ ہم جلد ہی آپ سے رابطہ کریں گے۔</p>
                    </div>
                `;
                registrationForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    const contactMessage = document.getElementById('contactMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'براہ کرم انتظار کریں...';
            submitBtn.disabled = true;

            setTimeout(() => {
                contactForm.style.display = 'none';
                contactMessage.style.display = 'block';
                contactMessage.innerHTML = `
                    <div style="text-align: center; padding: 30px; background: #e8f5e9; border: 1px solid #4caf50; border-radius: 8px; color: #2e7d32;">
                        <h3>شکریہ!</h3>
                        <p>آپ کا پیغام ہمیں موصول ہو گیا ہے۔</p>
                    </div>
                `;
                contactForm.reset();
            }, 1000);
        });
    }

    // Scroll Animation
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    
    const checkScroll = () => {
        const triggerBottom = window.innerHeight * 0.8;
        
        animateElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < triggerBottom) {
                element.classList.add('animate');
            }
        });
    };
    
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Check once on load
});
