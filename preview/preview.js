const features = {
  route: {
    description: 'Put your stops in order, see them on the map, and share the outing with your friends.',
    alt: 'Niche itinerary map and ordered stops'
  },
  import: {
    description: 'Bring a place you found on Instagram or TikTok into Niche, then pick the stops you want to save.',
    alt: 'Niche import screen for a link'
  },
  'passport-stamps': {
    description: 'Log outings in a neighborhood to earn its stamp and add it to your city passport.',
    alt: 'Niche passport showing a page of neighborhood stamps'
  }
};
const tabs = document.querySelectorAll('[data-feature]');
const image = document.querySelector('#feature-image');
const description = document.querySelector('.feature-description');
for (const button of tabs) {
  button.addEventListener('click', () => {
    const feature = features[button.dataset.feature];
    for (const tab of tabs) tab.setAttribute('aria-pressed', String(tab === button));
    image.src = `media/${button.dataset.feature}.webp`;
    image.alt = feature.alt;
    description.textContent = feature.description;
  });
}

const motion = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motion.matches) {
  document.documentElement.classList.add('js');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.15 });
  for (const section of document.querySelectorAll('.feature-copy, .feature-art, .passport')) {
    section.classList.add('reveal');
    observer.observe(section);
  }
}
for (const phone of document.querySelectorAll('[data-tilt]')) {
  const area = phone.parentElement;
  area.addEventListener('pointermove', event => {
    if (motion.matches || event.pointerType !== 'mouse') return;
    const rect = area.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    phone.style.setProperty('--rx', `${-y * 14}deg`);
    phone.style.setProperty('--ry', `${x * 18}deg`);
  });
  area.addEventListener('pointerleave', () => {
    phone.style.removeProperty('--rx');
    phone.style.removeProperty('--ry');
  });
}
