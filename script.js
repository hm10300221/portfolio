// スムーススクロール
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// スクロールでナビのシャドウ
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 20) {
    navbar.style.boxShadow = '0 2px 20px rgba(126, 200, 227, 0.15)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// スクロールアニメーション
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.work-card, .skill-card, .about-info-row').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// お問い合わせフォーム
document.getElementById('submitBtn').addEventListener('click', () => {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const type = document.getElementById('type').value;
  const note = document.getElementById('formNote');

  if (!name || !email || !type) {
    note.textContent = '必須項目をすべて入力してください';
    note.style.color = '#e08080';
    return;
  }

  note.textContent = 'お問い合わせを受け付けました！2〜3日以内にご連絡いたします。';
  note.style.color = '#7ec8e3';

  document.getElementById('name').value = '';
  document.getElementById('email').value = '';
  document.getElementById('type').value = '';
  document.getElementById('budget').value = '';
  document.getElementById('message').value = '';
});