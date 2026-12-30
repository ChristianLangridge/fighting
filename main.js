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

// Photo gallery tabs: click, or left/right arrow keys
const tabs = [...document.querySelectorAll('[role=tab]')];
function selectTab(selected) {
  for (const tab of tabs) {
    const active = tab === selected;
    tab.dataset.state = active ? 'active' : 'inactive';
    tab.ariaSelected = active;
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
  }
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', ({ key }) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[key];
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    selectTab(next);
    next.focus();
  });
});

// Swap a YouTube thumbnail for the player when it is clicked
document.querySelectorAll('[data-youtube]').forEach((button) => {
  button.addEventListener('click', () => {
    const player = document.createElement('iframe');
    player.src = `https://www.youtube-nocookie.com/embed/${button.dataset.youtube}?autoplay=1&rel=0&playsinline=1`;
    player.title = button.querySelector('img').alt;
    player.className = 'absolute inset-0 w-full h-full';
    player.allow = 'autoplay; encrypted-media; picture-in-picture; web-share';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    button.replaceWith(player);
    player.focus();
  });
});
