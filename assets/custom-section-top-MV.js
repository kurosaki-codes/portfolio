document.addEventListener('DOMContentLoaded', ()=> {
    /********** Swiper JS **********/
    new Swiper('.hero-swiper', {
        loop: true,
        effect: 'fade',
        speed: 1000,
        fadeEffect: {
            crossFade: true
        },
        autoplay: {
            delay: 6500
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true
        },
    });
});