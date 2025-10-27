// Main JS for site interactions: progressive enhancement friendly
document.addEventListener('DOMContentLoaded', function(){
  // 1) Program filter on home page
  const filter = document.getElementById('filterPrograms');
  if(filter){
    filter.addEventListener('change', function(){
      const val = this.value;
      document.querySelectorAll('#programList [data-level]').forEach(el=>{
        if(val==='all' || el.dataset.level===val){
          el.style.display='';
        } else {
          el.style.display='none';
        }
      });
    });
  }

  // 2) Contact form handling with simple honeypot anti-spam
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      const hp = contactForm.querySelector('[name=hp]');
      const status = document.getElementById('contactStatus');
      // simple client-side validation
      const invalid = !contactForm.checkValidity();
      if(hp && hp.value){
        status.textContent = 'Spam detected.';
        status.className = 'text-danger';
        return;
      }
      if(invalid){
        // let browser show validation UI
        contactForm.classList.add('was-validated');
        status.textContent = 'Please complete required fields.';
        status.className = 'text-danger';
        return;
      }
      // Simulate success (no server). Show accessible confirmation.
      status.textContent = 'Message sent — we will reply within 3 business days.';
      status.className = 'text-success';
      contactForm.reset();
      contactForm.classList.remove('was-validated');
    });
  }

  // 3) Registration form validation and UX
  const regForm = document.getElementById('registrationForm');
  if(regForm){
    const submitBtn = document.getElementById('regSubmit');
    const status = document.getElementById('regStatus');
    const pwd = document.getElementById('password');
    const confirm = document.getElementById('confirmPassword');
    const agree = document.getElementById('agree');

    // Enable submit only when agree is checked and minimal fields filled
    function updateSubmitState(){
      const requiredFilled = regForm.checkValidity();
      submitBtn.disabled = !(agree.checked && requiredFilled && passwordsMatch());
    }

    function passwordsMatch(){
      if(!pwd || !confirm) return false;
      return pwd.value && confirm.value && pwd.value === confirm.value;
    }

    // show confirm password error live
    function checkPasswordMatchUI(){
      const err = document.getElementById('confirmError');
      if(passwordsMatch()){
        confirm.classList.remove('is-invalid');
        err.style.display='none';
      } else {
        confirm.classList.add('is-invalid');
        err.style.display='block';
      }
    }

    regForm.addEventListener('input', function(){
      checkPasswordMatchUI();
      updateSubmitState();
    });

    agree.addEventListener('change', updateSubmitState);

    regForm.addEventListener('submit', function(e){
      e.preventDefault();
      // custom validation
      if(!regForm.checkValidity() || !passwordsMatch() || !agree.checked){
        regForm.classList.add('was-validated');
        checkPasswordMatchUI();
        status.textContent = 'Please fix errors before submitting.';
        status.className = 'text-danger';
        return;
      }

      // simulate a server submission and show success accessible message
      submitBtn.disabled = true;
      status.textContent = 'Submitting...';
      status.className = '';
      setTimeout(()=>{
        status.textContent = 'Application received. A confirmation email has been sent if the address provided is valid.';
        status.className = 'text-success';
        regForm.reset();
        submitBtn.disabled = true;
      }, 800);
    });
  }

  // 4) Active nav link highlighting based on body id
  const bodyId = document.body.id;
  if(bodyId){
    document.querySelectorAll('.navbar-nav .nav-link').forEach(link=>{
      if(link.getAttribute('href') && link.getAttribute('href').includes(bodyId.split('-').pop())){
        link.classList.add('active');
      }
    });
  }

  // 5) Small accessibility helper: ensure all collapse/accordion buttons have aria-expanded toggled by bootstrap automatically

  // 6) Logo upload and preview (client-side). Allows replacing the navbar logo with a local photo and persists via localStorage.
  (function(){
    const navBrand = document.querySelector('.navbar .navbar-brand');
    if(!navBrand) return;
    const img = navBrand.querySelector('img');
    if(img) img.id = img.id || 'brandImage';

    // Create hidden file input
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.style.display = 'none';
    input.id = 'brandUploader';
    document.body.appendChild(input);

    // Create change button (small, unobtrusive)
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-sm btn-outline-light ms-2';
    btn.textContent = 'Изменить логотип';
    btn.title = 'Загрузить фото для логотипа (локально)';
    btn.style.fontSize = '0.75rem';
    btn.style.padding = '0.25rem 0.5rem';
    btn.setAttribute('aria-controls', 'brandUploader');

    btn.addEventListener('click', ()=> input.click());

    // append button next to brand for easy access
    navBrand.appendChild(btn);

    // Load from localStorage if present
    try{
      const data = localStorage.getItem('brandImageData');
      if(data && img) img.src = data;
    }catch(e){/* ignore */}

    input.addEventListener('change', function(){
      const file = this.files && this.files[0];
      if(!file) return;
      const reader = new FileReader();
      reader.onload = function(e){
        const dataUrl = e.target.result;
        if(img) img.src = dataUrl;
        try{ localStorage.setItem('brandImageData', dataUrl); }catch(err){/* ignore storage errors */}
      };
      reader.readAsDataURL(file);
    });

    // Add a small 'reset' option next to the button to clear the stored logo
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'btn btn-sm btn-outline-light ms-1';
    reset.textContent = 'Сбросить';
    reset.title = 'Сбросить логотип к исходному (assets/logo.svg)';
    reset.style.fontSize = '0.75rem';
    reset.style.padding = '0.25rem 0.5rem';
    reset.addEventListener('click', ()=>{
      if(img) img.src = img.getAttribute('data-default-src') || 'assets/logo.svg';
      try{ localStorage.removeItem('brandImageData'); }catch(e){}
    });
    navBrand.appendChild(reset);

    // store default src on the image so reset works across pages
    if(img && !img.getAttribute('data-default-src')){
      img.setAttribute('data-default-src', img.src);
    }
  })();

});
