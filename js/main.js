
  document.addEventListener('DOMContentLoaded', function () {
    new Splide('#image-carousel', {
      type   : 'loop',
      perPage: 5,
      autoplay: true,
        gap: '1rem',
        focus: 'center',
      interval: 3000,
      pauseOnHover: true,
        breakpoints: {
          992: { perPage: 4 }, // tablets
          768:  { perPage: 3}, // móviles
          320:  {
            perPage: 1,     // 📱 solo 1 slide visible
            padding: { left: '2rem', right: '2rem' }, // margen lateral
          },
        },
    }).mount();
  });

