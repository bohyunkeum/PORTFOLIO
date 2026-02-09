(function () {
  'use strict';

  // DOM 요소
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  const navLinks = document.querySelectorAll('.nav-list a');
  const contactForm = document.getElementById('contactForm');

  // 모바일 네비게이션 토글
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      navToggle.classList.toggle('is-open');
      nav.classList.toggle('is-open');
      document.body.style.overflow = nav.classList.contains('is-open') ? 'hidden' : '';
    });

    // 링크 클릭 시 메뉴 닫기 (모바일)
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('is-open');
        nav.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  // 스무스 스크롤 (앵커 링크)
  navLinks.forEach(function (link) {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      link.addEventListener('click', function (e) {
        const targetId = href.slice(1);
        const target = document.getElementById(targetId);
        if (target) {
          e.preventDefault();
          const headerHeight = 72;
          const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    }
  });

  // Contact 폼 제출
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');

      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        showToast('모든 항목을 입력해 주세요.');
        return;
      }

      // 실제 백엔드가 없으므로 성공 메시지만 표시
      showToast('메시지가 전송되었습니다. 감사합니다!');
      contactForm.reset();
    });
  }

  // 간단한 토스트 메시지
  function showToast(text) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = text;
    toast.style.cssText =
      'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);' +
      'background:#ffffff;color:#1a1a1a;padding:12px 20px;border-radius:12px;' +
      'font-size:0.9rem;z-index:1000;box-shadow:0 10px 40px rgba(0,0,0,0.15);' +
      'border:1px solid rgba(0,0,0,0.08);';
    document.body.appendChild(toast);

    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s';
      setTimeout(function () {
        toast.remove();
      }, 300);
    }, 3000);
  }

  // 스크롤 시 헤더 배경 강조 (선택)
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
      } else {
        header.style.background = 'rgba(255, 255, 255, 0.85)';
      }
    });
  }
})();
