const IMAGES = [
  "img/h12.jpg",
  "img/h1.jpg",
  "img/h2.jpg",
  "img/h3.jpg",
  "img/h4.jpg",
  "img/h5.jpg",
  "img/h6.jpg",
  "img/h7.jpg",
  "img/h8.jpg",
  "img/h9.jpg"
];

const galleryGrid = document.getElementById("galleryGrid");
const lightbox = document.getElementById("lightbox");
const lbImage = document.getElementById("lbImage");
let activeIndex = 0;

galleryGrid.innerHTML = IMAGES.map(
  (src, idx) => `
    <div class="art-card" data-idx="${idx}">
      <img src="${src}" alt="" loading="lazy" />
    </div>
  `
).join("");

document.querySelectorAll(".art-card").forEach((card) => {
  card.addEventListener("click", () => {
    activeIndex = Number(card.dataset.idx);
    lbImage.src = IMAGES[activeIndex];
    lightbox.classList.add("open");
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
}

function stepLightbox(dir) {
  activeIndex = (activeIndex + dir + IMAGES.length) % IMAGES.length;
  lbImage.src = IMAGES[activeIndex];
}

document.getElementById("lbClose").addEventListener("click", closeLightbox);
document.getElementById("lbPrev").addEventListener("click", () => stepLightbox(-1));
document.getElementById("lbNext").addEventListener("click", () => stepLightbox(1));

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});
