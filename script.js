// ===== شريط التنقل - التمرير =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const scrollTopBtn = document.getElementById('scrollTopBtn');

// تبديل القائمة في الجوال
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// إغلاق القائمة عند النقر على رابط
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    });
});

// تأثير التمرير على شريط التنقل
window.addEventListener('scroll', () => {
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    // زر العودة للأعلى
    if (scrollTopBtn) {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }

    // تحديث الرابط النشط - فقط في الصفحة الرئيسية
    if (document.querySelector('.hero-section')) {
        updateActiveLink();
    }
});

// العودة للأعلى
if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// تحديث الرابط النشط حسب الموقع - للصفحة الرئيسية فقط
function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 150;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach(link => {
                // لا تغير حالة الروابط التي تشير لصفحات أخرى
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    link.classList.remove('active');
                    if (href === '#' + id) {
                        link.classList.add('active');
                    }
                }
            });
        }
    });
}

// ===== تأثيرات الحركة عند التمرير =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// مراقبة جميع العناصر المتحركة
document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// ===== تأثير الكتابة للعنوان الرئيسي =====
document.addEventListener('DOMContentLoaded', () => {
    // تفعيل الحركة الأولى بعد التحميل
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            heroTitle.classList.add('visible');
        }
        // تفعيل عنوان صفحة أعمالنا
        const worksTitle = document.querySelector('.works-hero-title');
        if (worksTitle) {
            worksTitle.classList.add('visible');
        }
    }, 300);
});