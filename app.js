/* Simple client-side simulation for HU-FASES
   - uses localStorage for user accounts, choices and ratings
   - not secure: for demo / group assignment only
*/

// ---------- Data used in department pages ----------
const DEPARTMENTS = {
 
  "CS": {
    "title": "Computer Science",
    "intro": "Computer Science is the study of computers and computational systems.",
    "background": "Strong mathematics and problem-solving skills required.",
    "work": "Software developers, data scientists. Salary: 15,000-20,000 ETB.",
    "cutoff": "2015 male 3.37 / female 1.81, 2016 male 3.15 / female 1.72",
    "capacity": "2015: 50, 2016: 210"
  },
  "ECE": {
    "title": "Electrical and Computer Engineering",
    "intro": "ECE combines electrical engineering and computer science to develop computer systems.",
    "background": "Strong physics and mathematics background.",
    "work": "Hardware engineers, embedded systems developers. Salary: 20,000-30,000 ETB.",
    "cutoff": "2015 male 3.63 / female 2.43, 2016 male 3.3 / female 2.2",
    "capacity": "2015: 40, 2016: 140"
  },
  "BME": {
    "title": "Biomedical Engineering",
    "intro": "Biomedical Engineering applies engineering principles to the medical field.",
    "background": "Foundations in biology and physics.",
    "work": "Medical device designers, clinical engineers. Salary: 18,000-25,000 ETB.",
    "cutoff": "2015 male 3.46 / female 1.90, 2016 male 3.00 / female 1.72",
    "capacity": "2015: 40, 2016: 40"
  },
  "IS": {
    "title": "Information Systems",
    "intro": "The Information Systems (IS) Department is essential for harnessing technology to optimize business operations.",
    "background": "Prospective students should have a foundational understanding of computer science and business operations.",
    "work": "IS professionals can find opportunities in finance, healthcare, and government. Salary: 10,000-15,000 ETB.",
    "cutoff": "2015 male 2.94 / female 1.86, 2016 male 2.8 / female 1.8",
    "capacity": "2015: 70 students, 2016: 140 students"
  },
  "IT": {
    "title": "Information Technology",
    "intro": "Information Technology involves the use of computers and telecommunications to store and retrieve data.",
    "background": "Good understanding of networks and basic programming.",
    "work": "Network engineers, system admins. Salary: 12,000-16,000 ETB.",
    "cutoff": "2015 male 3.01 / female 1.77, 2016 male 2.9 / female 1.73",
    "capacity": "2015: 100, 2016: 120"
  },
  "CS-DAYE": {
    "title": "Computer Science – Daye Campus",
    "intro": "Daye Campus offers a specialized Computer Science program focusing on applied computing.",
    "background": "Strong foundation in mathematics and programming recommended.",
    "work": "Software developers, IT consultants. Salary: TBD",
    "cutoff": "TBD",
    "capacity": "TBD"
  },
  "EME": {
    "title": "Electromechanical Engineering",
    "intro": "Electromechanical Engineering integrates electrical and mechanical systems.",
    "background": "Knowledge in physics, mathematics, and mechanics required.",
    "work": "Automation engineers, robotics specialists. Salary: TBD",
    "cutoff": "TBD",
    "capacity": "TBD"
  },
  "CIV": {
    "title": "Civil Engineering",
    "intro": "Civil Engineering involves the design and maintenance of infrastructure.",
    "background": "Knowledge in mathematics and structural analysis.",
    "work": "Project managers, structural engineers. Salary: 15,000-20,000 ETB.",
    "cutoff": "2015 male 2.86 / female 1.81, 2016 male 2.6",
    "capacity": "2015: 90, 2016: 70"
  },
  "CHE": {
    "title": "Chemical Engineering",
    "intro": "Chemical Engineering focuses on chemical processes for industrial applications.",
    "background": "Strong chemistry and mathematics knowledge.",
    "work": "Process engineers, chemical plant managers. Salary: TBD",
    "cutoff": "TBD",
    "capacity": "TBD"
  },
  "ME": {
    "title": "Mechanical Engineering",
    "intro": "Mechanical Engineering focuses on the design, analysis, and manufacturing of mechanical systems.",
    "background": "Thermodynamics and fluid mechanics knowledge helps.",
    "work": "Design engineers, production managers. Salary: 18,000-28,000 ETB.",
    "cutoff": "2015 male 2.35, 2016 male 2.35",
    "capacity": "2015: 90, 2016: 35"
  },
  "CTM": {
    "title": "Construction Technology & Management",
    "intro": "CTM involves planning, executing, and managing construction projects efficiently.",
    "background": "Knowledge of construction methods and project management required.",
    "work": "Construction managers, site supervisors. Salary: TBD",
    "cutoff": "for male 2.5",
    "capacity": "TBD"
  },

  "UPD": {
    "title": "Urban Planning & Design",
    "intro": "Urban Planning & Design focuses on developing sustainable and functional urban environments.",
    "background": "Strong understanding of architecture, urban studies, and geography.",
    "work": "Urban planners, city designers. Salary: TBD",
    "cutoff": "TBD",
    "capacity": "TBD"
  }
}


