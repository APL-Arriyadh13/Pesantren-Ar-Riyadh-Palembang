// Mode switch
const toggleBtn = document.getElementById('toggle-mode');
const iconMode = document.getElementById('icon-mode');
const body = document.body;

// Mode persistence
if (localStorage.getItem('theme') === 'dark' ||
    (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  body.classList.add('dark');
  iconMode.classList.remove('ph-moon');
  iconMode.classList.add('ph-sun');
} else {
  body.classList.remove('dark');
  iconMode.classList.remove('ph-sun');
  iconMode.classList.add('ph-moon');
}

toggleBtn.onclick = function() {
  body.classList.toggle('dark');
  if (body.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
    iconMode.classList.remove('ph-moon');
    iconMode.classList.add('ph-sun');
  } else {
    localStorage.setItem('theme', 'light');
    iconMode.classList.remove('ph-sun');
    iconMode.classList.add('ph-moon');
  }
};

// Scroll fade-in animation
function fadeInSections() {
  const sections = document.querySelectorAll('.fade-section');
  const triggerBottom = window.innerHeight * 0.85;
  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < triggerBottom) {
      section.classList.add('visible');
    } else {
      section.classList.remove('visible');
    }
  });
}
window.addEventListener('scroll', fadeInSections);
window.addEventListener('DOMContentLoaded', fadeInSections);

// Navbar active link
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  let fromTop = window.scrollY + 70;
  navLinks.forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    if (section && section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
});

// Form submission (Formspree AJAX)
const form = document.getElementById('form-daftar');
const msg = document.getElementById('form-msg');
if (form) {
  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    msg.textContent = "Mengirim data...";
    msg.className = "text-gray-700 dark:text-gray-200";
    const data = new FormData(form);

    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (res.ok) {
        msg.textContent = "Pendaftaran berhasil! Kami akan menghubungi Anda.";
        msg.className = "text-green-700 dark:text-green-200";
        form.reset();
      } else {
        let errMsg = "Terjadi kesalahan, silakan coba lagi.";
        const resp = await res.json();
        if (resp && resp.errors && resp.errors.length > 0) {
          errMsg = resp.errors.map(e => e.message).join(", ");
        }
        msg.textContent = errMsg;
        msg.className = "text-red-700 dark:text-red-200";
      }
    } catch (err) {
      msg.textContent = "Gagal terhubung ke server.";
      msg.className = "text-red-700 dark:text-red-200";
    }
    setTimeout(()=>{ msg.textContent = ""; }, 7000);
  });
}