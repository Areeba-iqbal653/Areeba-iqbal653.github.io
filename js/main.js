// typing effect
const t=document.getElementById('typing'),txt=t.dataset.text;let n=0;
(function type(){if(n<=txt.length){t.firstChild?t.firstChild.nodeValue=txt.slice(0,n):t.prepend(txt.slice(0,n));n++;setTimeout(type,90)}})();
// scroll reveal + skill bars
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('show');
    e.target.querySelectorAll('.bar i').forEach(b=>b.style.width=b.dataset.w+'%');io.unobserve(e.target)}
}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// nav active link
const links=[...document.querySelectorAll('nav a')];
const so=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting)links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id));
}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section').forEach(s=>so.observe(s));
// cycle screenshots of a project
document.querySelectorAll('.proj .img').forEach(box=>{
  const im=[...box.querySelectorAll('img')];if(im.length<2)return;let i=0;
  setInterval(()=>{im[i].classList.remove('on');i=(i+1)%im.length;im[i].classList.add('on')},3200);
  // 3D tilt
});
document.querySelectorAll('.proj .img').forEach(b=>{
  b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    b.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*10}deg) scale(1.02)`});
  b.addEventListener('mouseleave',()=>b.style.transform='');
});
// contact form (static site): Formspree, with email fallback
const FORM_URL='https://formspree.io/f/YOUR_FORM_ID'; // paste your Formspree link here
const MY_EMAIL='ai99200786@gmail.com';
document.getElementById('form').addEventListener('submit',async e=>{
  e.preventDefault();const f=e.target,s=document.getElementById('status'),d=new FormData(f);
  if(FORM_URL.includes('YOUR_FORM_ID')){
    location.href='mailto:'+MY_EMAIL+'?subject='+encodeURIComponent('Portfolio message from '+d.get('name'))+'&body='+encodeURIComponent(d.get('message')+'\n\nFrom: '+d.get('name')+' ('+d.get('email')+')');
    s.textContent='Opening your email app...';return;
  }
  s.textContent='sending...';
  try{const r=await fetch(FORM_URL,{method:'POST',body:d,headers:{Accept:'application/json'}});
    if(r.ok){s.textContent='Message sent. Thank you!';f.reset()}else s.textContent='Could not send. Please try again.'}
  catch(err){s.textContent='Could not send. Please check your internet.'}
});

// project details toggle
document.querySelectorAll('.proj .more').forEach(b=>b.addEventListener('click',()=>{
  const p=b.closest('.proj');p.classList.toggle('open');
  b.textContent=p.classList.contains('open')?'Hide details −':'View details +';
}));
// click a screenshot to zoom
document.querySelectorAll('.proj .img').forEach(box=>box.addEventListener('click',()=>{
  const im=box.querySelector('img.on');if(!im)return;
  const lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img src="'+im.src+'" alt="">';
  lb.onclick=()=>lb.remove();document.body.appendChild(lb);
}));