// ---------- Utility functions ----------
function $(s){return document.querySelector(s)}
function $all(s){return document.querySelectorAll(s)}
function saveUser(user){ localStorage.setItem('hu_user_'+user.studentId, JSON.stringify(user)); }
function loadUser(id){ const raw = localStorage.getItem('hu_user_'+id); return raw? JSON.parse(raw): null; }
function setCurrentUserId(id){ localStorage.setItem('hu_current', id); }
function getCurrentUserId(){ return localStorage.getItem('hu_current'); }
function clearCurrentUser(){ localStorage.removeItem('hu_current'); }

// ---------- ID generation like NASCR####/## ----------


// ---------- Registration ----------
document.addEventListener('submit', function(e){
  if(e.target && e.target.id === 'registerForm'){
    e.preventDefault();
    const name = $('#reg_name').value.trim();
    let sid = $('#reg_id').value.trim();
    if(!sid) sid = generateNASCR();
    const pass = $('#reg_pass').value;
    if(!name || !sid || !pass){ $('#reg_msg').textContent='Please fill all fields'; return; }
    if(loadUser(sid)){ $('#reg_msg').textContent='ID already registered. Use login.'; return; }
    const user = { name, studentId: sid, password: pass, choices: [], rating: null };
    saveUser(user);
    $('#reg_msg').textContent = `Registered! Your ID: ${sid}. Go to Login.`;
  }

  // Login form
  if(e.target && e.target.id === 'loginForm'){
    e.preventDefault();
    const id = $('#login_id').value.trim();
    const pass = $('#login_pass').value;
    const user = loadUser(id);
    if(!user){ $('#login_msg').textContent='No account found.'; return; }
    if(user.password !== pass){ $('#login_msg').textContent='Incorrect password.'; return; }
    setCurrentUserId(id);
    $('#login_msg').textContent='Login successful! Redirecting...';
    setTimeout(()=> location.href='dashboard.html', 700);
  }

  // Final choices form
  if(e.target && e.target.id === 'finalForm'){
    e.preventDefault();
    const c1 = $('#choice1').value, c2 = $('#choice2').value, c3 = $('#choice3').value;
    if(!c1||!c2||!c3){ $('#final_msg').textContent='Choose all three fields.'; return; }
    const id = getCurrentUserId();
    if(!id){ $('#final_msg').textContent='Please login first.'; return; }
    const user = loadUser(id);
    user.choices = [c1,c2,c3];
    saveUser(user);
    $('#final_msg').textContent = 'Choices saved!';
  }

  // Rating
  if(e.target && e.target.id === 'ratingForm'){
    e.preventDefault();
    const finished = $('#finished').value;
    const rating = Number($('#rating_val').value);
    const id = getCurrentUserId();
    if(!id){ $('#rating_msg').textContent='Please login first.'; return; }
    const user = loadUser(id);
    user.rating = rating;
    saveUser(user);
    $('#rating_msg').textContent = 'Thanks! Your rating was saved.';
    setTimeout(()=> location.href='dashboard.html', 800);
  }
});

