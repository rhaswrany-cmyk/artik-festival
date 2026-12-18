
document.addEventListener('DOMContentLoaded', () => {
  const gallery = document.querySelector('[data-gallery]');
  const modal = document.querySelector('[data-gallery-modal]');

  if (!gallery || !modal) return;

  const preview = modal.querySelector('img');
  const close = modal.querySelector('[data-gallery-close]');

  gallery.addEventListener('click', event => {
    const image = event.target.closest('[data-gallery-image]');

    if (!image) return;

    const src = image.dataset.src || image.src;
    const alt = image.alt || 'تصویر جشنواره آرتیک';

    preview.src = src;
    preview.alt = alt;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    close?.focus();
  });

  function closeModal() {
    modal.hidden = true;
    preview.removeAttribute('src');
    document.body.style.overflow = '';
  }

  close?.addEventListener('click', closeModal);

  modal.addEventListener('click', event => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
});
