// The door stands ajar and swings open on the first scroll. Without this file, or with reduced motion, it is already open.
const door = document.querySelector('.door');

document.querySelectorAll('input[name=hero]').forEach((r) => r.addEventListener('change', () => {
  document.querySelectorAll('.answer p').forEach((p) => { p.hidden = p.dataset.for !== r.value; });
  // The line that answers the choice is never left below the fold.
  document.querySelector('.answer').scrollIntoView({ block: 'nearest' });
}));

// Two thresholds, so a finger resting near the top cannot make it flutter.
const set = () => {
  if (scrollY > 24) door.classList.add('open');
  else if (scrollY < 8) door.classList.remove('open');
};
addEventListener('scroll', set, { passive: true });
set();
