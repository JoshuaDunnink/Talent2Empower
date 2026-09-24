// Progressive enhancement for the site's forms (contact, lead-magnet downloads).
//
// Markup contract:
//   <form data-form>                     the form; posts to /contact.php
//   <p data-form-status>                 aria-live status line for summaries and server errors
//   <input data-message="...">           validated field; its error text goes in #<id>-fout
//   <input type="hidden" data-started>   filled with the time the form was opened (bot check)
//   <select id="voor">                   optional; preselected from ?voor=
// Without JavaScript the browser validates natively and the server validates again.

const serverErrors: Record<string, string> = {
  velden: 'Niet alle velden waren goed ingevuld. Controleer uw gegevens en verstuur opnieuw.',
  toestemming: 'Geef toestemming voor de verwerking van uw gegevens om verder te gaan.',
  verzenden:
    'Uw bericht kon niet worden verstuurd. Probeer het later opnieuw of mail naar info@talent2empower.nl.',
};

function enhance(form: HTMLFormElement) {
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const params = new URLSearchParams(window.location.search);

  const audience = form.querySelector<HTMLSelectElement>('select#voor');
  const voor = params.get('voor');
  if (audience && voor && [...audience.options].some((option) => option.value === voor)) {
    audience.value = voor;
  }

  const started = form.querySelector<HTMLInputElement>('[data-started]');
  if (started) started.value = String(Math.floor(Date.now() / 1000));

  const showStatus = (text: string) => {
    if (!status) return;
    status.textContent = text;
    status.classList.add('is-error');
  };
  const fout = params.get('fout');
  if (fout && serverErrors[fout]) showStatus(serverErrors[fout]);

  const fields = [...form.querySelectorAll<HTMLInputElement>('[data-message]')];
  const validate = (field: HTMLInputElement) => {
    const valid = field.checkValidity();
    field.setAttribute('aria-invalid', String(!valid));
    const error = form.querySelector<HTMLElement>(`#${field.id}-fout`);
    if (error) error.textContent = valid ? '' : (field.dataset.message ?? '');
    return valid;
  };

  form.noValidate = true;
  form.addEventListener('submit', (event) => {
    const invalid = fields.filter((field) => !validate(field));
    if (invalid.length === 0) return;
    event.preventDefault();
    showStatus(
      invalid.length === 1
        ? 'Eén veld is nog niet goed ingevuld.'
        : `${invalid.length} velden zijn nog niet goed ingevuld.`
    );
    invalid[0].focus();
  });
  for (const field of fields) {
    const revalidate = () => field.hasAttribute('aria-invalid') && validate(field);
    field.addEventListener('input', revalidate);
    field.addEventListener('change', revalidate);
  }
}

document.querySelectorAll<HTMLFormElement>('[data-form]').forEach(enhance);
