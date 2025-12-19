document.addEventListener("DOMContentLoaded", function () {
  // 1. Toast Animation untuk Form
  const contactForm = document.getElementById("contactForm");
  const toastElement = document.getElementById("liveToast");

  if (contactForm && toastElement) {
    const toastBootstrap = bootstrap.Toast.getOrCreateInstance(toastElement);

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Simulasi pengiriman
      toastBootstrap.show();
      contactForm.reset();
    });
  }

  // 2. Navbar Scroll Effect
  window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 50) {
      navbar.classList.add("shadow-lg");
    } else {
      navbar.classList.remove("shadow-lg");
    }
  });

  // 3. Smooth Scroll untuk Navigasi
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});
document.addEventListener("DOMContentLoaded", function () {
  // 1. Modal Dinamis Guru
  const teacherModal = document.getElementById("teacherModal");
  if (teacherModal) {
    teacherModal.addEventListener("show.bs.modal", function (event) {
      const card = event.relatedTarget;
      document.getElementById("modalTeacherImg").src = card.getAttribute("data-img");
      document.getElementById("modalNameDisplay").textContent = card.getAttribute("data-name");
      document.getElementById("modalRoleDisplay").textContent = card.getAttribute("data-role");
      document.getElementById("modalDescDisplay").textContent = card.getAttribute("data-desc");
    });
  }

  // 2. Form Submission dengan Toast
  const contactForm = document.getElementById("contactForm");
  const toastElement = document.getElementById("liveToast");
  if (contactForm && toastElement) {
    const toastBootstrap = bootstrap.Toast.getOrCreateInstance(toastElement);
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      toastBootstrap.show();
      contactForm.reset();
    });
  }

  // 3. Smooth Scrolling
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});
