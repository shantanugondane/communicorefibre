export const getMenuStyles = (menuOpened) => {
  if (document.documentElement.clientWidth <= 768) {
    return { 
      transform: menuOpened ? "translateX(0)" : "translateX(100%)",
      opacity: menuOpened ? 1 : 0,
      visibility: menuOpened ? "visible" : "hidden"
    };
  }
  return {};
};

export const sliderSettings = {
  slidesPerView: 1,
  spaceBetween: 50,
  breakpoints: {
    480: {
      slidesPerView: 1,
    },
    600: {
      slidesPerView: 2
    },
    750: {
      slidesPerView: 3
    },
    1100: {
      slidesPerView: 4,
    },
  },

};
