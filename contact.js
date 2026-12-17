const form = document.getElementById('inquiry-form');
if (form) {
  for (const field of form.elements) field.disabled = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const body = ['Name: '+data.get('Name'), 'Email: '+data.get('Email'), 'Service: '+data.get('Service'), '', data.get('Message')].join('\n');
    const url = new URL('https://mail.google.com/mail/');
    url.search = new URLSearchParams({view:'cm',fs:'1',to:'saadsbiochem@gmail.com',su:'Sentrivo Digital inquiry',body}).toString();
    window.location.assign(url.toString());
  });
}
