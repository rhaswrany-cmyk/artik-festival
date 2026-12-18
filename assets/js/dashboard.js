
document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('[data-dashboard-tab]');
  const panels = document.querySelectorAll('[data-dashboard-panel]');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const selected = tab.dataset.dashboardTab;

      tabs.forEach(item => {
        const active = item === tab;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
      });

      panels.forEach(panel => {
        panel.hidden = panel.dataset.dashboardPanel !== selected;
      });
    });
  });
});
