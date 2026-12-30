// Fade elements in the first time they scroll into view
const observer = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting) continue;
    target.classList.add('visible');
    observer.unobserve(target);
  }
});
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Fade and shrink the hero over the first 20% of the page scroll
const hero = document.getElementById('hero');
function updateHero() {
  const scrollable = document.documentElement.scrollHeight - innerHeight;
  const progress = Math.min(Math.max(scrollY / (scrollable * 0.2 || 1), 0), 1);
  hero.style.opacity = 1 - progress;
  hero.style.transform = `scale(${1 - progress * 0.05})`;
}
addEventListener('scroll', updateHero, { passive: true });
updateHero();
