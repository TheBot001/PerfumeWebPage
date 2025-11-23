/* HEADER ESCONDE AO DESCER E MOSTRA AO SUBIR */
let lastScroll = 0;
const header = document.querySelector("header");
const trigger = window.innerHeight * 0.15; // 15vh

window.addEventListener("scroll", () => {
    const current = window.scrollY;

    // Só ativa o comportamento depois de 15vh
    if (current < trigger) {
        header.classList.remove("hide");
        return;
    }

    if (current > lastScroll) {
        header.classList.add("hide");     // descendo → esconde
    } else {
        header.classList.remove("hide");  // subindo → mostra
    }

    lastScroll = current;
});

/* SLIDER */
const slider = document.getElementById("slider");
const slides = document.querySelectorAll(".slide");
let index = 0;

function updateSlider() {
    slider.style.transform = `translateX(-${index * 100}%)`;
}

document.querySelector(".arrow.left").addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    updateSlider();
});

document.querySelector(".arrow.right").addEventListener("click", () => {
    index = (index + 1) % slides.length;
    updateSlider();
});

const btn = document.getElementById('btn-menu');
const menu = document.getElementById('menu');
const links = menu.querySelectorAll('a');

btn.addEventListener('click', () => {
  menu.classList.toggle('open');
  btn.classList.toggle('active');
});

links.forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('open');
    btn.classList.remove('active');
  });
});
