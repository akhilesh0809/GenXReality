// contact.js
(function () {
  const form = document.getElementById('contact-form');
  const btn  = document.getElementById('contact-btn');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  if (!form || !btn) return;

  // Initialize EmailJS with your public key
  emailjs.init("uGCGnPHCC1wo1tlA2"); // Replace with your actual EmailJS public key

  form.addEventListener('submit', async e => {
    e.preventDefault();

    // Basic validation
    if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
      alert('Please fill in all fields.');
      return;
    }

    try {
      // Send email via EmailJS
      const response = await emailjs.send("service_85jhijv", "template_xu7uq8m", {
        to_email: 'yakhilesh0809@gmail.com',
        from_name: nameInput.value,
        from_email: emailInput.value,
        subject: `New Contact from ${nameInput.value}`,
        message: messageInput.value
      });

      if (response.status === 200) {
        btn.classList.add('success');
        btn.querySelector('span').textContent = 'Message Sent ✓';
        btn.querySelector('svg').style.display = 'none';

        setTimeout(() => {
          btn.classList.remove('success');
          btn.querySelector('span').textContent = 'Send Message';
          btn.querySelector('svg').style.display = '';
          form.reset();
        }, 3500);
      } else {
        throw new Error('Failed to send email');
      }
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Failed to send message. Please try again later.');
    }
  });
})();
