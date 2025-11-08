document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(
    ".about-img img, .about-content h2, .about-content p"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // Run animation only once
        }
      });
    },
    { threshold: 0.2 } // Adjust how much needs to be visible before animating
  );

  elements.forEach((el) => observer.observe(el));
});
//services section animation
document.addEventListener("DOMContentLoaded", () => {
  const boxes = document.querySelectorAll(".service-box");

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target); // optional
        }
      });
    },
    {
      threshold: 0.2, // triggers when 20% of card is visible
    }
  );

  boxes.forEach((box) => observer.observe(box));
});

// Home Image Animation
document.addEventListener("DOMContentLoaded", () => {
    const homeImg = document.querySelector('.home-img img');
    if (homeImg) {
        setTimeout(() => {
            homeImg.classList.add('visible');
        }, 500);
    }
});
