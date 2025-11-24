// **Helper function for robust email validation**
function isValidEmail(email) {
    // Standard regex for basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  
  // Global utility functions (Agar aap inhein bhi contact.js mein rakhna chahtay hain)
  function setupUtilities() {
      const themeToggle = document.getElementById('themeToggle');
      const root = document.documentElement;
      const saved = localStorage.getItem('site-theme');
      if (saved) root.setAttribute('data-theme', saved);
      
      const setThemeIcon = () => {
          const isDark = root.getAttribute('data-theme') === 'dark';
          themeToggle.innerHTML = isDark ? 
              '<i class="fa fa-sun" aria-hidden="true"></i><span class="visually-hidden">Light mode</span>' : 
              '<i class="fa fa-moon" aria-hidden="true"></i><span class="visually-hidden">Dark mode</span>';
          themeToggle.setAttribute('aria-pressed', isDark);
      };
      setThemeIcon(); 
      themeToggle.addEventListener('click', () => {
          const cur = root.getAttribute('data-theme') === 'dark' ? null : 'dark';
          if (cur) root.setAttribute('data-theme', cur); 
          else root.removeAttribute('data-theme');
          localStorage.setItem('site-theme', cur || '');
          setThemeIcon();
      });
  
      const backToTop = document.getElementById('backToTop');
      const toggleBackButton = () => { backToTop.style.display = (window.scrollY > 300) ? 'flex' : 'none'; };
      window.addEventListener('scroll', toggleBackButton);
      backToTop.addEventListener('click', () => { window.scrollTo({top:0, behavior:'smooth'}); });
      toggleBackButton();
  }
  
  
  document.addEventListener('DOMContentLoaded', () => {
      // AOS initialization (Agar aap ki file mein AOS ki script tag mein hai)
      if (typeof AOS !== 'undefined') {
          AOS.init({once:true,duration:650});
      }
      
      // Utilities ko set up karen
      setupUtilities(); 
  
      // --- 📧 Contact Form Handler with Validation ---
      const form = document.getElementById('contactForm');
      const status = document.getElementById('status');
      const btn = form.querySelector('button[type="submit"]');
      const cEmail = document.getElementById('cemail'); 
  
      form.addEventListener('submit', function(e){
        e.preventDefault();
        
        // 1. Reset validation status
        form.classList.remove('was-validated');
  
        // 2. Custom Email Validation Check (Email validation)
        let emailValid = isValidEmail(cEmail.value);
        if (!emailValid) {
            cEmail.setCustomValidity("Invalid email address."); 
        } else {
            cEmail.setCustomValidity(""); 
        }
  
        // 3. Check overall form validity (Required fields aur Phone Pattern)
        if(!form.checkValidity()){ 
          e.stopPropagation(); 
          form.classList.add('was-validated'); 
          status.style.display='block'; 
          status.innerHTML = '<div class="alert alert-warning">⚠️ Please fill in all required fields correctly.</div>';
          return; 
        }
  
        // Validation pass ho jaye toh:
        form.classList.add('was-validated'); 
        
        // 4. Show loading state
        const originalBtnText = 'Send Message';
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Sending...';
  
  
        // 5. Simulate form submission (Replace with your actual server-side code)
        setTimeout(function(){
            const isSuccess = Math.random() > 0.1; 
  
            btn.disabled = false;
            btn.innerHTML = originalBtnText;
            status.style.display='block'; 
  
            if (isSuccess) {
                status.innerHTML = '<div class="alert alert-success">✅ Message Sent! We will contact you soon.</div>';
                form.reset(); 
                form.classList.remove('was-validated'); 
            } else {
                status.innerHTML = '<div class="alert alert-danger">❌ Submission failed. Please try again later.</div>';
            }
        }, 1500);
      });
  
      // --- Newsletter Subscription Handler ---
      const nForm = document.getElementById('newsletterForm');
      const nEmail = document.getElementById('newsletterEmail');
      const nMsg = document.getElementById('newsletterMsg');
      nForm.addEventListener('submit', (e) => {
          e.preventDefault();
          nMsg.style.display = 'block';
          if (!nEmail.value || !isValidEmail(nEmail.value)) { 
              nMsg.textContent = '❌ Please enter a valid email address.';
              nMsg.style.color = 'var(--accent)'; 
              return;
          }
          const nBtn = document.getElementById('newsletterBtn');
          nBtn.disabled = true;
          nBtn.textContent = 'Subscribing...';
          setTimeout(() => {
              nBtn.disabled = false;
              nBtn.textContent = 'Subscribe';
              nMsg.style.color = '#3cff3c'; 
              nMsg.textContent = '✓ Thanks — subscription received!';
              nEmail.value = '';
          }, 900);
      });
  });