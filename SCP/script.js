// ===== Abrir links dos botões em nova guia =====
document.querySelectorAll('button.cta').forEach(btn => {
  btn.addEventListener('click', () => {
    const link = btn.getAttribute('data-link');
    if(link) window.open(link, '_blank');
  });
});

// ===== Voltar ao topo =====
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if(window.scrollY > 300) backToTop.style.display = 'block';
  else backToTop.style.display = 'none';
});
backToTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

// ===== Aceitar cookies =====
const cookiesPopup = document.getElementById('cookies');
document.getElementById('acceptCookies').addEventListener('click', () => {
  cookiesPopup.style.display = 'none';
});

// ===== Hamburger menu mobile =====
const hamburger = document.querySelector('.hamburger');
const menu = document.querySelector('.menu');
hamburger.addEventListener('click', () => {
  menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
});

// ===== Alternar tema claro/escuro neon =====
const toggleBtn = document.getElementById('toggleTheme');
const body = document.body;

// Verificar tema salvo no navegador
if (localStorage.getItem('theme')) {
  body.className = localStorage.getItem('theme');
  toggleBtn.textContent = body.classList.contains('dark-mode') ? "🌙" : "☀️";
}

// Função para alternar tema
toggleBtn.addEventListener('click', () => {
  if(body.classList.contains('dark-mode')){
    body.classList.remove('dark-mode');
    body.classList.add('light-mode');
    toggleBtn.textContent = "☀️";
    localStorage.setItem('theme','light-mode');
  } else {
    body.classList.remove('light-mode');
    body.classList.add('dark-mode');
    toggleBtn.textContent = "🌙";
    localStorage.setItem('theme','dark-mode');
  }
});
