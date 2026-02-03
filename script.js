// Smooth scroll for internal navigation links
document.addEventListener("DOMContentLoaded", function () {
  const navbar = document.querySelector(".navbar");
  const navLinks = document.querySelectorAll('a[href^="#"]');

  // Fade-in animation on scroll using Intersection Observer
  const fadeInSections = document.querySelectorAll(".fade-in-section");
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const fadeInObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        fadeInObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeInSections.forEach(section => {
    fadeInObserver.observe(section);
  });

  // Navbar background change on scroll
  function handleNavbarScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleNavbarScroll);
  handleNavbarScroll();

  // Smooth scrolling with offset for sticky navbar
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (!targetId || !targetId.startsWith("#") || targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      e.preventDefault();

      const navbarHeight = navbar.offsetHeight || 0;
      const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navbarHeight + 1;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    });
  });

  // Current year in footer
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }

  // Contact form submission via Formspree
  const contactForm = document.getElementById("contactForm");
  const formAlert = document.getElementById("formAlert");
  const submitBtn = document.getElementById("contactSubmitBtn");

  if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        return;
      }

      const formData = new FormData(contactForm);
      const action = contactForm.getAttribute("action");

      if (!action) return;

      // UI state
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }
      if (formAlert) {
        formAlert.classList.add("d-none");
        formAlert.classList.remove("alert-success", "alert-danger");
        formAlert.textContent = "";
      }

      try {
        const response = await fetch(action, {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        });

        if (response.ok) {
          contactForm.reset();
          contactForm.classList.remove("was-validated");
          if (formAlert) {
            formAlert.textContent =
              "Thank you for contacting us. Our team will get back to you shortly.";
            formAlert.classList.remove("d-none");
            formAlert.classList.add("alert", "alert-success");
          }
        } else {
          if (formAlert) {
            formAlert.textContent =
              "We encountered an issue submitting your request. Please try again or email us directly.";
            formAlert.classList.remove("d-none");
            formAlert.classList.add("alert", "alert-danger");
          }
        }
      } catch (error) {
        if (formAlert) {
          formAlert.textContent =
            "Unable to connect at the moment. Please check your internet connection or reach us via phone/email.";
          formAlert.classList.remove("d-none");
          formAlert.classList.add("alert", "alert-danger");
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Submit";
        }
      }
    });
  }

  // Pre-fill product name in message when "Request Quote" is clicked
  const quoteButtons = document.querySelectorAll(".request-quote-btn");
  const messageField = document.getElementById("message");

  quoteButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const productName = this.getAttribute("data-product");
      if (messageField) {
        const existing = messageField.value.trim();
        const prefix = `I would like to request a quotation and technical details for: ${productName}.`;
        messageField.value = existing ? `${prefix}\n\n${existing}` : prefix;
        messageField.focus();
      }
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        const navbarHeight = navbar.offsetHeight || 0;
        const elementPosition =
          contactSection.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - navbarHeight + 1;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });
});

