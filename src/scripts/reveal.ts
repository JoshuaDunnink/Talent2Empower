// Scroll reveal: content that starts below the fold rises 20px into place, once. It guides the
// eye from heading to detail. Nothing is hidden before this script runs, and nothing that is
// already on screen moves, so there is no flash, no layout shift and no dependence on JavaScript.
const STEP_MS = 70;
const MAX_STEPS = 4;

const selector = [
  'main section h2',
  'main section article',
  'main section ul[role="list"] > li',
  'main section ol[role="list"] > li',
  'main section dl.grid > div',
].join(',');

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const fold = window.innerHeight;
  const items = [...document.querySelectorAll<HTMLElement>(selector)].filter(
    (el) => el.getBoundingClientRect().top > fold && !el.parentElement?.closest(selector)
  );
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('is-revealed');
        observer.unobserve(target);
      }
    },
    // The tall top margin also shows what someone jumped past (anchor link, End key).
    { rootMargin: '100000px 0px -8% 0px' }
  );
  for (const el of items) {
    const index = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
    const step = el.tagName === 'H2' ? 0 : Math.min(index, MAX_STEPS);
    el.style.setProperty('--reveal-delay', `${step * STEP_MS}ms`);
    el.classList.add('reveal');
    observer.observe(el);
  }
}
