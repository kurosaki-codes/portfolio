document.addEventListener('DOMContentLoaded', ()=> {
    /********** Swiper JS **********/
    const container  = document.querySelector('.tab-container');
    const accountBtn = document.querySelector('.swiper-btn--account');
    const historyBtn = document.querySelector('.swiper-btn--history');
    const tabs       = [accountBtn, historyBtn];
    let startX = 0;

    const swiper = new Swiper('.mypage-tab-swiper', {
        loop: false,
        effect: 'slide',
        speed: 600,
        spaceBetween: 80,
        autoHeight: true,
        on: {
            slideChange: function() {
                tabs.forEach((tab, index) => {
                    tab.classList.toggle('is-active', index === this.activeIndex);
                });

                container.classList.toggle('is-history', this.activeIndex === 1);
            }
        }
    });

    accountBtn.addEventListener('click', ()=> { swiper.slideTo(0); });
    historyBtn.addEventListener('click', ()=> { swiper.slideTo(1); });
    container.addEventListener('touchstart', (e)=> {
        startX = e.touches[0].clientX;
    });

    container.addEventListener('touchend', (e)=> {
        const endX = e.changedTouches[0].clientX;
        const diff = endX - startX;
        
        if (Math.abs(diff) < 30) return;
        if(diff < 0) {
            swiper.slideTo(1);
        } else {
            swiper.slideTo(0);
        }
    });
});