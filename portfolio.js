
function typeWriter(element, text, speed = 80) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {

            const cursor = document.createElement('span');
            cursor.textContent = '|';
            cursor.style.animation = 'blink 0.8s infinite';
            element.appendChild(cursor);
        }
    }

    type();
}


const style = document.createElement('style');
style.textContent = `
    @keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }
`;
document.head.appendChild(style);


const typedText = document.getElementById('typed-text');
if (typedText) {

    setTimeout(() => {
        typeWriter(typedText, 'Matheus Filipe Alves Duarte', 80);
    }, 300);
}


const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
});


const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        navMenu.classList.remove('active');
    });
});


document.addEventListener('scroll', () => {
    const progressBar = document.getElementById('progress-bar');
    if (progressBar) {
        const totalHeight = document.body.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        progressBar.style.width = progress + '%';
    }
});



const scrollTopButton = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
    if (scrollTopButton) {
        if (window.scrollY > 300) {
            scrollTopButton.style.display = 'flex';
        } else {
            scrollTopButton.style.display = 'none';
        }
    }
});

if (scrollTopButton) {
    scrollTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


const scrollReveal = () => {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    revealElements.forEach(el => {

        const elementTop = el.getBoundingClientRect().top;

        const revealPoint = 150;

        if (elementTop < window.innerHeight - revealPoint) {
            el.classList.add('visible');
        } else {


        }
    });
};

window.addEventListener('scroll', scrollReveal);
window.addEventListener('load', scrollReveal);


const scrollRevealStyle = document.createElement('style');
scrollRevealStyle.textContent = `
    .scroll-reveal {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    .scroll-reveal.visible {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(scrollRevealStyle);


const skillsSection = document.getElementById('habilidades');
let skillsAnimated = false;

const animateSkills = () => {
    if (skillsAnimated || !skillsSection) return;

    const sectionTop = skillsSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;


    if (sectionTop < windowHeight - 150) {
        const skillItems = document.querySelectorAll('.skill-item');
        skillItems.forEach((item, index) => {

            item.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`;
        });
        skillsAnimated = true;
    }
};


const fadeInUpStyle = document.createElement('style');
fadeInUpStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(fadeInUpStyle);

window.addEventListener('scroll', animateSkills);
window.addEventListener('load', animateSkills);


const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.03) translateY(-5px)';
        this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.5)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1) translateY(0)';
        this.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
    });
});


const contactForm = document.getElementById('contact-form');
const toast = document.getElementById('toast');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();





        setTimeout(() => {

            showToast('Mensagem enviada com sucesso!', 'success');
            contactForm.reset();
        }, 500);



    });
}


function showToast(message, type = 'info') {
    if (!toast) return;


    toast.textContent = message;
    toast.className = 'toast show';

    if (type === 'success') {

        toast.style.backgroundColor = 'var(--secondary)';
        toast.style.color = 'var(--text)';
    } else if (type === 'error') {
        toast.style.backgroundColor = '#d4183d';
        toast.style.color = '#ffffff';
    } else {
        toast.style.backgroundColor = 'var(--muted)';
        toast.style.color = 'var(--bg)';
    }


    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}


console.log('%c👋 Olá! Bem-vindo ao meu portfólio!', 'color: #15a2c9; font-size: 20px; font-weight: bold;');
console.log('%cSe você está vendo isso, provavelmente é um desenvolvedor também! 😊', 'color: #aeaeae; font-size: 14px;');
console.log('%cVamos conversar? Entre em contato!', 'color: #15a2c9; font-size: 14px;');


if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {

    document.documentElement.style.scrollBehavior = 'auto';
}



const toggleButton = document.getElementById('dark-mode-toggle');
const body = document.body;


const sunIcon = `
    <svg xmlns="http:
        <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
    </svg>
`;

const moonIcon = `
    <svg xmlns="http:
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
    </svg>
`;

function setMode(isDark) {
    if (isDark) {
        body.classList.add('dark');
        toggleButton.innerHTML = moonIcon;
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.remove('dark');
        toggleButton.innerHTML = sunIcon;
        localStorage.setItem('theme', 'light');
    }
}


const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    setMode(true);
} else if (savedTheme === 'light') {
    setMode(false);
} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {

    setMode(true);
} else {

    setMode(false);
}


toggleButton.addEventListener('click', () => {
    const isDark = body.classList.contains('dark');
    setMode(!isDark);
});