// ---------- Page-specific behavior ----------
document.addEventListener('DOMContentLoaded', function(){
  // Register page: Generate ID
  const genBtn = $('#genId');
  if(genBtn){
    genBtn.onclick = ()=> { $('#reg_id').value = generateNASCR(); }
  }

  // Dashboard welcome
  const cur = getCurrentUserId();
  if($('#dash_welcome')){
    if(cur){
      const user = loadUser(cur);
      $('#dash_welcome').textContent = `Welcome, ${user? user.name : cur}`;
    } else {
      $('#dash_welcome').textContent = 'Welcome (please login)';
    }
  }

  // Logout button
  if($('#logoutBtn')) $('#logoutBtn').onclick = ()=> { clearCurrentUser(); location.href='index.html'; }

  // Department page content loader
  if(location.pathname.endsWith('department.html')){
    const params = new URLSearchParams(location.search);
    const dept = params.get('dept');
    const data = DEPARTMENTS[dept] || { title:'Unknown Dept', intro:'-', background:'-', work:'-', cutoff:'-', capacity:'-' };
    $('#deptTitle').textContent = data.title;
    const tabs = $all('.tabbtn');
    function showTab(name){
      tabs.forEach(t=> t.classList.toggle('active', t.dataset.tab===name));
      const c = { intro: data.intro, background: data.background, work: data.work, cutoff: data.cutoff, capacity: data.capacity };
      $('#tabContent').innerHTML = `<h3>${(tabs && tabs[0])? tabs[0].textContent : 'Content'}</h3><p>${c[name]}</p>`;
      // update choose button to point to final_choice with preselect
      if($('#chooseBtn')) $('#chooseBtn').href = `final_choice.html?pref=${dept}`;
    }
    tabs.forEach(b=> b.addEventListener('click', ()=> showTab(b.dataset.tab)));
    showTab('intro');
  }

  // Final page: fill selects with departments
  if($('#choice1')){
    const selectEls = [$('#choice1'), $('#choice2'), $('#choice3')];
    const opts = Object.keys(DEPARTMENTS).map(k=> ({k, t: DEPARTMENTS[k].title}));
    selectEls.forEach(s=>{
      s.innerHTML = '<option value="">-- select --</option>';
      opts.forEach(o=> s.innerHTML += `<option value="${o.k}">${o.t}</option>`);
    });

    // If user came from department choose link, preselect the first
    const urlp = new URLSearchParams(location.search);
    const pref = urlp.get('pref');
    if(pref) $('#choice1').value = pref;

    // Pre-fill with user's previous choices if logged in
    const id = getCurrentUserId();
    if(id){ const u = loadUser(id); if(u && u.choices){
      if(u.choices[0]) $('#choice1').value = u.choices[0];
      if(u.choices[1]) $('#choice2').value = u.choices[1];
      if(u.choices[2]) $('#choice3').value = u.choices[2];
    }}
  }

  // Login/Register forms: clear messages on input
  [['#reg_name','#reg_id','#reg_pass','#reg_msg'], ['#login_id','#login_pass','#login_msg']].forEach(group=>{
    group.slice(0, -1).forEach(sel=>{
      if($(sel)) $(sel).addEventListener('input', ()=> { if($(group[3])) $(group[3]).textContent=''; });
    });
  });

  // Department links: nothing else
});

//contact page
//navigation bar
document.getElementById("navToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("show");
});


(function(){
  const form = document.getElementById('contactForm');
  const sendBtn = document.getElementById('sendBtn');
  const responseEl = document.getElementById('response');

  function showMessage(text, type='success'){
    responseEl.innerHTML = '';
    const div = document.createElement('div');
    div.className = 'msg ' + (type === 'success' ? 'success' : 'error');
    div.textContent = text;
    responseEl.appendChild(div);
  }

  function validateEmail(email){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    responseEl.innerHTML = '';

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const subject = form.subject.value;
    const message = form.message.value.trim();

    if (!name) return showMessage('Please enter your name.', 'error');
    if (!email || !validateEmail(email)) return showMessage('Please enter a valid email address.', 'error');
    if (!subject) return showMessage('Please choose a subject.', 'error');
    if (!message || message.length < 10) return showMessage('Please write a message (at least 10 characters).', 'error');

    sendBtn.disabled = true;
    sendBtn.textContent = 'Sending...';

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({name,email,phone,subject,message, source: 'HU-FASES Contact Page'})
      });

      if (!res.ok) {
        const err = await res.json().catch(()=>({error:'Server error'}));
        throw new Error(err.error || 'Server error');
      }

      const data = await res.json();
      showMessage(data.message || 'Message sent — thank you!');
      form.reset();
    } catch (err) {
      showMessage('Failed to send message — ' + err.message, 'error');
      console.error(err);
    } finally {
      sendBtn.disabled = false;
      sendBtn.textContent = 'Send message';
    }
  });
})();
//about us page

document.addEventListener("DOMContentLoaded", () => {
    const card = document.querySelector(".about-card");
    card.style.opacity = 0;
    card.style.transition = "opacity 1s ease";

    setTimeout(() => {
        card.style.opacity = 1;
    }, 100);
});
