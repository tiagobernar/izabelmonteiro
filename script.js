// Carregar produtos do JSON e gerar a galeria
document.addEventListener("DOMContentLoaded", () => {
    const galeria = document.getElementById("galeria");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const closeBtn = document.querySelector(".close");
  
    // Buscar produtos.json
    fetch("produtos.json")
      .then(response => {
        if (!response.ok) throw new Error("Erro ao carregar produtos.json");
        return response.json();
      })
      .then(produtos => {
        produtos.forEach((p, index) => {
          const item = document.createElement("div");
          item.classList.add("item");
  
          item.innerHTML = `
            <img src="${p.imagem}" alt="${p.titulo}" data-index="${index}">
            <div class="info">
              <h2>${p.titulo}</h2>
              <p>${p.descricao}</p>
              <div class="preco">R$ ${p.preco}</div>
              <a href="${p.link}" target="_blank" class="btn-comprar">
                Comprar com Mercado Pago
              </a>
            </div>
          `;
  
          galeria.appendChild(item);
        });
  
        // Abrir lightbox ao clicar na imagem
        document.querySelectorAll(".item img").forEach(img => {
          img.addEventListener("click", () => {
            lightboxImg.src = img.src;
            lightbox.classList.add("active");
          });
        });
      })
      .catch(error => {
        console.error(error);
        galeria.innerHTML = "<p>Erro ao carregar os produtos.</p>";
      });
  
    // Fechar lightbox
    closeBtn.addEventListener("click", e => {
      e.preventDefault();
      lightbox.classList.remove("active");
    });
  });
  
// Seletores
const searchToggle = document.getElementById("search-toggle");
const searchBox = document.getElementById("search-box");
const searchInput = searchBox.querySelector("input");

// Alternar busca
searchToggle.addEventListener("click", (e) => {
  e.preventDefault();
  searchBox.classList.toggle("active");

  if (searchBox.classList.contains("active")) {
    searchInput.focus();
  }
});

// Fechar busca ao clicar fora
document.addEventListener("click", (e) => {
  if (
    !searchBox.contains(e.target) &&
    !searchToggle.contains(e.target)
  ) {
    searchBox.classList.remove("active");
  }
});

let slideIndex = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const slider = document.getElementById("slider");

let autoSlide = setInterval(nextSlide, 5000);

function showSlides(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    dots[i].classList.remove("active");
  });

  slides[index].classList.add("active");
  dots[index].classList.add("active");
}

function nextSlide() {
  slideIndex = (slideIndex + 1) % slides.length;
  showSlides(slideIndex);
}

function prevSlide() {
  slideIndex = (slideIndex - 1 + slides.length) % slides.length;
  showSlides(slideIndex);
}

document.querySelector(".prev").addEventListener("click", () => {
  prevSlide();
  resetAutoSlide();
});
document.querySelector(".next").addEventListener("click", () => {
  nextSlide();
  resetAutoSlide();
});

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    slideIndex = index;
    showSlides(slideIndex);
    resetAutoSlide();
  });
});

slider.addEventListener("mouseenter", () => clearInterval(autoSlide));
slider.addEventListener("mouseleave", () => {
  autoSlide = setInterval(nextSlide, 5000);
});

function resetAutoSlide() {
  clearInterval(autoSlide);
  autoSlide = setInterval(nextSlide, 5000);
}
