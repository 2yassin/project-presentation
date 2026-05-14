function calculateCost() {
    var hoursInput = document.getElementById("hours");
    var totalInput = document.getElementById("total");

    if (!hoursInput || !totalInput) return;

    var hours = parseFloat(hoursInput.value);
    if (isNaN(hours) || hours < 0) {
        hours = 0;
        hoursInput.value = 0;
    }
    var cost = hours * 5;
    totalInput.value = cost + " دولار";
}

function validateName() {
    var name = document.getElementById("custName");
    if (!name) return true;
    if (name.value.trim() === "") {
        alert("الرجاء إدخال الاسم");
        name.focus();
        return false;
    }
    return true;
}

function validatePhone() {
    var phone = document.getElementById("phone");
    if (!phone) return true;
    if (phone.value && !/^\d{3}-\d{3}-\d{4}$/.test(phone.value)) {
        alert("رقم الهاتف غير صحيح. الصيغة: 079-123-4567");
        phone.focus();
        return false;
    }
    return true;
}

function validateEmail() {
    var email = document.getElementById("email");
    if (!email) return true;
    if (!/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.value)) {
        alert("البريد الإلكتروني غير صحيح");
        email.focus();
        return false;
    }
    return true;
}

function validateMessage() {
    var msg = document.getElementById("message");
    if (!msg) return true;
    if (msg.value.trim() === "") {
        alert("الرجاء إدخال رسالتك");
        msg.focus();
        return false;
    }
    return true;
}

// تهيئة الحاسبة
var hoursField = document.getElementById("hours");
if (hoursField) {
    hoursField.addEventListener('input', calculateCost);
    calculateCost();
}

// معالجة نموذج الاتصال
var contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.onsubmit = function (e) {
        if (validateName() && validatePhone() && validateEmail() && validateMessage()) {
            alert("تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.");
            return true;
        }
        e.preventDefault();
        return false;
    };
}

// تغيير لون الناف بار عند التمرير (للموضوع الفاتح)
window.addEventListener('scroll', function () {
    var navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
        }
    }
});

// تأثير الظهور عند التمرير (reveal)
var revealElements = document.querySelectorAll('.skill-card, .project-card, .testimonial-card, .counter-card');
function checkReveal() {
    revealElements.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
}
revealElements.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
});
window.addEventListener('scroll', checkReveal);
window.addEventListener('load', checkReveal);

// تفعيل الرابط النشط في شريط التنقل
var sections = document.querySelectorAll('section[id]');
var navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', function () {
    var current = '';
    sections.forEach(function (section) {
        var sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + section.offsetHeight) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(function (link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// إغلاق القائمة الجانبية عند النقر على رابط
var sideLinks = document.querySelectorAll('.side-menu a');
var checkbox = document.getElementById('menu-checkbox');
if (sideLinks.length && checkbox) {
    sideLinks.forEach(function (link) {
        link.onclick = function () {
            checkbox.checked = false;
        };
    });
}