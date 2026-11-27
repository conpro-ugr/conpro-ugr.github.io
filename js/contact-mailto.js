const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const fields = new FormData(contactForm);
    const subject = encodeURIComponent('Contacto con CON&PRO');
    const message = encodeURIComponent([
        'Nombre: ' + fields.get('contactName'),
        'Email: ' + fields.get('email'),
        '',
        fields.get('comments')
    ].join('\r\n'));

    window.location.href = 'mailto:' + contactForm.dataset.recipient + '?subject=' + subject + '&body=' + message;
});

contactForm.querySelector('button[type="submit"]').disabled = false;
