<script src="https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js"></script>

  // ✅ Initialize EmailJS
  (function () {
    emailjs.init("YOUR_PUBLIC_KEY"); // ⚠️ replace with your EmailJS Public Key
  })();

  // ✅ Generate CAPTCHA
  const num1 = Math.floor(Math.random() * 10) + 1;
  const num2 = Math.floor(Math.random() * 10) + 1;
  const answer = num1 + num2;

  document.getElementById("captcha-label").textContent = `${num1} + ${num2} = ?`;

  // ✅ Handle Form Submit
  document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const captchaInput = document.getElementById("captcha").value;
    const captchaError = document.getElementById("captcha-error");

    // CAPTCHA validation
    if (parseInt(captchaInput) !== answer) {
      captchaError.style.display = "block";
      return;
    } else {
      captchaError.style.display = "none";
    }

    // ✅ Send Email with EmailJS
    emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this)
      .then(() => {
        alert("✅ Message sent successfully!");
        this.reset();
        location.reload(); // refresh page to regenerate captcha
      })
      .catch((error) => {
        alert("❌ Failed to send: " + JSON.stringify(error));
      });
  });

