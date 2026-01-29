document.addEventListener('DOMContentLoaded', () => {

    // Loader
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('loader-hidden');
        loader.addEventListener('transitionend', () => {
            if (loader.parentNode) loader.remove();
        });
    }, 1500);

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });
    }

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });

    // Menu Tabs Filtering
    const tabBtns = document.querySelectorAll('.tab-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            menuItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'flex';
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Countdown Timer
    function updateCountdown() {
        const now = new Date();
        const target = new Date(now);
        target.setHours(23, 59, 59, 999);

        const diff = target - now;
        if (diff <= 0) return;

        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        const elH = document.getElementById('hours');
        if (elH) elH.innerText = h < 10 ? '0' + h : h;
        const elM = document.getElementById('minutes');
        if (elM) elM.innerText = m < 10 ? '0' + m : m;
        const elS = document.getElementById('seconds');
        if (elS) elS.innerText = s < 10 ? '0' + s : s;
    }
    setInterval(updateCountdown, 1000);
    updateCountdown();

    // Scroll Animations
    const animatedElements = document.querySelectorAll('.section-title, .burger-card, .menu-item, .review-card, .about-text, .contact-container, .feature-item');

    // Initial State
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    });

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                scrollObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => scrollObserver.observe(el));

    // Reviews Auto Scroll
    const reviewsContainer = document.querySelector('.reviews-carousel');
    if (reviewsContainer) {
        let scrollAmount = 0;
        const cardWidth = 320; // Approx width + gap
        setInterval(() => {
            if (reviewsContainer.scrollLeft + reviewsContainer.clientWidth >= reviewsContainer.scrollWidth) {
                reviewsContainer.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                reviewsContainer.scrollBy({ left: cardWidth, behavior: 'smooth' });
            }
        }, 4000);
    }

    // Interactive Button Ripple
    const buttons = document.querySelectorAll('.btn, .btn-primary, .tab-btn, .btn-add, .btn-icon');
    buttons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            let x = e.clientX - e.target.getBoundingClientRect().left;
            let y = e.clientY - e.target.getBoundingClientRect().top;

            let ripples = document.createElement('span');
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            this.appendChild(ripples);

            setTimeout(() => {
                ripples.remove();
            }, 600);
        });
    });

    // Hero Canvas Sequence
    const canvas = document.getElementById('hero-canvas');
    if (canvas) {
        const context = canvas.getContext('2d');
        const frameCount = 50;
        const currentFrame = index => `assets/hero-sequence/frame_${index.toString().padStart(3, '0')}.jpg`;
        const images = [];
        let imagesLoaded = 0;

        // Preload images
        for (let i = 0; i < frameCount; i++) {
            const img = new Image();
            img.src = currentFrame(i);
            img.onload = () => {
                imagesLoaded++;
                if (imagesLoaded === 1) {
                    canvas.width = img.naturalWidth;
                    canvas.height = img.naturalHeight;
                    context.drawImage(img, 0, 0);
                }
                if (imagesLoaded === frameCount) {
                    setupScrollAnimation();
                    window.dispatchEvent(new Event('resize'));
                }
            };
            images.push(img);
        }

        // Object-fit: cover implementation for Canvas
        const drawImageCover = (ctx, img, x, y, w, h) => {
            const imgRatio = img.naturalWidth / img.naturalHeight;
            const canvasRatio = w / h;
            let drawWidth, drawHeight, offsetX, offsetY;

            if (imgRatio > canvasRatio) {
                // Image is wider than canvas -> crop sides
                drawHeight = h;
                drawWidth = h * imgRatio;
                offsetX = (w - drawWidth) / 2;
                offsetY = 0;
            } else {
                // Image is taller -> crop top/bottom
                drawWidth = w;
                drawHeight = w / imgRatio;
                offsetX = 0;
                offsetY = (h - drawHeight) / 2;
            }

            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        };

        const renderFrame = (index) => {
            if (images[index]) {
                const w = canvas.width;
                const h = canvas.height;
                drawImageCover(context, images[index], 0, 0, w, h);
            }
        };

        function setupScrollAnimation() {
            const heroSection = document.querySelector('.hero');
            const heroSticky = document.querySelector('.hero-sticky');

            // Resize Canvas to Full Screen (sticky container size)
            function resizeCanvas() {
                canvas.width = heroSticky.clientWidth;
                canvas.height = heroSticky.clientHeight;

                // Force render
                triggerScrollLogic();
            }
            window.addEventListener('resize', resizeCanvas);
            resizeCanvas(); // Initial call

            // Calculated scroll logic
            function triggerScrollLogic() {
                const scrollTop = window.scrollY;
                const heroTop = heroSection.offsetTop;
                const heroHeight = heroSection.clientHeight;
                const viewportHeight = window.innerHeight;

                // The animation happens while the user scrolls through the 'extra' height of the hero
                // The pinned content stays for (HeroHeight - ViewportHeight)
                const scrollableDistance = heroHeight - viewportHeight;

                if (scrollableDistance <= 0) return;

                // How far have we scrolled past the start?
                const scrolledIntoHero = scrollTop - heroTop;

                // Progress: 0 to 1
                const progress = Math.min(1, Math.max(0, scrolledIntoHero / scrollableDistance));

                const frameIndex = Math.floor(progress * (frameCount - 1));
                renderFrame(frameIndex);
            }

            let ticking = false;
            window.addEventListener('scroll', () => {
                if (!ticking) {
                    window.requestAnimationFrame(() => {
                        triggerScrollLogic();
                        ticking = false;
                    });
                    ticking = true;
                }
            });
        }
    }
});
