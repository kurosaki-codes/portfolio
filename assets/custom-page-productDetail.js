document.addEventListener('DOMContentLoaded', ()=> {
    /********** Swiper **********/
    /*
        サムネイルスワイパー
    */
    const thumbSwiper = new Swiper('.product-thumbs-swiper', {
        slidesPerView: 5,
        grid: {
            rows: 2,
            fill: 'row'
        },
        spaceBetween: 8,
        watchSlidesProgress: true
    });

    /*
        メインスワイパー
    */
    const mainSwiper = new Swiper('.product-imgs-swiper', {
        loop: true,
        effect: 'slide',
        speed: 1000,
        fadeEffect: {
            crossFade: true
        },
        autoplay: {
            delay: 6000
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true
        },
        thumbs: {
            swiper: thumbSwiper
        },
    });
});