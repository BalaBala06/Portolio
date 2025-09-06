
// Smooth scroll animation on nav click
document.querySelectorAll('.nav-bar a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetID = this.getAttribute('href').substring(1);
    document.getElementById(targetID).scrollIntoView({ behavior: 'smooth' });
    // Nav highlight animation
    document.querySelectorAll('.nav-bar a').forEach(a => a.classList.remove('active'));
    this.classList.add('active');
  });
});

// Theme toggle (dark/light)
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    themeToggle.textContent = body.classList.contains('light-theme') ? '☀️' : '🌙';
    localStorage.setItem('theme', body.classList.contains('light-theme') ? 'light' : 'dark');
  });
  // On load, set theme from localStorage
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    body.classList.add('light-theme');
    themeToggle.textContent = '☀️';
  }
}

// Animate header on load
window.addEventListener('DOMContentLoaded', () => {
  document.querySelector('.animated-title')?.classList.add('fade-in');
  document.querySelector('.animated-subtitle')?.classList.add('fade-in-delay');
});
