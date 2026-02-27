document.addEventListener('DOMContentLoaded', ()=> {
    const ttlLogin   = document.querySelector('.title--login');
    const ttlRecover = document.querySelector('.title--recover');

    const cntLogin   = document.querySelector('.container--login');
    const cntRecover = document.querySelector('.container--recover');

    const btnLogin   = document.querySelector('.btn--login');
    const btnRecover = document.querySelector('.btn--recover');

    const showLogin = ()=> {
        ttlRecover.classList.remove('is-active');
        cntRecover.classList.remove('is-active');

        ttlLogin.classList.add('is-active');
        cntLogin.classList.add('is-active');

        history.replaceState(null, '', '#login');
    };

    const showRecover = ()=> {
        ttlLogin.classList.remove('is-active');
        cntLogin.classList.remove('is-active');

        ttlRecover.classList.add('is-active');
        cntRecover.classList.add('is-active');

        history.replaceState(null, '', '#recover');
    };

    if(window.location.hash === '#recover') {
        showRecover();
        window.scrollTo({ top: 0, behavior: 'auto' });
    }

    if(btnRecover) {
        btnRecover.addEventListener('click', (e) => {
            e.preventDefault();
            showRecover();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    if(btnLogin) {
        btnLogin.addEventListener('click', (e) => {
            e.preventDefault();
            showLogin();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});