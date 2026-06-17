// Minimal interactivity: year, smooth scrolling, mobile nav
document.addEventListener('DOMContentLoaded',function(){
  const year = document.getElementById('year'); if(year) year.textContent = new Date().getFullYear();

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',function(e){
      const href = this.getAttribute('href');
      if(href.length>1){
        const el = document.querySelector(href);
        if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth',block:'start'}); }
      }
    })
  })

  // Nav toggle for mobile
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if(navToggle && navLinks){
    navToggle.addEventListener('click',()=>{
      if(navLinks.style.display === 'flex') navLinks.style.display = 'none'; else navLinks.style.display = 'flex';
      navLinks.style.flexDirection = 'column';
    })
  }

  // Contact form: open mail client with prefilled subject/body (fallback)
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',function(e){
      // Let the form behave as mailto - the form uses GET to open mail client
      // We just add a small guard to ensure message exists
      const message = form.querySelector('textarea[name="message"]').value.trim();
      if(!message){ e.preventDefault(); alert('Please add a short message before sending.'); }
    })
  }

  const resumeBtn = document.getElementById('resumeBtn');
  const downloadCvBtn = document.getElementById('downloadCvBtn');
  const resumeModal = document.getElementById('resumeModal');
  const closeResumeModal = document.getElementById('closeResumeModal');
  if(resumeModal && closeResumeModal){
    const openModal = () => {
      resumeModal.classList.add('show');
      resumeModal.setAttribute('aria-hidden', 'false');
    };
    const closeModal = () => {
      resumeModal.classList.remove('show');
      resumeModal.setAttribute('aria-hidden', 'true');
    };

    if(resumeBtn) resumeBtn.addEventListener('click', openModal);
    if(downloadCvBtn) downloadCvBtn.addEventListener('click', openModal);
    closeResumeModal.addEventListener('click', closeModal);
    resumeModal.addEventListener('click', function(e){
      if(e.target === resumeModal) closeModal();
    });
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape' && resumeModal.classList.contains('show')) closeModal();
    });
  }
});
