const imageContainerEl = document.querySelector(".image-container");
const imagesEl = document.querySelectorAll("img");
const prevEl = document.getElementById("prev");
const nextEl = document.getElementById("next");


let currentImg = 1;
let timer;

updateImage();

function updateImage() {
    if (currentImg > imagesEl.length) {
        currentImg = 1;
    } else if (currentImg < 1) {
        currentImg = imagesEl.length;
    }

    imageContainerEl.style.transform = `translateX(-${(currentImg - 1) * 500}px)`;

    timer = setTimeout(() => {
        currentImg++;
        updateImage();
    }, 3000);
}

prevEl.addEventListener("click", () => {
    currentImg--;
    clearTimeout(timer);
    updateImage();
})

nextEl.addEventListener("click", () => {
    currentImg++;
    clearTimeout(timer);
    updateImage();
})