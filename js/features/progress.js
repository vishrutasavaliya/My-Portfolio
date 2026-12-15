/* PROGRESS BARS (scroll par fill). Cards pehla render thaya hova joiye. */
export function initProgress() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.percent + '%';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.bar span').forEach((b) => observer.observe(b));
}
