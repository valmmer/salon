(function () {
  const form = document.getElementById('contact-form');
  const btn = document.getElementById('sendBtn');

  // Números de destino por área
  const WA_NUMBERS = {
    barberia: '595983386475', // Barbería
    salon: '595971918863', // Salón
  };

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    btn.disabled = true;
    btn.textContent = 'Abriendo WhatsApp…';

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const area = form.area.value.trim();
    const msg = form.msg.value.trim();

    if (!name || !email || !area || !msg) {
      alert('Completá todos los campos.');
      btn.disabled = false;
      btn.textContent = 'Enviar';
      return;
    }

    const waNumber = WA_NUMBERS[area];
    const lines = [
      '👋 Hola, Andy y Viejo',
      '',
      'Quisiera hacer una consulta:',
      `• Nombre: ${name}`,
      `• Email: ${email}`,
      `• Área: ${area === 'barberia' ? 'Barbería' : 'Salón'}`,
      '',
      '• Mensaje:',
      msg,
      '',
      'Enviado desde el formulario del sitio ✅',
    ];
    const text = encodeURIComponent(lines.join('\n'));
    const url = `https://wa.me/${waNumber}?text=${text}`;
    window.open(url, '_blank');

    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = 'Enviar';
      form.reset();
    }, 400);
  });
})();
