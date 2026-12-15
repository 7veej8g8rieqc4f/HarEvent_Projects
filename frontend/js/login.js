
let currentRole = 'customer';
let isRegisterMode = false;
document.addEventListener('DOMContentLoaded', () => {
  // Read role from URL param
  const params = new URLSearchParams(window.location.search);
  const role = params.get('role') || 'customer';
  switchRole(role);
});

function switchRole(role) {
  currentRole = role;

  document.getElementById('tabCustomer').classList.toggle('active', role === 'customer');
  document.getElementById('tabVendor').classList.toggle('active', role === 'vendor');

  document.getElementById('businessNameGroup').style.display = role === 'vendor' ? 'block' : 'none';

  if (role === 'vendor') {
    document.getElementById('panelTitle').textContent = 'Grow Your Business';
    document.getElementById('panelSub').textContent = 'List your services on HarEvent and reach thousands of couples and event organizers across India.';
    document.getElementById('formTitle').textContent = isRegisterMode ? 'Create Vendor Account' : 'Vendor Sign In';
  } else {
    document.getElementById('panelTitle').textContent = 'Welcome Back!';
    document.getElementById('panelSub').textContent = "India's most trusted event vendor platform. Find, compare, and book vendors for your perfect event.";
    document.getElementById('formTitle').textContent = isRegisterMode ? 'Create Account' : 'Sign In';
  }

  clearErrors();
}

function toggleMode() {
  isRegisterMode = !isRegisterMode;

  document.getElementById('confirmGroup').style.display = isRegisterMode ? 'block' : 'none';
  document.getElementById('rememberRow').style.display  = isRegisterMode ? 'none' : 'flex';

  document.getElementById('submitText').textContent = isRegisterMode ? 'Create Account' : 'Sign In';
  document.getElementById('formSub').innerHTML = isRegisterMode
    ? 'Already have an account? <a href="#" onclick="toggleMode()">Sign in</a>'
    : 'New here? <a href="#" onclick="toggleMode()">Create an account</a>';

  switchRole(currentRole);
  clearErrors();
}

function togglePassword() {
  const input = document.getElementById('password');
  const icon  = document.getElementById('eyeIcon');
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.replace('fa-eye', 'fa-eye-slash');
  } else {
    input.type = 'password';
    icon.classList.replace('fa-eye-slash', 'fa-eye');
  }
}

function handleLogin(e) {
  e.preventDefault();
  if (!validateForm()) return;

  const btn = document.getElementById('submitBtn');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Please wait…';

  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = `<span>${isRegisterMode ? 'Create Account' : 'Sign In'}</span><i class="fas fa-arrow-right"></i>`;

    showAlert('success',
      isRegisterMode
        ? '🎉 Account created! Redirecting…'
        : `✅ Welcome back! Redirecting as ${currentRole}…`
    );

    setTimeout(() => { window.location.href = 'index.html'; }, 1800);
  }, 1200);
}

function validateForm() {
  clearErrors();
  let valid = true;

  const email = document.getElementById('email').value.trim();
  const pass  = document.getElementById('password').value;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showFieldError('emailError', 'Please enter a valid email address.');
    document.getElementById('email').classList.add('error');
    valid = false;
  }

  if (!pass || pass.length < 6) {
    showFieldError('passError', 'Password must be at least 6 characters.');
    document.getElementById('password').classList.add('error');
    valid = false;
  }

  if (isRegisterMode) {
    const confirm = document.getElementById('confirmPass').value;
    if (confirm !== pass) {
      showFieldError('confirmError', 'Passwords do not match.');
      valid = false;
    }
  }

  return valid;
}

function showFieldError(id, msg) {
  document.getElementById(id).textContent = msg;
}

function clearErrors() {
  ['emailError', 'passError', 'confirmError'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
  ['email', 'password'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('error');
  });
  hideAlert();
}

function showAlert(type, msg) {
  const el = document.getElementById('loginAlert');
  el.className = `login-alert ${type}`;
  el.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${msg}`;
  el.style.display = 'flex';
}

function hideAlert() {
  document.getElementById('loginAlert').style.display = 'none';
}

function socialLogin(provider) {
  showAlert('success', `Connecting to ${provider}…`);
  setTimeout(() => { window.location.href = 'index.html'; }, 1500);
}
