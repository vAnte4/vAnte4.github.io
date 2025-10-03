// Validación Bootstrap + toast simple
(function () {
  'use strict'
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', function (event) {
    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    } else {
      event.preventDefault();
      alert('Gracias, tu mensaje fue enviado.');
      form.reset();
      form.classList.remove('was-validated');
      return;
    }
    form.classList.add('was-validated');
  }, false);
})();
