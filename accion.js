window.addEventListener("scroll", function(){
    const nav = document.querySelector(".navbar");
    nav.classList.toggle("scrolled", window.scrollY > 50);
});

const slides = document.querySelectorAll('.slide-item');
let current = 2;

function actualizarCarrusel(){

    slides.forEach(slide=>{
        slide.classList.remove('left','active','right');
    });

    let prev = (current - 1 + slides.length) % slides.length;
    let next = (current + 1) % slides.length;

    slides[prev].classList.add('left');
    slides[current].classList.add('active');
    slides[next].classList.add('right');
}

function moverSlide(dir){
    current = (current + dir + slides.length) % slides.length;
    actualizarCarrusel();
}

actualizarCarrusel();