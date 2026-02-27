document.addEventListener('DOMContentLoaded', ()=> {
    const menuBtns = document.querySelectorAll('.menu-wrapper');
    menuBtns.forEach(btn => {
        btn.addEventListener('click', ()=> {
            btn.classList.toggle('is-open');
        });
    });
});