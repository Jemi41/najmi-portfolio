// Tints an entry for a moment, so it is clear which one a link or thread led to.
export default function flash(entry) {
  entry.classList.remove('flash');
  void entry.offsetWidth; // Restarts the animation when the same entry is picked again.
  entry.classList.add('flash');
}
