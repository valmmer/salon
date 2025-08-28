
  // ... mantém tudo que já tens acima (utils, tema, tabs, etc.)

  // ===== Modal de foto nos cards (genérico: Damas e Caballeros) =====
  function ensureServicePhotoModal() {
    let modalEl = document.querySelector('#servicePhotoModal');
    if (!modalEl) {
      const tpl = document.createElement('div');
      tpl.innerHTML = `
        <div class="modal fade" id="servicePhotoModal" tabindex="-1" aria-labelledby="servicePhotoTitle" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered modal-lg">
            <div class="modal-content bg-stone border-gold">
              <div class="modal-header">
                <h5 class="modal-title" id="servicePhotoTitle">Servicio</h5>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Cerrar"></button>
              </div>
              <div class="modal-body p-0">
                <img id="servicePhotoImg" src="" alt="" class="w-100 h-auto d-block"/>
              </div>
            </div>
          </div>
        </div>`;
      document.body.appendChild(tpl.firstElementChild);
      modalEl = document.querySelector('#servicePhotoModal');
    }
    return modalEl;
  }

  function setupServicePhotos() {
    if (typeof bootstrap === 'undefined') return;

    const modalEl = ensureServicePhotoModal();
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl, { focus: true });
    const modalTitle = document.querySelector('#servicePhotoTitle');
    const modalImg = document.querySelector('#servicePhotoImg');

    // marca ambos os grupos como clicáveis
    document.querySelectorAll('#forWomen .service-photo, #forMen .service-photo')
      .forEach((el) => {
        el.setAttribute('role', 'button');
        el.setAttribute('tabindex', '0');
        el.style.cursor = 'zoom-in';
      });

    // delegação no documento (funciona com abas escondidas)
    document.addEventListener('click', (ev) => {
      const card = ev.target.closest('.service-photo');
      if (!card) return;
      openPhoto(card);
    });

    // acessibilidade: Enter / Espaço
    document.addEventListener('keydown', (ev) => {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      const card = ev.target.closest?.('.service-photo[tabindex]');
      if (!card) return;
      ev.preventDefault();
      openPhoto(card);
    });

    const FALLBACK_DATA_URL =
      'data:image/svg+xml;charset=UTF-8,' +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800">
           <rect width="100%" height="100%" fill="#222"/>
           <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
                 font-family="Arial, sans-serif" font-size="36" fill="#bbb">
             Imagen no disponible
           </text>
         </svg>`
      );

    function openPhoto(card) {
      let src = card.getAttribute('data-img');
      if (!src) {
        const imgEl = card.querySelector('img');
        if (imgEl) src = imgEl.getAttribute('src');
      }
      const title = (card.querySelector('h3')?.textContent || 'Servicio').trim();

      // descobre o grupo pelo container pai
      const inWomen = !!card.closest('#forWomen');
      const groupLabel = inWomen ? 'Damas' : 'Caballeros';

      if (!src || !modalTitle || !modalImg) return;

      modalTitle.textContent = title;
      modalImg.alt = `Foto de ${title} (${groupLabel})`;

      // reset e fallback
      modalImg.onerror = null;
      modalImg.src = '';
      modalImg.onerror = function () {
        modalImg.onerror = null;
        modalImg.src = FALLBACK_DATA_URL;
        modalImg.alt = 'Imagen no disponible';
      };

      modalImg.src = src;
      modal.show();
    }
  }

  // ===== Start (depois do DOM pronto) =====
  document.addEventListener('DOMContentLoaded', () => {
    setupYearAndReveal();
    setupThemeToggle();
    setupServicesTabs();
    setupServicePhotos();           // <-- usa a versão genérica
    setupCarouselAndLightbox();
  });
