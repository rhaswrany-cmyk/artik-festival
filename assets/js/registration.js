
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('[data-registration-form]');
  const message = document.querySelector('[data-form-message]');

  if (!form) return;

  form.addEventListener('submit', event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const password = form.querySelector('[name="password"]');
    const confirm = form.querySelector('[name="confirm-password"]');

    if (password && confirm && password.value !== confirm.value) {
      if (message) {
        message.textContent = 'رمز عبور و تکرار آن یکسان نیستند.';
      }
      confirm.focus();
      return;
    }

    if (message) {
      message.textContent =
        'اطلاعات بررسی اولیه شد؛ برای ثبت نهایی باید سامانه به سرور متصل باشد.';
    }
  });
});
