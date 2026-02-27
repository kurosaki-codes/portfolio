document.addEventListener('DOMContentLoaded', ()=> {
    const filters    = document.querySelectorAll('[data-filter]');
    const categories = document.querySelectorAll('[data-category]');

    filters.forEach(filter => {
        filter.addEventListener('click', switchFilter);
        filter.addEventListener('click', switchCategory);
    });

    function switchFilter() {
        filters.forEach(filter => {
            filter.classList.remove('is-active');
        });
        this.classList.add('is-active');
    }

    function switchCategory() {
        const filter = this.dataset.filter;

        categories.forEach(category => {
            category.animate([
                { opacity: 0 },
                { opacity: 1 }
            ], {
                duration: 600, fill: 'forwards'
            });
            
            if(filter == 'all') {
                category.classList.add('is-show');
            } else {
                if(category.dataset.category == filter) {
                    category.classList.add('is-show');
                } else {
                    category.classList.remove('is-show');
                }
            }
        });
    }
});