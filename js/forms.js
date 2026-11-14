// Shared form behaviour. Markup (fields, errors, success message) lives in the HTML; JS only toggles it.
// Replace the placeholder block in the submit handler with the real endpoint call once the backend exists.
document.querySelectorAll('[data-contact-form], [data-comment-form]').forEach((form) => {
  const scope = form.parentElement;
  const success = scope.querySelector('[data-form-success]');
  const formError = form.querySelector('[data-form-error]');
  const fields = [...form.querySelectorAll('[required]')];

  const validate = (field) => {
    const value = field.value.trim();
    const ok = value !== '' && (field.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
    field.setAttribute('aria-invalid', String(!ok));
    const msg = (field.closest('[data-field]') || field.parentElement).querySelector('[data-field-error]');
    if (msg) msg.hidden = ok;
    return ok;
  };
  fields.forEach((f) =>
    f.addEventListener('input', () => {
      if (f.getAttribute('aria-invalid') === 'true') validate(f);
    })
  );

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const allOk = fields.map(validate).every(Boolean);
    if (formError) formError.hidden = allOk;
    if (!allOk) {
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }
    // placeholder until the backend exists: behave as if the request succeeded
    form.reset();
    form.hidden = true;
    success.hidden = false;
    success.focus();
  });
});
