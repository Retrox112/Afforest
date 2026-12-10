const loginModal = document.getElementById('usr_log');

export function openLoginModal() {
  loginModal?.classList.remove('hidden');
}

export function closeLoginModal() {
  loginModal?.classList.add('hidden');
}

export function setupLoginModal() {
  document.getElementById('loginBtn')?.addEventListener('click', openLoginModal);
  document.getElementById('logoutBtn')?.addEventListener('click', closeLoginModal);
  document.getElementById('closeLoginBtn')?.addEventListener('click', closeLoginModal);
  document.getElementById('loginForm')?.addEventListener('submit', event => event.preventDefault());
}