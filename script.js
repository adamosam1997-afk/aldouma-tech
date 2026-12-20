const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.innerHTML=open?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>';
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    toggle.innerHTML='<i class="fa-solid fa-bars"></i>';
  }));
}
const topBtn=document.querySelector('.back-top');
if(topBtn){
  window.addEventListener('scroll',()=>topBtn.classList.toggle('show',window.scrollY>350));
  topBtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
}
const search=document.querySelector('[data-search]');
if(search){
  search.addEventListener('input',()=>{
    const q=search.value.trim().toLowerCase();
    document.querySelectorAll('[data-item]').forEach(el=>{el.hidden=!el.innerText.toLowerCase().includes(q)});
  });
}
const year=document.querySelector('[data-year]');
if(year)year.textContent=new Date().getFullYear();
const form=document.querySelector('#contactForm');
if(form){
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const name=form.elements.name?.value.trim()||'';
    const message=form.elements.message?.value.trim()||'';
    const email=form.elements.email?.value.trim()||'';
    const phone='249124975562';
    const body=`مرحباً باشمهندس أدم عصام الدين عبدالله عليان، تم إرسال هذه الرسالة عبر موقعك (التقني الدومة):\n\nالاسم: ${name}\n${email?'البريد: '+email+'\n':''}\nالرسالة:\n${message}`;
    window.open('https://wa.me/'+phone+'?text='+encodeURIComponent(body),'_blank','noopener');
  });
}
