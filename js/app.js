$( document ).ready(function() {
    $('.burger').click(function() {
      $('.top-line').toggleClass('mobile');
    })
});

const swiper = new Swiper('.swiper', {
  loop: true,
  // slidesPerView: 6,
  spaceBetween: 20,
  breakpoints: {
    
    0: {
        slidesPerView: 2,
        slidesPerColumn: 2,
        spaceBetween: 20
    }, 
    390: {
      slidesPerView: 2.5,
    },
    480: {
        slidesPerView: 3,
        spaceBetween: 20
    },
    620: {
        slidesPerView: 3.5,
        spaceBetween: 20
    },  
    725: {
        slidesPerView: 4,
        spaceBetween: 20
    }, 
    850: {
        slidesPerView: 4.5,
        spaceBetween: 20
    }, 
    1030: {
        slidesPerView: 6,
        spaceBetween: 20
    }, 
  }


});

let swiperTest = new Swiper('.testimonials-swiper', {
  loop: true,
  slidesPerView: 2,
  spaceBetween: 50,
  centeredSlides: true,
   navigation: { 
      nextEl: '.testimonials-next',
      prevEl: '.testimonials-prev',
    },
    pagination: {
      el: '.testimonials-pagin',
      clickable: true,
      renderBullet: function (index, className) {
        return '<span class="swiper_pagination_img ' + className + '"></span>';
      },
    },
    breakpoints: {      
      0: {
          slidesPerView: 1,
      }, 
      725: {
          slidesPerView: 1.5,
      }, 
      991: {
        slidesPerView: 2,
      },
 
    }
});



var acc = document.getElementsByClassName("accordion");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var panel = this.nextElementSibling;
    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
}