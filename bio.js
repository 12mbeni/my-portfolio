 const roles = ["Frontend Developer", "UI/UX Designer", "Web Enthusiast"];
  let roleIndex = 0;
  let charIndex = 0;
  const typingSpeed = 100;
  const pauseBetweenRoles = 1500;

  const roleText = document.getElementById("role-text");

  function typeRole() {
    if (charIndex < roles[roleIndex].length) {
      roleText.textContent += roles[roleIndex].charAt(charIndex);
      charIndex++;
      setTimeout(typeRole, typingSpeed);
    } else {
      // Wait before deleting
      setTimeout(eraseRole, pauseBetweenRoles);
    }
  }

  function eraseRole() {
    if (charIndex > 0) {
      roleText.textContent = roles[roleIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(eraseRole, typingSpeed / 2);
    } else {
      // Move to next role
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, typingSpeed);
    }
  }

  // Start the effect
  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(typeRole, 500);
  });


const sections = {
      homeLink: document.getElementById("home"),
      aboutLink: document.getElementById("bioLink"),
      skillsLinkBtn: document.getElementById("skillsLink"),
      servicesLink: document.getElementById("servicesLink"),
      portfolioLink: document.getElementById("portfolioLink"),
    };

    document.querySelectorAll("nav a").forEach(link => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        // Hide all sections
        Object.values(sections).forEach(sec => sec.classList.remove("active"));
        // Show clicked section
      sections[link.id].classList.add("active");
      });
    });
    

    const services = document.querySelectorAll('.service');
const detailBox = document.getElementById('service-detail');
const detailText = document.getElementById('detail-text');
const closeDetail = document.getElementById('close-detail');

services.forEach(service => {
  service.addEventListener('click', () => {
    // Highlight active service
    services.forEach(s => s.classList.remove('active'));
    service.classList.add('active');

    // Show slide-in detail
    const text = service.getAttribute('data-details');
    detailText.textContent = text;
    detailBox.classList.add('show');
  });
});

// Close slide-in
closeDetail.addEventListener('click', () => {
  detailBox.classList.remove('show');
  services.forEach(s => s.classList.remove('active'));
});

// Close if click outside
window.addEventListener('click', (e) => {
  if (!e.target.closest('.service') && !e.target.closest('#service-detail')) {
    detailBox.classList.remove('show');
    services.forEach(s => s.classList.remove('active'));
  }
});

