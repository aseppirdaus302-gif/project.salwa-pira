// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Animation on scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.fade-in, .fade-up');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100 && elementBottom > 0) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// Gallery Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Form Validation with Email Redirect
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
    const formMessage = document.getElementById('formMessage');
    
    // Validation functions
    const validateName = (name) => {
        return name.length >= 3;
    };
    
    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };
    
    const validatePhone = (phone) => {
        const re = /^[0-9]{10,13}$/;
        return re.test(phone.replace(/\s/g, ''));
    };
    
    const validateService = (service) => {
        return service !== '';
    };
    
    const validateDate = (date) => {
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return selectedDate >= today;
    };
    
    // Show error
    const showError = (input, message) => {
        const formGroup = input.parentElement;
        const errorMessage = formGroup.querySelector('.error-message');
        formGroup.classList.add('error');
        formGroup.classList.remove('success');
        errorMessage.textContent = message;
    };
    
    // Show success
    const showSuccess = (input) => {
        const formGroup = input.parentElement;
        const errorMessage = formGroup.querySelector('.error-message');
        formGroup.classList.remove('error');
        formGroup.classList.add('success');
        errorMessage.textContent = '';
    };
    
    // Validate individual field
    const validateField = (input) => {
        const value = input.value.trim();
        const id = input.id;
        
        switch(id) {
            case 'name':
                if (!validateName(value)) {
                    showError(input, 'Nama minimal 3 karakter');
                    return false;
                } else {
                    showSuccess(input);
                    return true;
                }
                
            case 'email':
                if (!validateEmail(value)) {
                    showError(input, 'Email tidak valid');
                    return false;
                } else {
                    showSuccess(input);
                    return true;
                }
                
            case 'phone':
                if (!validatePhone(value)) {
                    showError(input, 'Nomor telepon harus 10-13 digit');
                    return false;
                } else {
                    showSuccess(input);
                    return true;
                }
                
            case 'service':
                if (!validateService(value)) {
                    showError(input, 'Pilih layanan');
                    return false;
                } else {
                    showSuccess(input);
                    return true;
                }
                
            case 'date':
                if (!validateDate(value)) {
                    showError(input, 'Pilih tanggal yang valid');
                    return false;
                } else {
                    showSuccess(input);
                    return true;
                }
                
            default:
                return true;
        }
    };
    
    // Add input event listeners
    const formInputs = bookingForm.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        if (input.id !== 'message') {
            input.addEventListener('blur', () => validateField(input));
        }
    });
    
    // Function to redirect to Gmail
    const redirectToGmail = (formData) => {
        // Email tujuan - GANTI DENGAN EMAIL ANDA
        const recipientEmail = "azzahrasalwa551@gmail.com"; // GANTI DENGAN EMAIL ANDA
        
        // Buat subject email
        const subject = `Booking Baru dari ${formData.name} - Glamour Salon`;
        
        // Buat body email dengan format yang rapi
        const body = `
Halo Tim Glamour Salon,

Ada booking baru dari website. Berikut detailnya:

====================================
DATA BOOKING
====================================

Nama Lengkap    : ${formData.name}
Email           : ${formData.email}
Nomor Telepon   : ${formData.phone}
Layanan         : ${getServiceName(formData.service)}
Tanggal Booking : ${formatDate(formData.date)}
Waktu Pengiriman: ${new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })}

====================================
PESAN / PERTANYAAN
====================================

${formData.message || 'Tidak ada pesan tambahan'}

====================================
Pesan ini dikirim otomatis dari website Glamour Salon.
        `;
        
        // Encode subject dan body untuk URL
        const encodedSubject = encodeURIComponent(subject);
        const encodedBody = encodeURIComponent(body);
        
        // Buat URL Gmail
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipientEmail}&su=${encodedSubject}&body=${encodedBody}`;
        
        // Buka Gmail di tab baru
        window.open(gmailUrl, '_blank');
    };
    
    // Helper function untuk mendapatkan nama layanan
    const getServiceName = (serviceValue) => {
        const services = {
            'haircut': 'Haircut',
            'color': 'Hair Color',
            'treatment': 'Hair Treatment',
            'makeup': 'Makeup',
            'nail': 'Nail Services'
        };
        return services[serviceValue] || serviceValue;
    };
    
    // Helper function untuk format tanggal
    const formatDate = (dateString) => {
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', options);
    };
    
    // Form submit
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        
        // Validate all fields
        formInputs.forEach(input => {
            if (input.id !== 'message' && !validateField(input)) {
                isValid = false;
            }
        });
        
        if (isValid) {
            // Kumpulkan data form
            const formData = {
                name: document.getElementById('name').value.trim(),
                email: document.getElementById('email').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                service: document.getElementById('service').value,
                date: document.getElementById('date').value,
                message: document.getElementById('message').value.trim()
            };
            
            const submitBtn = bookingForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Memproses...';
            submitBtn.disabled = true;
            
            // Tampilkan pesan sukses
            formMessage.className = 'form-message success';
            formMessage.textContent = 'Berhasil! Anda akan diarahkan ke Gmail untuk mengirim pesan.';
            
            // Redirect ke Gmail setelah 2 detik
            setTimeout(() => {
                redirectToGmail(formData);
                
                // Reset form
                bookingForm.reset();
                formInputs.forEach(input => {
                    const formGroup = input.parentElement;
                    if (formGroup) {
                        formGroup.classList.remove('success');
                    }
                });
                
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Update pesan
                formMessage.textContent = 'Pesan berhasil diproses! Silahkan kirim email di Gmail.';
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            }, 2000);
            
        } else {
            formMessage.className = 'form-message error';
            formMessage.textContent = 'Mohon lengkapi semua field dengan benar.';
            
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }
    });
}

// Set minimum date for date input
const dateInput = document.getElementById('date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
}

// Hero slider (if multiple slides)
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

if (slides.length > 1) {
    const nextSlide = () => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    };
    
    // Change slide every 5 seconds
    setInterval(nextSlide, 5000);
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add active class to current page in navigation
const currentLocation = location.href;
const menuItems = document.querySelectorAll('.nav-menu a');
menuItems.forEach(item => {
    if (item.href === currentLocation) {
        item.classList.add('active');
    }
});

// Lazy loading images
const images = document.querySelectorAll('img[data-src]');
const imageOptions = {
    threshold: 0,
    rootMargin: '0px 0px 50px 0px'
};

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
}, imageOptions);

images.forEach(img => imageObserver.observe(img));