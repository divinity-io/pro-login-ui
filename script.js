document.addEventListener('DOMContentLoaded', () => {
  const togglePassword = document.querySelector('#togglePassword');
  const passwordInput = document.querySelector('#password');
  const loginForm = document.querySelector('#loginForm');
  const message = document.querySelector('#message');

  // Toggle Password Visibility
  if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', () => {
      const isPassword = passwordInput.getAttribute('type') === 'password';
      passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
      togglePassword.textContent = isPassword ? '🙈' : '👁';
    });
  }

  // Form Submission Handling
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const loginBtn = loginForm.querySelector('.login-btn');
      const originalText = loginBtn.textContent;

      // Temporary Loading State
      loginBtn.textContent = 'Authenticating...';
      loginBtn.style.opacity = '0.85';
      loginBtn.disabled = true;

      // Simulated Network Delay
      setTimeout(() => {
        loginBtn.textContent = originalText;
        loginBtn.style.opacity = '1';
        loginBtn.disabled = false;

        if (message) {
          message.style.color = '#16a34a';
          message.style.marginTop = '16px';
          message.style.fontSize = '0.85rem';
          message.style.textAlign = 'center';
          message.textContent = 'Authentication successful. Redirecting...';
        }
      }, 1200);
    });
  }
});
