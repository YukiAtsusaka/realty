document.querySelector('.menu-toggle')?.addEventListener('click', function () { const nav = document.querySelector('.site-nav'); const open = nav.classList.toggle('open'); this.setAttribute('aria-expanded', open); });
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
document.querySelectorAll('a.brand').forEach((brand) => {
  brand.setAttribute('href', window.location.pathname.includes('/ja/') ? '../' : './');
});

document.querySelectorAll('[data-basin-form]').forEach((form) => {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');
    const status = form.querySelector('[data-form-status]');
    const originalLabel = submitButton.innerHTML;

    submitButton.disabled = true;
    submitButton.textContent = document.documentElement.lang === 'ja' ? '送信中...' : 'Sending...';
    status.hidden = true;

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) throw new Error('Basin submission failed');
      window.location.assign(form.dataset.redirect);
    } catch (error) {
      status.textContent = document.documentElement.lang === 'ja'
        ? '送信できませんでした。時間をおいてもう一度お試しください。'
        : 'Your message could not be sent. Please try again in a moment.';
      status.hidden = false;
      submitButton.disabled = false;
      submitButton.innerHTML = originalLabel;
    }
  });
});
