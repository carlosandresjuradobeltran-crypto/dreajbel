/* Swiper slider */
let newSwiper = new Swiper(".new-swiper", {
  centeredSlides: true,
  slidesPerView: "auto",
  loop: true, // ✅ corregido: valor booleano
  spaceBetween: 16,
});

/* Fondo dinámico en el header */
function scrollHeader() {
  const header = document.getElementById("header");
  if (window.scrollY >= 50) {
    header.classList.add("scroll-header");
  } else {
    header.classList.remove("scroll-header");
  }
}
window.addEventListener("scroll", scrollHeader);

/* Activar enlaces según sección visible */
const sections = document.querySelectorAll("section[id]");

function scrollActive() {
  const scrollY = window.pageYOffset;
  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 58;
    const sectionId = current.getAttribute("id");

    const link = document.querySelector(`.navM a[href*="${sectionId}"]`);
    if (!link) return;

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      link.classList.add("active-link");
    } else {
      link.classList.remove("active-link");
    }
  });
}
window.addEventListener("scroll", scrollActive);

/* Mostrar botón scroll-up */
function scrollUp() {
  const scrollUp = document.getElementById("scroll-up");
  if (window.scrollY >= 460) {
    scrollUp.classList.add("show-scroll");
  } else {
    scrollUp.classList.remove("show-scroll");
  }
}
window.addEventListener("scroll", scrollUp);

/* Animaciones con ScrollReveal */
const sr = ScrollReveal({
  origin: "top",
  distance: "60px",
  duration: 2500,
  delay: 300,
});

sr.reveal(`.home-swiper, .new-swiper, .newslc`);
sr.reveal(`.categorydata, .footercontent`, { interval: 100 });
sr.reveal(`.aboutdata, .discountimg`, { origin: "left" });
sr.reveal(`.aboutimg, .discountdata`, { origin: "right" }); // ✅ variación visual
document.addEventListener("DOMContentLoaded", () => {
  const openDialog = document.getElementById("openDialog");
  const dialogOverlay = document.getElementById("dialogOverlay");
  const cancelBtn = document.getElementById("cancelBtn");
  const submitBtn = document.getElementById("submitBtn");
  const titleInput = document.getElementById("titleInput");
  const messageInput = document.getElementById("messageInput");

  openDialog.addEventListener("click", () => {
    dialogOverlay.style.display = "flex";
  });

  cancelBtn.addEventListener("click", () => {
    dialogOverlay.style.display = "none";
    titleInput.value = "";
    messageInput.value = "";
  });

  submitBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const message = messageInput.value.trim();

    if (!title || !message) {
      alert("Por favor completa ambos campos.");
      return;
    }

    console.log("Título:", title);
    console.log("Mensaje:", message);

    dialogOverlay.style.display = "none";
    titleInput.value = "";
    messageInput.value = "";
  });
});