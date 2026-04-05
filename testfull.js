new Swiper(".product-slider", {
  slidesPerView: "auto",    // 3 main cards + ~20% peek
  spaceBetween: 0,
  centeredSlides: true, // FIXED
  loop: true,
  speed: 600,
  loopedSlides: 1,   // IMPORTANT
  loopAdditionalSlides: 1,

  navigation: {
    nextEl: ".next",
    prevEl: ".prev"
  },

  breakpoints: {
    1024: {
      slidesPerView: 3.8
    }
  }
});
