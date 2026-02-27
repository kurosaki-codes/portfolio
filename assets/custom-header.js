document.addEventListener('DOMContentLoaded', () => {
    /*
        START: ドロワー開閉
    */
    const ham    = document.querySelector('.hamburger--btn');
    const drawer = document.querySelector('.custom-drawer');

    ham.addEventListener('click', ()=> {
        ham.classList.toggle('is-active');
        drawer.classList.toggle('is-active');

        if(ham.classList.contains('is-active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
    /* END: ドロワー開閉 */

    /*
        START: 画面リサイズでドロワー閉める
        
        ➡デベロッパーツールとかでPC画面なのにドロワー開いてる判定で
        　スクロールができなくなるのを防ぐため。
    */
    window.addEventListener('resize', ()=> {
        ham.classList.remove('is-active');
        drawer.classList.remove('is-active');
        document.body.style.overflow = '';
    });
    /* END: 画面リサイズでドロワー閉める */
});

