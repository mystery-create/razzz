/*
  script.js
  Small, framework-free interactions:
    - Mobile nav toggle
    - Populate skills grid from JS array
    - Contact form handler that opens user's email client (mailto)
*/

document.addEventListener('DOMContentLoaded', function(){
  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  navToggle.addEventListener('click', ()=>{
    const isOpen = nav.style.display === 'flex';
    nav.style.display = isOpen ? '' : 'flex';
    nav.style.flexDirection = 'column';
  });

  // Populate skills (beginner-friendly approach)
  const skills = ['C', 'C++', 'Java', 'JavaScript']; // from user input
  const grid = document.getElementById('skills-grid');
  skills.forEach(skill =>{
    const el = document.createElement('div');
    el.className = 'skill';
    el.innerHTML = `<h4>${skill}</h4><p class="muted">${skill} fundamentals & practice</p>`;
    grid.appendChild(el);
  });

  // Contact form: open mail client using mailto (simple, no backend)
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`);
    // Replace recipient with the portfolio email
    const recipient = 'princerajkumar678@gmail.com';
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();
});
