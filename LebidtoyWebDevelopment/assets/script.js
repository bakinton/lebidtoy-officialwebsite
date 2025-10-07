//Bootstrap JS -->

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>

  
    // Contact form: validate and open default mail client OR open Gmail compose
    const form = document.getElementById('contactForm');
    const alertEl = document.getElementById('formAlert');

    function openMailClient(to, subject, body) {
      // try mailto first
      const mailto = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
    }

    function openGmailCompose(to, subject, body) {
      const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(url, '_blank');
    }

    function validateField(el) {
      if (!el.checkValidity()) {
        el.classList.add('is-invalid');
        return false;
      }
      el.classList.remove('is-invalid');
      return true;
    }

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      alertEl.style.display = 'none';
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const phone = document.getElementById('phone');
      const message = document.getElementById('message');

      const valid = validateField(name) & validateField(email) & validateField(message);

      if (!valid) {
        alertEl.textContent = 'Please fill in the required fields correctly.';
        alertEl.style.display = 'block';
        return;
      }

      const subject = `Website Inquiry from ${name.value}`;
      const body = `Name: ${name.value}\nEmail: ${email.value}\nPhone: ${phone.value}\n\nMessage:\n${message.value}`;

      // open default mail client
      openMailClient('lebidtoyinc@gmail.com', subject, body);

      // show short note (can't detect if mail client opened)
      alertEl.textContent = "If your mail client didn't open, try the 'Open in Gmail' button.";
      alertEl.style.display = 'block';
    });

    document.getElementById('sendGmail').addEventListener('click', function() {
      const name = document.getElementById('name').value || '';
      const email = document.getElementById('email').value || '';
      const phone = document.getElementById('phone').value || '';
      const message = document.getElementById('message').value || '';
      const subject = `Website Inquiry from ${name || 'Website Visitor'}`;
      const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`;
      openGmailCompose('lebidtoyinc@gmail.com', subject, body);
    });
  