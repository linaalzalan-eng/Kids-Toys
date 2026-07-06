// =========================================================
// فرفوشة | script.js
// قائمة الموبايل + فلترة المنتجات + تفاعل نموذج التواصل
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1) قائمة الموبايل (Hamburger menu) ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      menuToggle.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // إغلاق القائمة تلقائياً عند اختيار رابط (موبايل)
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          navLinks.classList.remove('is-open');
          menuToggle.classList.remove('is-open');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  /* ---------- 2) فلترة المنتجات حسب الفئة ---------- */
  const filterBar = document.getElementById('filterBar');
  const productGrid = document.getElementById('productGrid');

  if (filterBar && productGrid) {
    const cards = productGrid.querySelectorAll('.product-card');

    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;

      filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.cat === filter;
        card.style.display = match ? '' : 'none';
        if (match) {
          card.style.animation = 'none';
          // إعادة تشغيل حركة الظهور لكل بطاقة تتفلتر
          void card.offsetWidth;
          card.style.animation = 'pop .45s ease';
        }
      });
    });
  }

  /* ---------- 3) نموذج التواصل: تحقق بسيط + رسالة نجاح ---------- */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const submitBtn = contactForm.querySelector('.submit-btn');
      const originalText = submitBtn.textContent;

      submitBtn.textContent = 'تم الإرسال بنجاح! 🎉';
      submitBtn.style.background = 'var(--green)';
      submitBtn.style.boxShadow = 'none';
      submitBtn.disabled = true;

      setTimeout(() => {
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
        submitBtn.style.boxShadow = '';
        submitBtn.disabled = false;
      }, 2600);
    });
  }

});
