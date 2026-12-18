
document.addEventListener('DOMContentLoaded', () => {
  const input = document.querySelector('[data-search]');
  const items = document.querySelectorAll('[data-search-item]');
  const empty = document.querySelector('[data-search-empty]');

  if (!input) return;

  input.addEventListener('input', () => {
    const query = input.value.trim().toLocaleLowerCase('fa');
    let visibleCount = 0;

    items.forEach(item => {
      const content = item.textContent.toLocaleLowerCase('fa');
      const matched = content.includes(query);

      item.hidden = !matched;

      if (matched) visibleCount++;
    });

    if (empty) {
      empty.hidden = visibleCount !== 0;
    }
  });
});
