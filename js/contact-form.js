/* Home page contact form: client-side validation, a silent honeypot and a
   tiny math captcha to keep bots out, then a real submit to Web3Forms.
   The access key below is tied to Francisco's Web3Forms account — if it
   ever needs to change, this is the only place to edit. */
(function () {
  var WEB3FORMS_ACCESS_KEY = 'c32e31c0-cf95-4fbd-ad9f-343820c0ca4f';

  document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var formShell = document.getElementById('contact-form-shell');
    var successShell = document.getElementById('contact-success');
    var generalError = document.getElementById('form-general-error');
    var submitBtn = document.getElementById('contact-submit');
    var resendBtn = document.getElementById('contact-resend');
    var captchaQuestionEl = document.getElementById('captcha-question');

    var captchaA, captchaB;
    function newCaptcha() {
      captchaA = 1 + Math.floor(Math.random() * 8);
      captchaB = 1 + Math.floor(Math.random() * 8);
      captchaQuestionEl.textContent = captchaA + ' + ' + captchaB;
    }
    newCaptcha();

    function setFieldError(name, msg) {
      var el = form.querySelector('[data-error-for="' + name + '"]');
      if (el) {
        el.textContent = msg || '';
        el.hidden = !msg;
      }
    }
    function clearErrors() {
      ['name', 'email', 'reason', 'message', 'captcha'].forEach(function (n) {
        setFieldError(n, '');
      });
      generalError.hidden = true;
      generalError.textContent = '';
    }
    function showSuccess() {
      formShell.hidden = true;
      successShell.hidden = false;
    }

    if (resendBtn) {
      resendBtn.addEventListener('click', function () {
        form.reset();
        clearErrors();
        newCaptcha();
        successShell.hidden = true;
        formShell.hidden = false;
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors();

      var data = new FormData(form);
      var honeypot = (data.get('botcheck') || '').toString().trim();
      if (honeypot !== '') {
        // Silent honeypot: a bot that fills this hidden field gets a fake
        // success instead of a real submit, so it never learns to adapt.
        showSuccess();
        return;
      }

      var name = (data.get('name') || '').toString().trim();
      var email = (data.get('email') || '').toString().trim();
      var reason = (data.get('reason') || '').toString();
      var message = (data.get('message') || '').toString().trim();
      var captchaAnswer = (data.get('captcha') || '').toString().trim();

      var hasError = false;
      if (!name) { setFieldError('name', 'Please enter your name.'); hasError = true; }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setFieldError('email', 'Please enter a valid email.'); hasError = true; }
      if (!reason) { setFieldError('reason', 'Please choose a reason.'); hasError = true; }
      if (!message) { setFieldError('message', 'Please add a short message.'); hasError = true; }
      if (captchaAnswer !== String(captchaA + captchaB)) { setFieldError('captcha', 'That answer doesn\u2019t match \u2014 try again.'); hasError = true; }
      if (hasError) return;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending\u2026';

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: 'New message from ' + name + ' \u2014 ' + reason,
          from_name: 'Francisco Macagno \u2014 Personal Site',
          name: name,
          email: email,
          reason: reason,
          message: message
        })
      })
        .then(function (r) { return r.json(); })
        .then(function (result) {
          if (result && result.success) {
            showSuccess();
          } else {
            generalError.hidden = false;
            generalError.textContent = (result && result.message) || 'Something went wrong sending this \u2014 please try again, or email me directly below.';
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
          }
        })
        .catch(function () {
          generalError.hidden = false;
          generalError.textContent = 'Something went wrong sending this \u2014 please try again, or email me directly below.';
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message';
        });
    });
  });
})();
