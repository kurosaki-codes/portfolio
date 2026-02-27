document.addEventListener('DOMContentLoaded', ()=> {
    const cntList = document.querySelector('.address--list');
    const cntAdd  = document.querySelector('.address--add');
    const cntEdit = document.querySelector('.address--edit');

    const btnLists = document.querySelectorAll('.btn--list');
    const btnAdd   = document.querySelector('.btn--add');
    const btnEdits = document.querySelectorAll('.btn--edit');
    const blkEdits = document.querySelectorAll('.address--edit-block');

    const resetAll = ()=> {
        cntList.classList.remove('is-active');
        cntAdd.classList.remove('is-active');
        cntEdit.classList.remove('is-active');
        blkEdits.forEach(block => {
            block.hidden = true;
        });
    };

    const showList = ()=> {
        resetAll();
        cntList.classList.add('is-active');
        history.replaceState(null, '', '#list');
    };

    const showAdd = ()=> {
        resetAll();
        cntAdd.classList.add('is-active');
        history.replaceState(null, '', '#new-address');
    };

    const showEdit = (id)=> {
        resetAll();
        cntEdit.classList.add('is-active');

        const target = document.querySelector(`.address--edit-block[data-address-id="${id}"]`);
        if(target) {
            target.hidden = false;
        }

        history.replaceState(null, '', `#edit-${id}`);
    };

    if(window.location.hash === '#new-address') {
        showAdd();
    } else if(window.location.hash.startsWith('#edit-')) {
        const id = window.location.hash.replace('#edit-', '');
        showEdit(id);
    } else {
        showList();
    }

    if(btnAdd) {
        btnAdd.addEventListener('click', ()=> {
            showAdd();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    btnEdits.forEach(btn => {
        btn.addEventListener('click', (e)=> {
            e.preventDefault();
            const id = btn.dataset.addressId;
            showEdit(id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    btnLists.forEach(btn => {
        btn.addEventListener('click', ()=> {
            showList();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
});
