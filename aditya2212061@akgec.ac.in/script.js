var currentSlide = 0;
var totalSlides = 4;
var autoPlayInterval;

function initSlider() {
    var dotsContainer = document.getElementById('sliderDots');
    for (var i = 0; i < totalSlides; i++) {
        var dot = document.createElement('button');
        dot.className = 'slider-dot';
        dot.onclick = (function (index) {
            return function () { goToSlide(index); };
        })(i);
        dotsContainer.appendChild(dot);
    }
    updateSlider();
    startAutoPlay();
}

function updateSlider() {
    var wrapper = document.getElementById('sliderWrapper');
    var windowWidth = window.innerWidth;
    var slideWidth;

    if (windowWidth <= 768) {
        slideWidth = 100;
    } else if (windowWidth <= 1200) {
        slideWidth = 50;
    } else {
        slideWidth = 33.333;
    }

    wrapper.style.transform = 'translateX(-' + (currentSlide * slideWidth) + '%)';

    var dots = document.querySelectorAll('.slider-dot');
    for (var i = 0; i < dots.length; i++) {
        dots[i].className = 'slider-dot';
    }
    if (dots[currentSlide]) {
        dots[currentSlide].className = 'slider-dot active';
    }
}


function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
    resetAutoPlay();
}

function previousSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
    resetAutoPlay();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
    resetAutoPlay();
}

function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 5000);
}

function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
}

function toggleMenu() {
    var nav = document.getElementById('mainNav');
    if (nav.className === 'active') {
        nav.className = '';
    } else {
        nav.className = 'active';
    }
}

function openModal() {
    document.getElementById('hireModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('hireModal').style.display = 'none';
}

window.onclick = function (event) {
    var modal = document.getElementById('hireModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
};

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' || event.key === 'Esc') {
        closeModal();
    }
});

var links = document.querySelectorAll('a[href^="#"]');
for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function (e) {
        e.preventDefault();
        var nav = document.getElementById('mainNav');
        nav.className = '';

        var targetId = this.getAttribute('href').substring(1);
        var target = document.getElementById(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
}

var navLinks = document.querySelectorAll('nav a');
window.addEventListener('scroll', function () {
    var current = '';
    var sections = document.querySelectorAll('section');
    for (var i = 0; i < sections.length; i++) {
        var section = sections[i];
        var sectionTop = section.offsetTop;
        var sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    }

    for (var j = 0; j < navLinks.length; j++) {
        var link = navLinks[j];
        link.className = '';
        if (link.getAttribute('href') === '#' + current) {
            link.className = 'active';
        }
    }
});

window.addEventListener('resize', updateSlider);

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSlider);
} else {
    initSlider();
} 
