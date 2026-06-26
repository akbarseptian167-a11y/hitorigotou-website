document.addEventListener('DOMContentLoaded', () => {

  // 1. HAMBURGER MENU ACTIONS (ANDROID)
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (hamburgerBtn && mobileMenu) {
    hamburgerBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
      });
    });
  }

  // 2. TEXT TYPING ACTIONS
  const phrases = [
    'Mimpi yang pasti dari awalan yang gigih.',
    'pelajar tampil terampil.',
    'Mempelajari hal baru setiap hari.',
    'dengan design baik.'
  ];
  
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingElement = document.getElementById('typingText');

  function triggerTyping() {
    if (!typingElement) return;
    const currentString = phrases[phraseIndex];

    if (!isDeleting && charIndex < currentString.length) {
      charIndex++;
      setTimeout(triggerTyping, 60);
    } 
    else if (!isDeleting && charIndex === currentString.length) {
      setTimeout(() => {
        isDeleting = true;
        triggerTyping();
      }, 2000);
      return;
    } 
    else if (isDeleting && charIndex > 0) {
      charIndex--;
      setTimeout(triggerTyping, 35);
    } 
    else {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(triggerTyping, 200);
      return;
    }

    typingElement.textContent = currentString.slice(0, charIndex);
  }

  triggerTyping();

  // 3. READING INDICATOR PROGRESS LINE
  window.addEventListener('scroll', () => {
    const progressBar = document.getElementById('progress');
    if (!progressBar) return;

    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    if (scrollHeight > 0) {
      const percentage = (winScroll / scrollHeight) * 100;
      progressBar.style.width = percentage + '%';
    }
  });

  // 4. ANIMASI SKILL LOADING BAR
  const skillBars = document.querySelectorAll('.skill-bar');
  if (skillBars.length > 0) {
    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentBar = entry.target;
          const finalWidth = currentBar.getAttribute('data-pct') || '80%';
          currentBar.style.width = finalWidth;
          barObserver.unobserve(currentBar);
        }
      });
    }, { threshold: 0.1 });

    skillBars.forEach(bar => barObserver.observe(bar));
  }
});