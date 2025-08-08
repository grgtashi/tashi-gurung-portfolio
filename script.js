// Responsive nav toggle
const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.getElementById('primary-nav');

navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', !expanded);
  primaryNav.classList.toggle('open');
});

// Project filter
const filterButtons = document.querySelectorAll('.filter-btn');
const projects = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', function() {
    filterButtons.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    this.classList.add('active');
    this.setAttribute('aria-pressed', 'true');

    const filter = this.getAttribute('data-filter');
    projects.forEach(project => {
      if (filter === 'all' || project.classList.contains(filter)) {
        project.classList.remove('hide');
      } else {
        project.classList.add('hide');
      }
    });
  });
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// (Optional) Contact form handler (no backend, just a thank you)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message, Tashi will get back to you soon!');
    contactForm.reset();
  });
}