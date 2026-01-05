
    document.addEventListener('DOMContentLoaded', () => {
        // 1. Inisialisasi Ikon Lucide (Bawaan Anda)
        lucide.createIcons();

        // 2. Efek Typing (Mengetik) pada bagian Role
        const roleElement = document.querySelector('.role');
        const text = roleElement.textContent;
        roleElement.textContent = '';
        let i = 0;

        function typeWriter() {
            if (i < text.length) {
                roleElement.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        typeWriter();

        // 3. Navbar Scroll Effect (Bayangan muncul saat di-scroll)
        const navbar = document.querySelector('.navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
                navbar.style.padding = '1rem 10%'; // Navbar mengecil sedikit
            } else {
                navbar.style.background = 'transparent';
                navbar.style.boxShadow = 'none';
                navbar.style.padding = '2rem 10%';
            }
        });

        // 4. Reveal Animation (Muncul saat di-scroll)
        const revealElements = document.querySelectorAll('.service-card,.portfolio-card,.about-image,.about-text,.contact-item');
        
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    revealObserver.unobserve(entry.target); // Hanya animasi sekali
                }
            });
        }, observerOptions);

        revealElements.forEach(el => {
            // Setting awal agar elemen tersembunyi sebelum di-scroll
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.8s ease-out';
            revealObserver.observe(el);
        });
        
        // 5. Hover Effect Tambahan untuk Kartu (Logic JS)
        const cards = document.querySelectorAll('.service-card,.portfolio-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.borderColor = '#00bcd4';
            });
            card.addEventListener('mouseleave', () => {
                card.style.borderColor = '#e2e8f0';
            });
        });
    });

