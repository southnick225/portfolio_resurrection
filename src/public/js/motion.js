// Content stays visible until a supported observer applies a one-time entrance.
const motionGroups = [...document.querySelectorAll('[data-motion-group]')];
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealedGroups = new WeakSet();
let motionObserver;

function getMotionItems(group) {
  const items = [...group.querySelectorAll('[data-motion-item]')];
  if (group.matches('[data-motion-item]')) items.unshift(group);
  return items.filter((item) => item.closest('[data-motion-group]') === group);
}

function clearEntrances() {
  motionObserver?.disconnect();
  motionObserver = undefined;
  motionGroups.forEach((group) => {
    getMotionItems(group).forEach((item) => item.classList.remove('motion-enter'));
  });
}

function observeEntrances() {
  if (motionObserver || motionPreference.matches || !window.IntersectionObserver) return;
  const observer = new IntersectionObserver((entries) => {
    if (motionPreference.matches || motionObserver !== observer) return;
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting || revealedGroups.has(target)) return;
      revealedGroups.add(target);
      observer.unobserve(target);
      getMotionItems(target).forEach((item, index) => {
        item.style.setProperty('--motion-order', Math.min(index, 5));
        item.classList.add('motion-enter');
      });
    });
  });
  motionObserver = observer;
  motionGroups.forEach((group) => {
    if (!revealedGroups.has(group)) observer.observe(group);
  });
}

function completeEntrance(event) {
  if (['motion-fade-up', 'motion-fade-horizontal'].includes(event.animationName) && event.target.matches('[data-motion-item]')) {
    event.target.classList.remove('motion-enter');
  }
}
document.addEventListener('animationend', completeEntrance);
document.addEventListener('animationcancel', completeEntrance);
motionPreference.addEventListener('change', () => {
  if (motionPreference.matches) clearEntrances();
  else observeEntrances();
});
window.addEventListener('pagehide', clearEntrances);
window.addEventListener('pageshow', observeEntrances);
observeEntrances();
