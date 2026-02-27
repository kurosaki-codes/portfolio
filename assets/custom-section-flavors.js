document.addEventListener('DOMContentLoaded', ()=> {
    const flavors = document.querySelectorAll('.flavor');

    flavors.forEach((flavor) => {
        const dlg = flavor.querySelector('dialog');
        const closeBtn = dlg.querySelector('.close--btn');

        flavor.addEventListener('click', (e)=> {
            if (dlg.open) return;
            dlg.showModal();
            document.body.style.overflow = 'hidden';
        });

        closeBtn.addEventListener('click', (e)=> {
            e.stopPropagation();
            dlg.close();
            document.body.style.overflow = '';
        });

        dlg.addEventListener('click', (e)=> {
            e.stopPropagation();
            if (e.target === dlg) {
                dlg.close();
                document.body.style.overflow = '';
            }
        });
    });
});
