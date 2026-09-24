// Progressive enhancement for the site's forms (contact, lead-magnet downloads).
//
// Markup contract:
//   <form data-form>                     the form; posts to /contact.php
//   <p data-form-status tabindex="-1">   aria-live status line for summaries and server errors
//   <input data-message="...">           validated field; its error text goes in #<id>-fout
//   <input type="hidden" data-started>   filled with the time the form was opened (bot check)
//   <select id="voor">                   optional; preselected from ?voor=
//   <button type="submit">               disabled while the form is being sent
// Without JavaScript the browser validates natively and the server validates again.

const serverErrors: Record<string, string> = {
  velden: 'Niet alle velden waren goed ingevuld. Controleer uw gegevens en verstuur opnieuw.',
  toestemming: 'Geef toestemming voor de verwerking van uw gegevens om verder te gaan.',
  verzenden:
    'Uw bericht kon niet worden verstuurd. Probeer het later opnieuw of mail naar info@talent2empower.nl.',
};

// What someone typed survives a server-side rejection (contact.php redirects back with ?fout=).
const draftKey = () => `t2e-form:${window.location.pathname}`;
const keptFields = ['naam', 'email', 'voor', 'bericht'];

function saveDraft(form: HTMLFormElement) {
  try {
    const data: Record<string, string> = {};
    for (const name of keptFields) {
      const field = form.elements.namedItem(name) as HTMLInputElement | null;
      if (field) data[name] = field.value;
    }
    sessionStorage.setItem(draftKey(), JSON.stringify(data));
  } catch {
    // Storage can be unavailable (private mode); losing the draft is acceptable.
  }
}

function restoreDraft(form: HTMLFormElement) {
  try {
    const raw = sessionStorage.getItem(draftKey());
    if (!raw) return;
    const data = JSON.parse(raw) as Record<string, string>;
    for (const [name, value] of Object.entries(data)) {
      const field = form.elements.namedItem(name) as HTMLInputElement | null;
      if (field && !field.value) field.value = value;
    }
  } catch {
    // ignore
  }
}

function enhance(form: HTMLFormElement) {
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const submitLabel = submit?.textContent?.trim() ?? '';
  const params = new URLSearchParams(window.location.search);

  const audience = form.querySelector<HTMLSelectElement>('select#voor');
  const voor = params.get('voor');
  if (audience && voor && [...audience.options].some((option) => option.value === voor)) {
    audience.value = voor;
  }

  const started = form.querySelector<HTMLInputElement>('[data-started]');
  if (started) started.value = String(Math.floor(Date.now() / 1000));

  const showStatus = (text: string, focus = false) => {
    if (!status) return;
    status.textContent = text;
    status.classList.add('is-error');
    if (focus) status.focus();
  };
  const fout = params.get('fout');
  if (fout && serverErrors[fout]) {
    restoreDraft(form);
    showStatus(serverErrors[fout], true);
  }

  const fields = [...form.querySelectorAll<HTMLInputElement>('[data-message]')];
  const validate = (field: HTMLInputElement) => {
    const valid = field.checkValidity();
    field.setAttribute('aria-invalid', String(!valid));
    const error = form.querySelector<HTMLElement>(`#${field.id}-fout`);
    if (error) error.textContent = valid ? '' : (field.dataset.message ?? '');
    return valid;
  };

  const setPending = (pending: boolean) => {
    if (!submit) return;
    submit.disabled = pending;
    submit.setAttribute('aria-disabled', String(pending));
    submit.textContent = pending ? `${submitLabel}…` : submitLabel;
  };
  // Coming back with the browser's back button restores the page from cache: re-enable it.
  window.addEventListener('pageshow', () => setPending(false));

  form.noValidate = true;
  form.addEventListener('submit', (event) => {
    const invalid = fields.filter((field) => !validate(field));
    if (invalid.length > 0) {
      event.preventDefault();
      showStatus(
        invalid.length === 1
          ? 'Eén veld is nog niet goed ingevuld.'
          : `${invalid.length} velden zijn nog niet goed ingevuld.`
      );
      invalid[0].focus();
      return;
    }
    saveDraft(form);
    setPending(true);
  });
  for (const field of fields) {
    const revalidate = () => field.hasAttribute('aria-invalid') && validate(field);
    field.addEventListener('input', revalidate);
    field.addEventListener('change', revalidate);
  }
}

document.querySelectorAll<HTMLFormElement>('[data-form]').forEach(enhance);
