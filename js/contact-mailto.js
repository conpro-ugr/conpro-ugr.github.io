const contactForm = document.getElementById('contact-form');
const contactStatus = document.getElementById('contact-status');
const copyFallback = document.getElementById('contact-copy-fallback');
const copyText = document.getElementById('contact-copy-text');

contactForm.addEventListener('input', () => {
    contactStatus.textContent = '';
    copyFallback.hidden = true;
    copyText.value = '';
});

contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const recipient = contactForm.dataset.recipient;
    const name = contactForm.elements['contact-name'].value.trim();
    const email = contactForm.elements['contact-mail'].value.trim();
    const comments = contactForm.elements['contact-message'].value.trim();
    const message = ['Nombre: ' + name, 'Email: ' + email, '', comments].join('\r\n');

    if (event.submitter?.value === 'copy') {
        try {
            await navigator.clipboard.writeText(message);
            copyFallback.hidden = true;
            contactStatus.textContent = 'Mensaje copiado. Pégalo en un correo a ' + recipient + '.';
        } catch {
            copyText.value = message;
            copyFallback.hidden = false;
            contactStatus.textContent = 'Copia el texto seleccionado y pégalo en un correo a ' + recipient + '.';
            copyText.focus();
            copyText.select();
        }
        return;
    }

    const subject = encodeURIComponent('Contacto con CON&PRO');
    contactStatus.textContent = 'Si tu aplicación de correo no se abre, usa «Copiar mensaje».';
    window.location.href = 'mailto:' + recipient + '?subject=' + subject + '&body=' + encodeURIComponent(message);
});

for (const button of contactForm.querySelectorAll('button[type="submit"]')) {
    button.disabled = false;
}
