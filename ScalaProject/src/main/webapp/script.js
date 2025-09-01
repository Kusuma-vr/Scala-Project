// Open & close panel
const openPanel = document.getElementById("openPanel");
const closePanel = document.getElementById("closePanel");
const mobilePanel = document.getElementById("mobilePanel");

openPanel.addEventListener("click", () => {
  mobilePanel.classList.add("active");
});

closePanel.addEventListener("click", () => {
  mobilePanel.classList.remove("active");
});

// Toggle submenu
document.querySelectorAll(".nav-item > a").forEach(link => {
  link.addEventListener("click", (e) => {
    const parent = link.parentElement;
    if (parent.classList.contains("nav-item")) {
      e.preventDefault(); // stop navigation
      parent.classList.toggle("open");
    }
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-menu");

  toggle.addEventListener("click", () => {
    menu.classList.toggle("show");
  });
});

function initIndustrySlideshow() {
  if (window.innerWidth <= 768) {   // only run on small screens
    let index = 0;
    const slides = document.getElementsByClassName("industry-slide");
    const dots = document.getElementsByClassName("dot");

    function showSlides() {
      for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
        dots[i].classList.remove("active");
      }
      index++;
      if (index > slides.length) { index = 1 }
      slides[index-1].style.display = "block";  
      dots[index-1].classList.add("active");
      setTimeout(showSlides, 4000); // change every 4 sec
    }
    showSlides();
  }
}
window.onload = initIndustrySlideshow;


let featuredIndex = 0;

function showFeaturedSlide(n) {
  const slides = document.querySelectorAll(".featured-slide");
  const dots = document.querySelectorAll(".featured-dots .dot");

  if (n >= slides.length) { featuredIndex = 0; }
  if (n < 0) { featuredIndex = slides.length - 1; }

  slides.forEach(slide => slide.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));

  slides[featuredIndex].classList.add("active");
  dots[featuredIndex].classList.add("active");
}

function currentSlideFeatured(n) {
  featuredIndex = n - 1;
  showFeaturedSlide(featuredIndex);
}

document.addEventListener("DOMContentLoaded", () => {
  if (window.innerWidth <= 768) {
    showFeaturedSlide(featuredIndex);

    // Autoplay (optional)
    setInterval(() => {
      featuredIndex++;
      showFeaturedSlide(featuredIndex);
    }, 4000);
  }
});
document.querySelectorAll(".mobile-nav .nav-link").forEach(button => {
  button.addEventListener("click", () => {
    const item = button.parentElement;
    const submenu = item.querySelector(".submenu");

    if (item.classList.contains("open")) {
      submenu.style.maxHeight = null;
      item.classList.remove("open");
    } else {
      // close other open menus
      document.querySelectorAll(".mobile-nav .nav-item.open").forEach(openItem => {
        openItem.classList.remove("open");
        openItem.querySelector(".submenu").style.maxHeight = null;
      });

      // open clicked one
      item.classList.add("open");
      submenu.style.maxHeight = submenu.scrollHeight + "px";
    }
  });
});

document.querySelectorAll('.mobile-nav .arrow').forEach(arrow => {
  arrow.addEventListener('click', e => {
    e.preventDefault();
    let parent = arrow.closest('.nav-item');
    parent.classList.toggle('open'); // ✅ toggles open/close
  });
});

