const IMAGES = [
  "img/H (1).jpg",
  "img/H (2).jpg",
  "img/H (3).jpg",
  "img/H (4).jpg",
  "img/H (5).jpg",
  "img/H (6).jpg",
  "img/H (7).jpg",
  "img/H (8).jpg",
  "img/H (9).jpg",
  "img/H (10).jpg",
  "img/H (11).jpg",
  "img/H (12).jpg"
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
