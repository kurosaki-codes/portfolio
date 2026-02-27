document.addEventListener('DOMContentLoaded', ()=> {
    /********** StPageFlip **********/
    const book     = document.getElementById('StPageFlip');
    const pageFlip = new St.PageFlip(book, {
        width: 420,
        height: 420,
        size: "stretch",
        maxShadowOpacity: 0.45,
        showCover: false,
        mobileScrollSupport: true,
        usePortrait: false
    });
    pageFlip.loadFromHTML(document.querySelectorAll('.diary-page'));


    /********** ヒント表示・非表示 **********/
    const hint   = document.querySelector('.oni--hint');
    const target = document.getElementById('hint--targetPoint');

    if (!target || !hint) return;

    const observer = new IntersectionObserver((entries)=> {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                hint.classList.add('is-visible');
            } else {
                hint.classList.remove('is-visible');
            }
        });
    }, {
        threshold: 0,
        rootMargin: '0px 0px -25% 0px'
    });

    observer.observe(target);

    // if (!book || !hint) return;

    // const observer = new IntersectionObserver((entries)=> {
    //     entries.forEach(entry => {
    //         if (entry.isIntersecting) {
    //             hint.classList.add('is-visible');
    //         } else {
    //             hint.classList.remove('is-visible');
    //         }
    //     });
    // }, {
    //     root: null,
    //     threshold: 0.4
    // });

    // observer.observe(book);
});