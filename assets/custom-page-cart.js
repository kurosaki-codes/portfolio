document.addEventListener('DOMContentLoaded', function () {
    /********** 数量更新中にボタンオフ **********/
    const containers  = document.querySelectorAll('.qty-container');
    const deleteForms = document.querySelectorAll('.delete-form');
    const totalAmount = document.querySelector('.total-amount');
    const loader      = document.querySelector('.loader');

    function setAllLoading() {
        const wrappers = document.querySelectorAll('.qty-wrapper');

        wrappers.forEach(w => {
            w.classList.add('loading');
        });

        totalAmount.style.display = 'none';
        loader.classList.remove('is-hidden');
    }

    containers.forEach(form => {
        const decrease  = form.querySelector('.decrease');
        const increase  = form.querySelector('.increase');
        const numInput  = form.querySelector('.qty-input');

        // 5個以上で無効化
        if(numInput.value >= 5) {
            let current = parseInt(numInput.value, 10) || 0;
            increase.disabled      = current >= 5;
            increase.style.cursor  = 'not-allowed';
            increase.style.opacity = '0.3';
        }

        decrease.addEventListener('click', function() {
            let current = parseInt(numInput.value, 10) || 0;
            if (current > 1) {
                numInput.value = current - 1;
                setAllLoading();
                form.submit();
            }
        });

        increase.addEventListener('click', function() {
            let current    = parseInt(numInput.value, 10) || 0;
            numInput.value = current + 1;
            setAllLoading();
            form.submit();
        });

        numInput.addEventListener('input', function() {
            let current = parseInt(numInput.value, 10) || 0;
            if(current > 5) {
                numInput.value = 5;
            }
        });
    });

    deleteForms.forEach(delForm => {
        delForm.addEventListener('submit', function () {
            setAllLoading();
        });
    });

    /********** フラットピッカー（カレンダー） **********/
    /*
        不正日付の強制修正：以前選択した日付が残り、過去の日付が指定されることがあるため。
    */
    const input = document.getElementById('delivery-due');

    if (input) {
        const today = new Date();
        const min = new Date();
        min.setDate(today.getDate() + 3); // 最短3日後

        const current = new Date(input.value);

        // 無効値、過去日、最短未満 → 強制的に最短日に書き換え
        if (isNaN(current.getTime()) || current < min) {
            const yyyy = min.getFullYear();
            const mm = (`0${min.getMonth() + 1}`).slice(-2);
            const dd = (`0${min.getDate()}`).slice(-2);
            input.value = `${yyyy}-${mm}-${dd}`;
        }
    }

    /*
        フラットピッカー
    */
    flatpickr("#delivery-due", {
        locale: "ja",
        dateFormat: "Y-m-d",
        minDate: new Date().fp_incr(3),  // 最短3日後
        maxDate: new Date().fp_incr(30), // 最長30日後
        allowInput: false,               // ← カレンダーからしか選べなくなる
        disableMobile: true,
        disable: [
            {
                from: "2025-12-31",
                to: "2026-01-04"
            }
        ]
    });
});