const guideMenu = document.querySelector('.guide-menu');

document.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (guideMenu.open && (!guideMenu.contains(event.target) || link)) {
    guideMenu.open = false;
  }
});

guideMenu.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && guideMenu.open) {
    guideMenu.open = false;
    guideMenu.querySelector('summary').focus();
  }
});
