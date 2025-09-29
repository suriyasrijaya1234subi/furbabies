document.addEventListener('DOMContentLoaded', () => {
  
  function createPetCard(p){
    const el = document.createElement('article');
    el.className = 'pet';
    el.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="info">
        <h3>${p.name} — ${p.breed}</h3>
        <div class="meta">Age: ${p.age} · ${p.size}</div>
        <p style="color:var(--muted);margin-top:6px">${p.desc}</p>
        <div class="pet-actions">
          <a class="btn primary small" href="adopt.html?pet=${p.id}">Adopt Now</a>
          <a class="btn ghost small" href="adopt.html?pet=${p.id}">View Profile</a>
        </div>
      </div>`;
    return el;
  }

  const featured = document.getElementById('featured');
  if(featured) pets.slice(0,4).forEach(p => featured.appendChild(createPetCard(p)));

  const petslist = document.getElementById('petslist');
  if(petslist){
    function render(list){ petslist.innerHTML=''; list.forEach(p => petslist.appendChild(createPetCard(p))); }
    render(pets);
    const age = document.getElementById('age');
    const size = document.getElementById('size');
    const search = document.getElementById('search');
    const clear = document.getElementById('clear');

    function applyFilters(){
      let list = pets.slice();
      const q = search.value.trim().toLowerCase();
      if(q) list = list.filter(p => (p.name + ' ' + p.breed).toLowerCase().includes(q));
      if(age && age.value) {
        if(age.value === 'puppy') list = list.filter(p => p.age.includes('1') || p.age.includes('0'));
        if(age.value === 'adult') list = list.filter(p => !p.age.includes('1') && !p.age.includes('0'));
      }
      if(size && size.value) list = list.filter(p => p.size === size.value);
      render(list);
    }

    if(age) age.addEventListener('change', applyFilters);
    if(size) size.addEventListener('change', applyFilters);
    if(search) search.addEventListener('input', applyFilters);
    if(clear) clear.addEventListener('click', () => { 
      age.value=''; size.value=''; search.value=''; render(pets); 
    });
  }

  // ======== RESCUE FORM ========
  const rescueForm = document.getElementById('rescueForm'); 
  const rescueResp = document.getElementById('rescueResp');
  if(rescueForm){
    rescueForm.addEventListener('submit', (e) => { 
      e.preventDefault(); 
      rescueResp.innerHTML = '<div style="padding:0.8rem;background:#ecfdf5;border:1px solid #bbf7d0;color:#065f46;border-radius:8px">Report submitted — our rescue team will contact you shortly.</div>'; 
      rescueForm.reset(); 
    });
    const resetBtn = document.getElementById('rescueReset'); 
    if(resetBtn) resetBtn.addEventListener('click', () => rescueForm.reset());
  }

  // ======== NEWSLETTER ========
  const nl = document.getElementById('newsletter'); 
  const nlmsg = document.getElementById('nlmsg');
  if(nl){ 
    nl.addEventListener('submit', (e) => { 
      e.preventDefault(); 
      nlmsg.textContent = 'Thank you — you are subscribed.'; 
      nl.reset(); 
    }); 
  }

  // ======== REGISTER FORM ========
  const registerForm = document.getElementById('registerForm');
  if(registerForm){
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = registerForm.name.value.trim();
      const email = registerForm.email.value.trim();
      const password = registerForm.password.value.trim();

      let users = JSON.parse(localStorage.getItem('users') || '[]');

      // check duplicate
      if(users.some(u => u.email === email)){
        alert('Email already registered!');
        return;
      }

      const newUser = { name, email, password };
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));

      alert('✅ Registration successful! Please login.');
      window.location.href = 'login.html';
    });
  }

  // ======== LOGIN FORM ========
  const loginForm = document.getElementById('loginForm'); 
  if(loginForm){
    loginForm.addEventListener('submit', (e) => { 
      e.preventDefault();

      const email = loginForm.email.value.trim();
      const password = loginForm.password.value.trim();

      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find(u => u.email === email && u.password === password);

      if(user){
        localStorage.setItem('currentUser', JSON.stringify(user));
        alert(`👋 Welcome back, ${user.name}!`);
        window.location.href = 'userdashboard.html';
      } else {
        alert('Invalid email or password!');
      }
    });
  }

  // ======== LOGOUT ========
  const logoutBtn = document.getElementById('logoutBtn');
  if(logoutBtn){
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('currentUser');
      window.location.href = 'login.html';
    });
  }
});
