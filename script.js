// Project images
var projectImages = {
  'infinity-care': [
    'assets/projects/infinity-care/home_page-1.png',
    'assets/projects/infinity-care/contact_page-1.png'
  ],
  'nomad-outdoors': [
    'assets/projects/nomad-outdoors/Home-1.png',
    'assets/projects/nomad-outdoors/Gears-1.png',
    'assets/projects/nomad-outdoors/Login-1.png',
    'assets/projects/nomad-outdoors/Shipping-1.png',
    'assets/projects/nomad-outdoors/Shipping-1-1.png',
    'assets/projects/nomad-outdoors/Sign up (Individual)-1.png',
    'assets/projects/nomad-outdoors/Sign Uo (business)-1.png',
    'assets/projects/nomad-outdoors/Supply-1.png',
    'assets/projects/nomad-outdoors/Wearables-1.png'
  ],
  'nomad-mobile': [
    'assets/projects/nomad-mobile/Home.png',
    'assets/projects/nomad-mobile/Gears.png',
    'assets/projects/nomad-mobile/wearables.png',
    'assets/projects/nomad-mobile/Supplies.png',
    'assets/projects/nomad-mobile/Cart.png',
    'assets/projects/nomad-mobile/Shipping.png',
    'assets/projects/nomad-mobile/Payment.png',
    'assets/projects/nomad-mobile/Payment-1.png',
    'assets/projects/nomad-mobile/login.png',
    'assets/projects/nomad-mobile/Sign up (individual).png',
    'assets/projects/nomad-mobile/Sign up (business).png'
  ],
  'mstr-spltr': [
    'assets/projects/mstr-spltr/Portfolio (MS).png'
  ]
};

var currentProject = null;
var currentIndex = 0;

function openLightbox(project) {
  currentProject = project;
  currentIndex = 0;
  var img = document.getElementById('lightbox-img');
  img.src = projectImages[project][0];
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(e) {
  if (e.target.id === 'lightbox') {
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = '';
    document.getElementById('lightbox-img').src = '';
  }
}

function closeLightboxBtn() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
  document.getElementById('lightbox-img').src = '';
}

function nextImage() {
  if (!currentProject) return;
  currentIndex++;
  if (currentIndex >= projectImages[currentProject].length) currentIndex = 0;
  document.getElementById('lightbox-img').src = projectImages[currentProject][currentIndex];
}

function prevImage() {
  if (!currentProject) return;
  currentIndex--;
  if (currentIndex < 0) currentIndex = projectImages[currentProject].length - 1;
  document.getElementById('lightbox-img').src = projectImages[currentProject][currentIndex];
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
  if (!document.getElementById('lightbox').classList.contains('active')) return;

  if (e.key === 'Escape') {
    closeLightboxBtn();
  } else if (e.key === 'ArrowRight') {
    nextImage();
  } else if (e.key === 'ArrowLeft') {
    prevImage();
  }
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    var target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Navbar shadow on scroll
window.addEventListener('scroll', function() {
  var navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// Fade-in animations
var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .design-card, .about-contact').forEach(function(el) {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
