const ARTWORKS = [
  {
    src: "img/h12.jpg",
    title: "Sankat Mochan — Crimson Edition",
    category: "shakti",
    tag: "Shakti & Cosmos",
    desc: "Bold crimson typography and timeless devotion."
  },
  {
    src: "img/h1.jpg",
    title: "Ram Naam Aura",
    category: "bhakti",
    tag: "Bhakti & Ram Naam",
    desc: "Immersed in the sacred chanting of Shri Ram's name."
  },
  {
    src: "img/h2.jpg",
    title: "Cosmic Dhyana",
    category: "dhyana",
    tag: "Dhyana (Meditation)",
    desc: "Deep meditative stillness under the night sky."
  },
  {
    src: "img/h3.jpg",
    title: "Sita Ram Sankirtan",
    category: "bhakti",
    tag: "Bhakti & Ram Naam",
    desc: "Arms raised in pure ecstatic devotion to Sita Ram."
  },
  {
    src: "img/h4.jpg",
    title: "Agni & Bhakti",
    category: "shakti",
    tag: "Shakti & Cosmos",
    desc: "Radiating sacred golden fire and unwavering faith."
  },
  {
    src: "img/h5.jpg",
    title: "Vajra Gada & Namaste",
    category: "bhakti",
    tag: "Bhakti & Ram Naam",
    desc: "Humble prayer paired with unmatched strength."
  },
  {
    src: "img/h6.jpg",
    title: "Surya Leap",
    category: "shakti",
    tag: "Shakti & Cosmos",
    desc: "Soaring across the heavens toward the rising sun."
  },
  {
    src: "img/h7.jpg",
    title: "The Guiding Light",
    category: "dhyana",
    tag: "Dhyana (Meditation)",
    desc: "Walking beside the devotee as eternal protector."
  },
  {
    src: "img/h8.jpg",
    title: "Hanuman Chalisa Verse",
    category: "dhyana",
    tag: "Dhyana (Meditation)",
    desc: "Sab Sukh Lahai Tumhari Sarna — peace in surrender."
  },
  {
    src: "img/h9.jpg",
    title: "Serene Crimson Portrait",
    category: "shakti",
    tag: "Shakti & Cosmos",
    desc: "Close-up study of calm power and sacred tilak."
  }
];

const galleryGrid = document.getElementById("galleryGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const lightbox = document.getElementById("lightbox");
const lbImage = document.getElementById("lbImage");
const lbTitle = document.getElementById("lbTitle");
const lbDesc = document.getElementById("lbDesc");
const lbDownload = document.getElementById("lbDownload");

let currentFiltered = [...ARTWORKS];
let activeIndex = 0;

function renderGallery(filter = "all") {
  currentFiltered = filter === "all"
    ? [...ARTWORKS]
    : ARTWORKS.filter((item) => item.category === filter);

  galleryGrid.innerHTML = currentFiltered
    .map(
      (art, idx) => `
      <article class="art-card" data-idx="${idx}" tabindex="0" role="button" aria-label="Open ${art.title}">
        <img src="${art.src}" alt="${art.title}" loading="lazy" />
        <div class="art-overlay">
          <span class="art-tag">${art.tag}</span>
          <h3>${art.title}</h3>
        </div>
      </article>
    `
    )
    .join("");

  document.querySelectorAll(".art-card").forEach((card) => {
    card.addEventListener("click", () => openLightbox(Number(card.dataset.idx)));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(Number(card.dataset.idx));
      }
    });
  });
}

function openLightbox(index) {
  activeIndex = index;
  updateLightbox();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function updateLightbox() {
  const art = currentFiltered[activeIndex];
  if (!art) return;
  lbImage.src = art.src;
  lbImage.alt = art.title;
  lbTitle.textContent = art.title;
  lbDesc.textContent = art.desc;
  lbDownload.href = art.src;
}

function stepLightbox(direction) {
  activeIndex = (activeIndex + direction + currentFiltered.length) % currentFiltered.length;
  updateLightbox();
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderGallery(btn.dataset.filter);
  });
});

document.getElementById("openFeaturedBtn").addEventListener("click", () => {
  renderGallery("all");
  filterBtns.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
  openLightbox(0);
});

document.querySelector(".hero-card").addEventListener("click", () => openLightbox(0));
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

renderGallery("all");
