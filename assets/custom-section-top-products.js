document.addEventListener('DOMContentLoaded', ()=> {
    new Swiper('.products-swiper', {
        loop: true,
        speed: 900,
        grabCursor: true,
        spaceBetween: 40,
        slidesPerView: 1,
        breakpoints: {
            750: {
                slidesPerView: 3
            },
        },
        navigation: {
            prevEl: '.swiper-prev',
            nextEl: '.swiper-next',
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true
        },
    });
});
