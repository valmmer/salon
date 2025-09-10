document.addEventListener('DOMContentLoaded', function () {
  const box = document.getElementById('promoAlert');

  // Mostrar alert después de 1 segundo con efecto
  setTimeout(() => {
    box.style.display = 'block';
    box.style.right = '20px';
    box.style.opacity = '1';
  }, 1000);

  // Opcional: ocultar y volver a mostrar cada 5 segs
  setInterval(() => {
    if (box.style.right === '20px') {
      box.style.right = '-400px';
      box.style.opacity = '0';
    } else {
      box.style.right = '20px';
      box.style.opacity = '1';
    }
  }, 8000);
});
