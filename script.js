const menu = document.querySelector('.menu');
const header = document.querySelector('.header');

header.addEventListener('click', () => {
  menu.classList.toggle('active');
});
