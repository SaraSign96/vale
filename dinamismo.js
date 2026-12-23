document.querySelectorAll('[id^="step"]').forEach(step => {
    const stepNumber = step.id.replace('step', '');
    const pointer = step.querySelector('.pointer');
    const popup = document.querySelector(`#popup${stepNumber}`);

    if (!pointer || !popup) return;

    pointer.addEventListener('click', function (e) {
        e.stopPropagation();

        const isHidden = window.getComputedStyle(popup).display === 'none';

        // Chiude tutti i popup aperti
        document.querySelectorAll('[id^="popup"]').forEach(p => {
            p.style.display = 'none';
        });

        // Apre solo quello cliccato
        popup.style.display = isHidden ? 'block' : 'none';
    });

    popup.addEventListener('click', function (e) {
        e.stopPropagation();
    });
});

document.addEventListener('click', function () {
    document.querySelectorAll('[id^="popup"]').forEach(p => {
        p.style.display = 'none';
    });
});


document.querySelectorAll('.ctaDomanda').forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.stopPropagation();

        const domanda = btn.parentElement.querySelector('.special.domandaHidden');

        if (!domanda) return;

        const isHidden = window.getComputedStyle(domanda).display === 'none';

        domanda.style.display = isHidden ? 'block' : 'none';
    });
});