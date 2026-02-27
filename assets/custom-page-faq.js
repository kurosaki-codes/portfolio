document.addEventListener('DOMContentLoaded', ()=> {
    const questions = document.querySelectorAll('.faq-container .question');

    questions.forEach(q => {
        q.addEventListener('click', ()=> {
            const li        = q.closest('li');
            const answer    = li.querySelector('.answer');
            const accordion = q.querySelector('.accordion');
            
            if(answer.classList.contains('is-open')) {
                answer.style.maxHeight = null;
                answer.classList.remove('is-open');
                accordion.classList.remove('is-open');
            } else {
                answer.style.maxHeight = answer.scrollHeight + 'px';
                answer.classList.add('is-open');
                accordion.classList.add('is-open');
            }
        });
    });

    if(location.hash === '#faq-nutrition') {
        const targetLi = document.getElementById('faq-nutrition');

        if(targetLi) {
            const answer    = targetLi.querySelector('.answer');
            const accordion = targetLi.querySelector('.accordion');

            answer.style.maxHeight = answer.scrollHeight + 'px';
            answer.classList.add('is-open');
            accordion.classList.add('is-open');
        }
    }
});