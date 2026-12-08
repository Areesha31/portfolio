// Project filter: show only the cards that match the selected chip
const chips = document.querySelectorAll('.chip');
const projects = document.querySelectorAll('#work [data-cat]');

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const filter = chip.dataset.f;

    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));

    projects.forEach((project) => {
      const categories = project.dataset.cat.split(' ');
      project.hidden = !(filter === 'all' || categories.includes(filter));
    });
  });
});
