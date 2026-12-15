/* CONTACT FORM (Web3Forms) */
export function initForm() {
  const form      = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const sendBtn   = document.getElementById('sendBtn');
  if (!form) return;


  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    formStatus.className = 'form-status';
    formStatus.textContent = '';

    // Required fields check
    let ok = true;
    form.querySelectorAll('[required]').forEach((f) => {
      const bad = !f.value.trim() || (f.type === 'email' && !f.checkValidity());
      f.classList.toggle('invalid', bad);
      if (bad) ok = false;
    });
    if (!ok) {
      formStatus.classList.add('err');
      formStatus.textContent = 'Please fill your name, a valid email and a message.';
      return;
    }

    sendBtn.disabled = true;
    sendBtn.textContent = 'Sending...';

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      const data = await res.json();

      if (data.success) {
        formStatus.classList.add('ok');
        formStatus.textContent = 'Thank you! Your message has been sent. I will reply soon.';
        form.reset();
      } else {
        throw new Error(data.message || 'Something went wrong');
      }
    } catch (err) {
      formStatus.classList.add('err');
      formStatus.textContent = 'Message could not be sent. Please try again in a moment.';
    } finally {
      sendBtn.disabled = false;
      sendBtn.textContent = 'Send Message';
    }
  });

  form.querySelectorAll('.field').forEach((f) =>
    f.addEventListener('input', () => f.classList.remove('invalid'))
  );
}
