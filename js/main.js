document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.services__tab');
  const panels = document.querySelectorAll('.services__panel');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetTab = tab.getAttribute('data-tab');

      tabs.forEach((t) => t.classList.remove('services__tab--active'));
      panels.forEach((p) => p.classList.remove('services__panel--active'));

      tab.classList.add('services__tab--active');
      const activePanel = document.getElementById(targetTab);
      if (activePanel) {
        activePanel.classList.add('services__panel--active', 'animate__animated', 'animate__fadeIn');
      }
    });
  });
});
