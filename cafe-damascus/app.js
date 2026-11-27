document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle (Simple)
    const mobileBtn = document.getElementById('mobile-menu-btn');
    mobileBtn.addEventListener('click', () => {
        alert('يمكن إضافة قائمة الجوال الكاملة هنا. تم تفعيل أزرار التنقل الرئيسية حالياً.');
    });

    // Reservation Logic
    const reservationForm = document.getElementById('reservation-form');
    const successMsg = document.getElementById('form-success');

    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get values
        const reservationData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value,
            guests: document.getElementById('guests').value,
            timestamp: new Date().toISOString()
        };

        // Basic Validation
        if (!reservationData.name || !reservationData.phone) {
            alert('يرجى ملء جميع الحقول المطلوبة');
            return;
        }

        // Save to LocalStorage (Simulating a database)
        let existingReservations = JSON.parse(localStorage.getItem('cafe_reservations') || '[]');
        existingReservations.push(reservationData);
        localStorage.setItem('cafe_reservations', JSON.stringify(existingReservations));

        // UI Feedback
        reservationForm.style.display = 'none';
        successMsg.classList.remove('hidden');

        // Reset form after 5 seconds to allow another booking
        setTimeout(() => {
            reservationForm.reset();
            reservationForm.style.display = 'block';
            successMsg.classList.add('hidden');
        }, 8000);

        console.log('Reservation Saved:', reservationData);
    });

    // Simple Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-up');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
});
